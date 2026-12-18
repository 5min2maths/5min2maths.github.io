
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const nz=(a,b)=>{let v;do v=R.int(a,b);while(v===0);return v;};
const nz2=(a,b)=>{let v;do v=R.int(a,b);while(Math.abs(v)<2);return v;};
const sh=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const den=(v)=>{for(let d=1;d<=200;d++)if(Math.abs(v*d-Math.round(v*d))<1e-7)return d;return 0;};
const dec=(v)=>{const d=den(v);return d&&1e4%d===0&&d>1&&[2,4,5,10,20,25,50,100].includes(d);};

const fT=(v)=>{const d=den(v);if(d===1)return String(Math.round(v));if(!d)return String(+v.toFixed(4)).replace(".","{,}");const n=Math.round(v*d);return(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";};
const dT=(v)=>{let[i,f]=String(r6(v)).split(".");if(i.replace("-","").length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return i+(f?"{,}"+f:"");};
const Q=(v,s)=>M(dT(v)+"\\ \\text{"+s+"}");
const fS=(v)=>{const d=den(v);return d===1?String(Math.round(v)):d?Math.round(v*d)+"/"+d:String(v);};
const pT=(v)=>(v<0?"("+fT(v)+")":fT(v));

const pP=(v)=>(v<0||!Number.isInteger(v)?"\\left("+fT(v)+"\\right)":fT(v));
const pD=(v)=>(v<0?"("+dT(v)+")":dT(v));
const sg=(v,D)=>(v<0?" - "+(D?dT(-v):fT(-v)):" + "+(D?dT(v):fT(v)));
const cx=(a,D)=>(a===1?"":a===-1?"-":D?dT(a):fT(a));
const lin=(a,b,D)=>(a===0?(D?dT(b):fT(b)):cx(a,D)+"x"+(b?sg(b,D):""));
const linP=(a,b)=>(a===0?fS(b):(a===1?"":a===-1?"-":fS(a)+"*")+"x"+(b?(b<0?"-":"+")+fS(Math.abs(b)):""));
const quad=(b,c)=>"x^2"+(b?(b<0?" - ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"x":"")+(c?sg(c):"");
const sub2=(b,c,x)=>pP(x)+"^2"+(b?(b<0?" - ":" + ")+Math.abs(b)+" \\cdot "+pT(x):"")+(c?sg(c):"");
const subL=(a,b,x,D)=>(D?dT(a):fT(a))+" \\cdot "+(D?pD(x):pT(x))+(b?sg(b,D):"");
const who=()=>pk(["Léa","Noé","Inès","Yanis","Mia","Sam","Lina","Maël","Zoé"]);
const pt=(n,x,y)=>M(n+"("+fT(x)+" \\,;\\, "+fT(y)+")");
const tab=(xs,ys)=>M("\\begin{array}{c|"+xs.map(()=>"c").join("|")+"} x & "+xs.join(" & ")+" \\\\ \\hline f(x) & "+ys.join(" & ")+" \\end{array}");
const PL=(fns,pts=[],o={})=>FIG.plot(fns,pts,Object.assign({numbers:true,xr:[-6,6],yr:[-6,6]},o));
const ok=(t,v)=>t&&isFinite(t.v)&&Math.abs(t.v-v)>1e-9;
const TR=(v,m)=>({v,m}),TP=(vals,m)=>({spec:{kind:"pair",values:vals},m}),TX=(e,m)=>({e,m}),TS=(s,m)=>({s,m});
const GP=(ask,vals,sol)=>({ask,spec:{kind:"pair",values:vals},sol});
const GX=(ask,expr,sol)=>({ask,spec:{kind:"expr",expr},sol});
const base=(q,spec,sol,o)=>{const x={q,spec,sol,guide:o.guide,ctx:o.ctx,co:[11]};if(o.fig)x.fig=o.fig;if(o.canon)x.canon=o.canon;if(o.shownOk)x.shownOk=true;return x;};
const Qv=(q,v,sol,o={})=>{const seen=new Set(),V=Number.isInteger(r6(v))?r6(v):v;return Object.assign(base(q,{kind:"value",value:V},sol,Object.assign({canon:Number.isInteger(V)||dec(V)?undefined:fS(V)},o)),{traps:(o.traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-V)>1e-7&&!seen.has(r6(t.v))&&seen.add(r6(t.v)))});};
const Qp=(q,vals,sol,o={})=>{const k=(V)=>V.map((v)=>r6(v)).join(";"),seen=new Set([k(vals)]);
return Object.assign(base(q,{kind:"pair",values:vals.map(r6)},sol,Object.assign({canon:vals.map(fS).join(" ; ")},o)),{traps:(o.traps||[]).filter((t)=>t.spec.values.every(isFinite)&&!seen.has(k(t.spec.values))&&seen.add(k(t.spec.values)))});};
const Qx=(q,expr,sol,o={})=>{let tg=null;try{tg=Expr.parse(expr);}catch(e){}
return Object.assign(base(q,{kind:"expr",expr},sol,Object.assign({canon:expr.replace(/\*/g,"")},o)),{traps:(o.traps||[]).filter((t)=>{try{return tg&&!Expr.equivalent(Expr.parse(t.e),tg);}catch(e){return false;}})});};
const Qs=(q,vals,sol,o={})=>{const u=[...new Set(vals.map(r6))].sort((a,b)=>a-b),same=(A)=>A.length===u.length&&[...A].sort((a,b)=>a-b).every((v,i)=>Math.abs(v-u[i])<1e-9);
return Object.assign(base(q,{kind:"set",values:u},sol,Object.assign({canon:u.map(fS).join(" ; ")},o)),{traps:(o.traps||[]).filter((t)=>t.s.every(isFinite)&&!same(t.s))});};

const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,fig:o.fig,guide:(o.guide||[]).concat([GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const PENTES=[2,-2,3,-3,1/ 2,-1/ 2,2/ 3,-2/ 3,3/ 2,-3/ 2,3/ 4,-3/ 4];


const surCourbe=()=>{const q2=R.rand()<0.5;let f,ex,x;
if(q2){const b=pk([-4,-3,-2,2,3]),c=pk([-5,-3,-2,2,4]);f=(t)=>t*t+b*t+c;ex=quad(b,c);x=pk([-3,-2,2,3]);var calc=sub2(b,c,x);}
else{const a=pk([-3,-2,2,3,4,3/ 2,-1/ 2]),b=nz2(-6,6);x=pk([-4,-2,2,4,6]);f=(t)=>a*t+b;ex=lin(a,b);var calc=subL(a,b,x);}
const yes=R.rand()<0.5,y=yes?f(x):f(x)+pk([-2,2,1]);
if(Math.abs(y)<2||Math.abs(f(x))<2)return null;
return choose("Le point "+pt("P",x,y)+" est-il sur la représentation graphique de "+M("f(x) = "+ex)+" ?",[["oui",yes,"on calcule "+M("f("+x+") = "+fT(f(x)))+", pas "+M(fT(y))+"."],["non",!yes,"on calcule "+M("f("+x+") = "+fT(f(x)))+" : c'est bien l'ordonnée de P."],["on ne peut pas savoir sans tracer la courbe",false,"il suffit de calculer f("+x+") et de comparer à l'ordonnée de P."]],
M("f("+x+") = "+calc+" = "+fT(f(x)))+(yes?" : c'est l'ordonnée de "+M("P")+", le point est sur la courbe.":M(" \\neq "+fT(y))+" : le point n'est pas sur la courbe."),
{ctx:"sur-courbe",guide:[GS("Calcule l'image de l'abscisse de "+M("P")+" : "+M("f("+x+")")+" = ?",f(x),M("f("+x+") = "+calc+" = "+fT(f(x)))+".")]});};
const ordonneePoint=()=>{const a=pk([1,1,2,-1]),b=pk([-4,-3,-2,2,3,4]),c=pk([-5,-3,-1,2,5]),x=-R.int(2,4),y=a*x*x+b*x+c;if(Math.abs(y)<2)return null;
const ex=(a===1?"":a===-1?"-":a)+"x^2"+(b<0?" - "+-b:" + "+b)+"x"+sg(c),calc=(a===1?"":a===-1?"-":a+" \\cdot ")+"("+x+")^2"+(b<0?" - "+-b:" + "+b)+" \\cdot ("+x+")"+sg(c);
return Qv("Le point "+M("A("+x+" \\,;\\, ?)")+" est sur la courbe de "+M("f(x) = "+ex)+". Quelle est son ordonnée ?",y,"L'ordonnée de "+M("A")+" est l'image de son abscisse : "+M("f("+x+") = "+calc+" = "+a*x*x+sg(b*x)+sg(c)+" = "+y)+".",
{ctx:"ordonnee-point",guide:[GS(M((a===1?"":a+" \\cdot ")+"("+x+")^2")+" = ? (un carré est positif)",a*x*x,M(a*x*x)+"."),GS(M(b+" \\cdot ("+x+")")+" = ?",b*x,M(b*x)+"."),GS("Ordonnée "+M("f("+x+")")+" = ?",y,M(y)+".")],
traps:[TR(-a*x*x+b*x+c,"Tu as gardé le signe « − » : le carré d'un nombre négatif est positif."),TR(a*x*x-b*x+c,"Attention au signe de "+b+" · ("+x+")."),TR(x,"On demande l'ordonnée (l'image), pas l'abscisse.")]});};
const pointTableau=()=>{const[p,q]=pk([[2,3],[-2,3],[3,4],[-3,4],[1,2],[-1,2],[3,2],[-5,2]]),a=p/ q,b=nz2(-5,5),x=q*pk([-2,-1,2]),y=a*x+b;if(Math.abs(y)<2||Math.abs(x)===Math.abs(y))return null;
return Qp("Pour représenter "+M("f(x) = "+lin(a,b))+", on calcule un tableau de valeurs. Quel couple de valeurs "+M("(x\\,;\\,y)")+" obtient-on dans la colonne "+M("x = "+x)+" ? Réponds « x ; y ».",[x,y],
M("f("+x+") = "+subL(a,b,x)+" = "+fT(a*x)+sg(b)+" = "+fT(y))+" : on place "+pt("",x,y)+".",
{ctx:"point-tableau",guide:[GS(M(fT(a)+" \\cdot "+pT(x))+" = ?",a*x,M(fT(a*x))+"."),GS(M("f("+x+")")+" = ?",y,M(fT(y))+"."),GP("Couple de valeurs « x ; y » ?",[x,y],pt("",x,y)+" : c'est le point à placer.")],
traps:[TP([y,x],"La valeur de x s'écrit en premier."),TP([x,a*x],"N'oublie pas l'ordonnée à l'origine "+fT(b)+"."),TP([x,-a*x+b],"Attention au signe du produit.")]});};
const sommetLu=()=>{const s=pk([1,-1]),h=nz(-3,3),k=s>0?nz2(-5,-1):R.int(2,5);if(Math.abs(h)===Math.abs(k))return null;
const f=(x)=>s*(x-h)**2+k,P2=[h-2,h+2].map((x)=>[x,f(x),""]);
return Qp("La courbe représente la fonction quadratique "+M("f")+". Lis les coordonnées de son sommet "+M("S")+" (le point le plus "+(s>0?"bas":"haut")+"). Réponds « x ; y ».",[h,k],
"Le point le plus "+(s>0?"bas":"haut")+" de la parabole est "+pt("S",h,k)+" : abscisse "+M(h)+" (axe horizontal), ordonnée "+M(k)+" (axe vertical).",
{ctx:"sommet-lu",fig:PL([{f}],[[h,k,"S"]].concat(P2),{yr:[-6,6]}),guide:[GS("Abscisse de "+M("S")+" (lis sur l'axe horizontal) ?",h,M(h)+"."),GS("Ordonnée de "+M("S")+" (lis sur l'axe vertical) ?",k,M(k)+"."),GP("Coordonnées « x ; y » ?",[h,k],pt("S",h,k)+".")],
traps:[TP([k,h],"Un point s'écrit (abscisse ; ordonnée)."),TP([-h,k],"Le sommet est "+(h<0?"à gauche":"à droite")+" de l'axe vertical."),TP([0,f(0)],"Ça, c'est le point où la courbe coupe l'axe vertical, pas le sommet.")]});};
const abscissePoint=()=>{const[p,q]=pk([[2,1],[3,1],[-2,1],[-3,1],[4,1],[2,3],[-3,2],[3,4],[5,2]]),a=p/ q,b=nz2(-7,7),x=q*nz2(-4,4),y=a*x+b;if(Math.abs(y)<2||y===x)return null;
return Qv("Le point "+M("B(? \\,;\\, "+fT(y)+")")+" est sur la droite de "+M("f(x) = "+lin(a,b))+". Quelle est son abscisse ?",x,
"On résout "+M(lin(a,b)+" = "+fT(y))+" : "+M(cx(a)+"x = "+fT(y-b))+", "+M("x = "+fT(y-b)+(q===1?" : "+pT(a):" \\cdot "+pT(1/ a))+" = "+x)+".",
{ctx:"abscisse-point",guide:[GS("On résout "+M("f(x) = "+fT(y))+". Après avoir soustrait "+M(fT(b))+" des deux côtés : "+M(cx(a)+"x")+" = ?",y-b,M(fT(y-b))+"."),GS(M("x")+" = ?",x,M("x = "+x)+".")],
traps:[TR(a*y+b,"Ça, c'est f("+fT(y)+") ; on cherche le x dont l'image vaut "+fT(y)+"."),TR((y+b)/ a,"Pour isoler "+cx(a)+"x, on soustrait "+fT(b)+" (on n'ajoute pas)."),TR((y-b)*a,"On divise par "+fT(a)+" (on ne multiplie pas).")]});};
const intrus=()=>{const q2=R.rand()<0.5;let f,ex,xs,A,B;
if(q2){A=pk([-4,-2,2,4]);B=pk([-3,-1,1,3,5]);f=(t)=>t*t+A*t+B;ex=quad(A,B);xs=sh([-3,-2,-1,1,2,3]).slice(0,4);}
else{const[p,q]=pk([[1,2],[-1,2],[2,3],[-2,3],[3,4],[-3,2]]);A=p/ q;B=nz2(-4,4);f=(t)=>A*t+B;ex=lin(A,B);xs=sh([-2,-1,1,2,3].map((t)=>t*q)).slice(0,4);}
xs.sort((u,v)=>u-v);const bad=R.int(0,3),xb=xs[bad];

const wrong=q2?(xb<0?f(xb)-2*xb*xb:f(xb)-2*A*xb):-A*xb+B;
if(Math.abs(wrong-f(xb))<1e-9)return null;
const y=xs.map((x,i)=>(i===bad?wrong:f(x))),nm=["A","B","C","D"],w=who();
return choose("Pour tracer la courbe de "+M("f(x) = "+ex)+", "+w+" a calculé quatre points. Un seul est faux : lequel ?",xs.map((x,i)=>[pt(nm[i],x,y[i]),i===bad,M("f("+x+") = "+fT(f(x)))+" : ce point est juste."]),
M("f("+xb+") = "+(q2?sub2(A,B,xb):subL(A,B,xb))+" = "+fT(f(xb)))+", pas "+M(fT(wrong))+" : le point "+M(nm[bad])+" n'est pas sur la courbe.",
{ctx:"intrus-tableau",guide:[GS("Calcule "+M("f("+xb+")")+" pour vérifier le point "+M(nm[bad])+" :",f(xb),M(fT(f(xb)))+".")]});};
const coupeAxes=()=>{const[p,q]=pk([[2,1],[-2,1],[3,1],[-3,1],[4,1],[1,2],[-1,2],[2,3],[-3,2],[-4,3]]),a=p/ q,x0=nz2(-6,6),b=-a*x0;if(!Number.isInteger(r6(b))||Math.abs(b)<2||Math.abs(b)>12)return null;
return Qp("Quelles sont les coordonnées du point où la droite de "+M("f(x) = "+lin(a,b))+" coupe l'axe des abscisses (l'axe horizontal) ? Réponds « x ; y ».",[x0,0],
"Sur l'axe des abscisses, "+M("y = 0")+" : on résout "+M(lin(a,b)+" = 0")+", "+M(cx(a)+"x = "+fT(-b))+", "+M("x = "+x0)+". Le point est "+pt("",x0,0)+".",
{ctx:"coupe-axes",guide:[GS("Sur l'axe horizontal, l'ordonnée vaut 0 : on résout "+M(lin(a,b)+" = 0")+". "+M(cx(a)+"x")+" = ?",-b,M(fT(-b))+"."),GS(M("x")+" = ?",x0,M(x0)+"."),GP("Point « x ; y » ?",[x0,0],pt("",x0,0)+".")],
traps:[TP([0,b],"Ça, c'est le point de l'axe vertical (ordonnée à l'origine)."),TP([-x0,0],"Pour isoler "+cx(a)+"x, on soustrait "+fT(b)+" des deux côtés."),TP([0,x0],"Sur l'axe horizontal, c'est l'ordonnée qui vaut 0 : (x ; 0).")]});};
const paramPoint=()=>{const q2=R.rand()<0.4,x0=pk([-3,-2,2,3,4]),c=nz2(-6,6);
let m=pk([2,3,-2,-3,1/ 2,-3/ 2,5/ 2,4]);if(q2)m=pk([2,3,-2,-4,5]);
const y0=q2?x0*x0+m*x0+c:m*x0+c;if(Math.abs(y0)<2||!Number.isInteger(r6(y0)))return null;
const ex=q2?"x^2 + mx"+sg(c):"mx"+sg(c),lhs=(q2?x0*x0+" + ":"")+pT(x0)+" \\cdot m"+sg(c);
return Qv("Pour quelle valeur de "+M("m")+" le point "+pt("P",x0,y0)+" est-il sur la courbe de "+M("f(x) = "+ex)+" ?",m,
"On écrit "+M("f("+x0+") = "+y0)+" : "+M((q2?pT(x0)+"^2 + m \\cdot "+pT(x0):"m \\cdot "+pT(x0))+sg(c)+" = "+y0)+", donc "+M(x0+"m = "+(y0-c-(q2?x0*x0:0)))+" et "+M("m = "+fT(m))+".",
{ctx:"param-point",guide:[GS("On remplace "+M("x")+" par "+M(x0)+" et "+M("f(x)")+" par "+M(y0)+" : "+M(lhs+" = "+y0)+". Que vaut "+M(x0+"m")+" ?",y0-c-(q2?x0*x0:0),M(x0+"m = "+(y0-c-(q2?x0*x0:0)))+"."),GS(M("m")+" = ?",m,M("m = "+fT(m))+".")],
traps:[TR((y0+c-(q2?x0*x0:0))/ x0,"On soustrait "+fT(c)+" des deux côtés."),TR(x0*(y0-c-(q2?x0*x0:0)),"On divise par "+x0+", on ne multiplie pas."),TR(q2?(y0-c+x0*x0)/ x0:y0/ x0,q2?"Tu as gardé le signe « − » : le carré d'un nombre négatif est positif.":"N'oublie pas le terme "+fT(c)+".")]});};
const sommetTableau=()=>{const h=pk([-1,1,2]),k=pk([-4,-3,-5,-1]),b=-2*h,c=h*h+k,f=(x)=>x*x+b*x+c,xs=[h-2,h-1,h,h+1,h+2];
if(c===0||Math.abs(k)===Math.abs(h))return null;
return Qp("On veut tracer la courbe de "+M("f(x) = "+quad(b,c))+". Complète le tableau de valeurs, puis donne les coordonnées du point le plus bas de la courbe. Réponds « x ; y ». "+tab(xs,xs.map(()=>"\\ldots")),[h,k],
"Tableau : "+xs.map((x)=>M("f("+x+") = "+f(x))).join(", ")+". Les images sont symétriques autour de "+M("x = "+h)+" et la plus petite est "+M(k)+" : le sommet est "+pt("S",h,k)+".",
{ctx:"sommet-tableau",guide:[GS("Calcule "+M("f("+(h-1)+")")+" :",f(h-1),M(f(h-1))+"."),GS("Calcule "+M("f("+(h+1)+")")+" : (même image, par symétrie)",f(h+1),M(f(h+1))+"."),GS("Le sommet est au milieu, en "+M("x = "+h)+". "+M("f("+h+")")+" = ?",k,M(k)+"."),GP("Point le plus bas « x ; y » ?",[h,k],pt("S",h,k)+".")],
traps:[TP([0,c],"Ça, c'est f(0), le point de l'axe vertical, pas le point le plus bas."),TP([k,h],"Un point s'écrit (abscisse ; ordonnée)."),TP([h,-k],"Calcule f("+h+") avec soin.")]});};
const interCalc=()=>{let a1,a2,b1,b2,x,y;for(let t=0;t<40;t++){a1=pk([2,3,-1,1/ 2,-2]);a2=pk([-2,-3,1,-1/ 2,4]);x=nz2(-4,4);b1=nz(-6,6);y=a1*x+b1;b2=y-a2*x;if(a1!==a2&&Number.isInteger(r6(b2))&&Number.isInteger(r6(y))&&Math.abs(b2)<=9&&Math.abs(y)>=2&&b2&&x!==y)break;x=null;}
if(x===null)return null;
return Qp("Calcule les coordonnées du point d'intersection des droites de "+M("f(x) = "+lin(a1,b1))+" et "+M("g(x) = "+lin(a2,b2))+". Réponds « x ; y ».",[x,y],
"On résout "+M("f(x) = g(x)")+" : "+M(lin(a1,b1)+" = "+lin(a2,b2))+", "+M(fT(r6(a1-a2))+"x = "+fT(b2-b1))+", "+M("x = "+x)+" ; puis "+M("y = f("+x+") = "+y)+". Point "+pt("I",x,y)+".",
{ctx:"inter-calc",guide:[GS("Plan : écris l'équation que vérifie l'abscisse du point commun. Les x regroupés à gauche, que vaut le membre de droite ?",b2-b1,M("f(x) = g(x)")+" : "+M(lin(a1,b1)+" = "+lin(a2,b2))+", "+M(fT(r6(a1-a2))+"x = "+fT(b2-b1))+"."),GS(M("x")+" = ?",x,M("x = "+x)+"."),GS(M("y = f("+x+")")+" = ?",y,M(y)+"."),GP("Point « x ; y » ?",[x,y],pt("I",x,y)+".")],
traps:[TP([y,x],"Un point s'écrit (abscisse ; ordonnée)."),TP([x,a1*x-b1],"Calcule y avec l'expression complète de f."),TP([-x,a1*-x+b1],"En regroupant, attention aux signes.")]});};
const interLuPair=()=>{let a1,a2,b1,b2,x,y;for(let t=0;t<40;t++){a1=pk([1,2,-1,1/ 2,3]);a2=pk([-1,-2,1/ 2,-3,2]);x=nz(-3,3);y=nz(-4,4);b1=y-a1*x;b2=y-a2*x;if(a1!==a2&&Number.isInteger(r6(b1))&&Number.isInteger(r6(b2))&&Math.abs(b1)<=5&&Math.abs(b2)<=5&&Math.abs(x)!==Math.abs(y))break;x=null;}
if(x===null)return null;
const T1=tagL(a1,b1,x,"f"),T2=tagL(a2,b2,x,"g");
return Qp("Les droites représentent "+M("f(x) = "+lin(a1,b1))+" et "+M("g(x) = "+lin(a2,b2))+". Lis les coordonnées de leur point d'intersection, puis vérifie-les par le calcul. Réponds « x ; y ».",[x,y],
"Les droites se coupent en "+pt("I",x,y)+". Vérification : "+M("f("+x+") = "+subL(a1,b1,x)+" = "+y)+" et "+M("g("+x+") = "+subL(a2,b2,x)+" = "+y)+".",
{ctx:"inter-lu",fig:PL([{f:(t)=>a1*t+b1},{f:(t)=>a2*t+b2}],[],{tags:[T1,T2]}),guide:[GS("Abscisse du point d'intersection (axe horizontal) ?",x,M(x)+"."),GS("Vérifie : "+M("f("+x+")")+" = ?",y,M(y)+" ; on trouve la même valeur avec g."),GP("Point « x ; y » ?",[x,y],pt("I",x,y)+".")],
traps:[TP([y,x],"Un point s'écrit (abscisse ; ordonnée)."),TP([0,b1],"Ça, c'est l'ordonnée à l'origine de f, pas le point commun.")]});};


const imageFrac=()=>{const[p,q]=pk([[3,4],[-3,4],[2,3],[-2,3],[5,2],[-1,2],[4,5],[-3,5]]),a=p/ q,b=nz2(-7,7),x=q*pk([-3,-2,2,3]),v=a*x+b;if(Math.abs(v)<2)return null;
return Qv("Soit "+M("f(x) = "+lin(a,b))+". Calcule "+M("f("+x+")")+" pour compléter le tableau de valeurs.",v,M("f("+x+") = "+subL(a,b,x)+" = "+fT(a*x)+sg(b)+" = "+fT(v))+".",
{ctx:"image-frac",guide:[GS(M(fT(a)+" \\cdot "+pT(x))+" = ? ("+M(fT(a))+" de "+M(x)+")",a*x,M(fT(a*x))+"."),GS(M("f("+x+")")+" = ?",v,M(fT(v))+".")],
traps:[TR(-a*x+b,"Attention au signe du produit."),TR(a*x,"N'oublie pas d'ajouter "+fT(b)+"."),TR(x/ a+b,"On multiplie x par "+fT(a)+" (on ne divise pas).")]});};
const imageQuad=()=>{const b=pk([-4,-3,-2,2,3,5]),c=pk([-6,-3,-1,1,4]),x=-R.int(2,5),v=x*x+b*x+c;if(Math.abs(v)<2)return null;
return Qv("Soit "+M("f(x) = "+quad(b,c))+". Calcule "+M("f("+x+")")+".",v,M("f("+x+") = "+sub2(b,c,x)+" = "+x*x+sg(b*x)+sg(c)+" = "+v)+".",
{ctx:"image-quad",guide:[GS(M("("+x+")^2")+" = ?",x*x,M(x*x)+" (un carré est positif)."),GS(M(b+" \\cdot ("+x+")")+" = ?",b*x,M(b*x)+"."),GS(M("f("+x+")")+" = ?",v,M(v)+".")],
traps:[TR(-x*x+b*x+c,"Tu as gardé le signe « − » : le carré d'un nombre négatif est positif (les parenthèses comptent)."),TR(x*x-b*x+c,"Attention au signe de "+b+" · ("+x+")."),TR(2*x+b*x+c,"x² n'est pas 2x.")]});};
const imagePuiss=()=>{const t=pk(["cube","inverse","carre"]);
if(t==="cube"){const a=pk([2,3,-2,1/ 2]),x=pk([-2,-3,2,3]),v=a*x**3;if(a===1/ 2&&x%2)return null;
return Qv("Soit "+M("f(x) = "+cx(a)+"x^3")+". Calcule "+M("f("+x+")")+".",v,M("f("+x+") = "+fT(a)+" \\cdot "+pT(x)+"^3 = "+fT(a)+" \\cdot "+pT(x**3)+" = "+fT(v))+".",
{ctx:"image-puiss",guide:[GS(M(pT(x)+"^3 = "+pT(x)+" \\cdot "+pT(x)+" \\cdot "+pT(x))+" = ?",x**3,M(x**3)+" (trois facteurs : "+(x<0?"le signe reste négatif":"positif")+")."),GS(M("f("+x+")")+" = ?",v,M(fT(v))+".")],
traps:[TR(a*3*x,"x³ n'est pas 3x."),TR(-v,"Un cube garde le signe du nombre."),TR((a*x)**3,"Le cube porte sur x seulement.")]});}
if(t==="inverse"){const x=pk([-2,-3,-4,3,4,-6]),m=pk([2,3,-2,5]),a=x*m*pk([1,2]),v=a/ x;
return Qv("Soit "+M("f(x) = \\frac{"+a+"}{x}")+". Calcule "+M("f("+x+")")+".",v,M("f("+x+") = \\frac{"+a+"}{"+x+"} = "+fT(v))+".",
{ctx:"image-puiss",guide:[GS(M(a+" \\div "+pT(x))+" = ?",v,M(fT(v))+".")],traps:[TR(x/ a,"C'est "+a+" divisé par x (et non l'inverse)."),TR(-v,"Règle des signes de la division."),TR(a*x,"On divise, on ne multiplie pas.")]});}
const a=pk([-2,-3,3,-1/ 2]),x=pk([-2,-3,-4,4,3]),v=a*x*x;if(a===-1/ 2&&x%2)return null;
return Qv("Soit "+M("f(x) = "+cx(a)+"x^2")+". Calcule "+M("f("+x+")")+".",v,M("f("+x+") = "+fT(a)+" \\cdot "+pT(x)+"^2 = "+fT(a)+" \\cdot "+x*x+" = "+fT(v))+".",
{ctx:"image-puiss",guide:[GS(M(pP(x)+"^2")+" = ?",x*x,M(x*x)+"."),GS(M("f("+x+")")+" = ?",v,M(fT(v))+".")],traps:[TR((a*x)**2,"Le carré porte sur x seulement : "+fT(a)+" · x², pas ("+fT(a)+"x)²."),TR(-v,"x² est positif ; le signe vient de "+fT(a)+"."),TR(a*2*x,"x² n'est pas 2x.")]});};
const antecedent=()=>{const a=nz2(-5,6),b=nz2(-9,9),x=nz2(-7,7),y=a*x+b;if(Math.abs(y)<2||y===x)return null;
return Qv("Soit "+M("f(x) = "+lin(a,b))+". Quel nombre "+M("x")+" a pour image "+M(y)+" par "+M("f")+" ? (on cherche sa pré-image)",x,
"On résout "+M("f(x) = "+y)+" : "+M(lin(a,b)+" = "+y)+", "+M(a+"x = "+(y-b))+", "+M("x = "+x)+".",
{ctx:"antecedent",guide:[GS("On résout "+M(lin(a,b)+" = "+y)+". "+M(a+"x")+" = ?",y-b,M(y-b)+"."),GS(M("x")+" = ?",x,M(x)+".")],
traps:[TR(a*y+b,"Ça, c'est l'image de "+y+". On cherche le x dont l'image vaut "+y+"."),TR((y+b)/ a,"Pour isoler "+a+"x, on soustrait "+b+"."),TR(-x,"Attention aux signes en divisant par "+a+".")]});};
const imageFrac2=()=>{const[p,q]=pk([[-2,3],[2,3],[3,4],[-3,4],[1,3],[-5,6]]),[r,s]=pk([[4,5],[1,2],[-3,5],[-1,3],[5,2]]),a=p/ q,b=r/ s,x=pk([2,3,-1,-2,4]),v=a*x+b;
if(Number.isInteger(r6(v))||den(v)>30||Number.isInteger(r6(a*x))&&Math.abs(a*x)<2)return null;
return Qv("Soit "+M("f(x) = "+lin(a,b))+". Calcule l'image de "+M(x)+" par "+M("f")+" (fraction irréductible).",v,
M("f("+x+") = "+subL(a,b,x)+" = "+fT(a*x)+sg(b)+" = "+fT(v))+" (même dénominateur pour additionner).",
{ctx:"image-frac2",canon:fS(v),guide:[GS(M(fT(a)+" \\cdot "+pT(x))+" = ?",a*x,M(fT(a*x))+"."),GS("Additionne "+M(fT(a*x)+sg(b))+" (dénominateur commun) :",v,M(fT(v))+".")],
traps:[TR(-a*x+b,"Attention au signe de "+fT(a)+" · "+x+"."),TR(a*x-b,"Attention au signe de "+fT(b)+"."),TR(r6((p*x+r)/(q+s)),"On n'additionne pas les dénominateurs : on met au même dénominateur.")]});};
const imageRacine=()=>{const ant=R.rand()<0.5,a=pk([2,3,-2,1]),b=nz2(-6,6),r=R.int(2,9);
if(!ant){const x=r*r,v=a*r+b;if(Math.abs(v)<2)return null;
return Qv("Soit "+M("f(x) = "+cx(a)+"\\sqrt{x}"+sg(b))+". Calcule "+M("f("+x+")")+".",v,M("f("+x+") = "+(a===1?"":a+" \\cdot ")+"\\sqrt{"+x+"}"+sg(b)+" = "+(a===1?"":a+" \\cdot ")+r+sg(b)+" = "+v)+".",
{ctx:"image-racine",guide:[GS(M("\\sqrt{"+x+"}")+" = ?",r,M(r)+" (car "+M(r+"^2 = "+x)+")."),GS(M("f("+x+")")+" = ?",v,M(v)+".")],traps:[TR(a*x/ 2+b,"√"+x+" n'est pas "+x+" ÷ 2."),TR(a*x+b,"N'oublie pas la racine carrée.")]});}
const y=a*r+b;if(a<0||Math.abs(y)<2)return null;
return Qv("Soit "+M("f(x) = "+cx(a)+"\\sqrt{x}"+sg(b))+". Quel nombre "+M("x")+" a pour image "+M(y)+" ?",r*r,
M(cx(a)+"\\sqrt{x}"+sg(b)+" = "+y)+", "+M(cx(a)+"\\sqrt{x} = "+a*r)+", "+M("\\sqrt{x} = "+r)+", donc "+M("x = "+r+"^2 = "+r*r)+".",
{ctx:"image-racine",guide:[GS("Isole la racine : "+M("\\sqrt{x}")+" = ?",r,M(r)+"."),GS("Quel nombre a pour racine carrée "+M(r)+" ? "+M("x")+" = ?",r*r,M(r+"^2 = "+r*r)+".")],traps:[TR(r,"Ça, c'est \\(\\sqrt{x}\\) ; pour trouver \\(x\\), élève ce nombre au carré."),TR(2*r,"Le nombre dont la racine vaut "+r+" est "+r+"², pas 2 · "+r+".")]});};
const antecedentFrac=()=>{const[p,q]=pk([[3,4],[2,3],[-3,4],[5,2],[-2,5],[4,3]]),a=p/ q,b=nz2(-6,6),x=pk([2,3,5,6,-1,-2,7]),y=a*x+b;
if(Number.isInteger(r6(y))&&R.rand()<0.6||Number.isInteger(r6(x*p/ q))||Math.abs(y)<1e-9)return null;
return Qv("Soit "+M("f(x) = "+lin(a,b))+". Complète le tableau : quel nombre "+M("x")+" a pour image "+M(fT(y))+" ?",x,
"On résout "+M(lin(a,b)+" = "+fT(y))+" : "+M(cx(a)+"x = "+fT(y)+sg(-b)+" = "+fT(y-b))+", puis on multiplie par "+M(fT(1/ a))+" : "+M("x = "+x)+".",
{ctx:"antecedent-frac",guide:[GS("Soustrais "+M(fT(b))+" des deux côtés : "+M(cx(a)+"x")+" = ?",y-b,M(fT(y-b))+"."),GS("Multiplie par "+M(fT(1/ a))+" (l'inverse de "+M(fT(a))+") : "+M("x")+" = ?",x,M(x)+".")],
traps:[TR(a*y+b,"Ça, c'est l'image de "+fT(y)+". On cherche le x dont l'image vaut "+fT(y)+"."),TR((y+b)/ a,"On soustrait "+fT(b)+", on n'ajoute pas."),TR((y-b)*a,"On divise par "+fT(a)+" : on multiplie par son inverse "+fT(1/ a)+".")]});};
const lineaireTableau=()=>{const[x0,y0]=pk([[5,7],[3,11],[4,9],[5,3],[2,7],[10,3],[4,-6],[5,-8]]),a=y0/ x0,img=R.rand()<0.5;
if(img){const d=pk([7,3,9,11].filter((t)=>t!==x0&&t!==Math.abs(y0))),n=pk([-2,2,4,-3,5]),x=n/ d,v=a*x;if(Number.isInteger(r6(v)))return null;
return Qv("Ce tableau est celui d'une fonction linéaire "+M("f")+". Détermine "+M("f(x)")+", puis complète la case « ? ». "+tab([x0,fT(x)],[y0,"?"]),v,
"Linéaire : "+M("f(x) = ax")+" avec "+M("a = \\frac{"+y0+"}{"+x0+"}")+", donc "+M("f(x) = "+fT(a)+"x")+" et "+M("f\\left("+fT(x)+"\\right) = "+fT(a)+" \\cdot "+pT(x)+" = "+fT(v))+".",
{ctx:"lineaire-tableau",canon:fS(v),guide:[GS("Coefficient "+M("a = f("+x0+") \\div "+x0)+" = ?",a,M(fT(a))+"."),GS(M("f\\left("+fT(x)+"\\right)")+" = ?",v,M(fT(v))+".")],
traps:[TR(x/ a,"f(x) = a · x : on multiplie par a."),TR(x*x0/ y0,"Le coefficient est f(x) ÷ x = "+y0+"/"+x0+", pas l'inverse."),TR(y0+x-x0,"Une fonction linéaire est une proportionnalité, pas un décalage.")]});}
const x=pk([0.5,1.5,2.5,0.3,0.6,1.2].filter((t)=>Number.isInteger(r6(t*y0*10))&&t!==1)),y=r6(a*x);if(x===undefined||dec(y)===false&&!Number.isInteger(y))return null;
return Qv("Ce tableau est celui d'une fonction linéaire "+M("f")+". Détermine "+M("f(x)")+", puis complète la case « ? ». "+tab([x0,"?"],[y0,dT(y)]),x,
"Linéaire : "+M("f(x) = "+fT(a)+"x")+". On résout "+M(fT(a)+"x = "+dT(y))+" : "+M("x = "+dT(y)+" \\cdot "+fT(1/ a)+" = "+dT(x))+".",
{ctx:"lineaire-tableau",guide:[GS("Coefficient "+M("a = f("+x0+") \\div "+x0)+" = ?",a,M(fT(a))+"."),GS("Antécédent de "+M(dT(y))+" : "+M(dT(y)+" \\div a")+" = ?",x,M(dT(x))+".")],
traps:[TR(a*y,"Ça, c'est l'image de "+dT(y)+" ; on cherche le x dont l'image vaut "+dT(y)+"."),TR(y*a*a,"On divise par a, on ne multiplie pas.")]});};
const situationCoef=()=>{const t=R.int(0,3);
if(t===0){const B=pk([12,15,18,21,27]);return Qv("On note "+M("k(x)")+" le volume (en cm³) d'une pyramide de hauteur "+M("x")+" cm dont la base a une aire de "+Q(B,"cm^2")+". C'est une fonction linéaire "+M("k(x) = ax")+". Que vaut "+M("a")+" ?",B/ 3,
"Volume d'une pyramide : "+M("\\frac{\\text{aire de la base} \\cdot \\text{hauteur}}{3} = \\frac{"+B+"x}{3}")+", donc "+M("k(x) = "+B/ 3+"x")+" et "+M("a = "+B/ 3)+".",
{ctx:"situation-coef",guide:[GS("Volume = aire de la base × hauteur ÷ 3 : "+M("k(x) = "+B+" \\cdot x \\div 3")+". Coefficient de "+M("x")+" ?",B/ 3,M(B/ 3)+".")],traps:[TR(B,"Le volume d'une pyramide est divisé par 3."),TR(B*3,"On divise par 3 (pas on multiplie).")]});}
if(t===1){const k=pk([2,3,4]),p=pk([2.4,3.6,4.5,5.2,7.5]),P=r6(p*k);return Qv("Au marché, "+k+" kg de poires coûtent "+Q(P,"CHF")+". On note "+M("h(x)")+" le prix (en CHF) de "+M("x")+" kg. C'est une fonction linéaire "+M("h(x) = ax")+". Que vaut "+M("a")+" ?",p,
"Prix d'un kilo : "+M(dT(P)+" \\div "+k+" = "+dT(p))+" CHF, donc "+M("h(x) = "+dT(p)+"x")+".",{ctx:"situation-coef",guide:[GS("Prix d'un kilo "+M(dT(P)+" \\div "+k)+" = ?",p,M(dT(p))+" CHF.")],traps:[TR(P,"Ça, c'est le prix de "+k+" kg ; a est le prix d'un kilo."),TR(r6(P*k),"On divise par "+k+" pour avoir le prix d'un kilo.")]});}
if(t===2){const k=pk([2,3,4]);return Qv("Un rectangle a une largeur de "+M("x")+" cm et une longueur "+(k===2?"double":k===3?"triple":"quadruple")+". On note "+M("p(x)")+" son périmètre (en cm). C'est une fonction linéaire "+M("p(x) = ax")+". Que vaut "+M("a")+" ?",2*(k+1),
M("p(x) = 2 \\cdot (x + "+k+"x) = 2 \\cdot "+(k+1)+"x = "+2*(k+1)+"x")+".",{ctx:"situation-coef",guide:[GS("Longueur + largeur = "+M(k+"x + x")+" : combien de x ?",k+1,M((k+1)+"x")+"."),GS("Périmètre = 2 × (longueur + largeur) : coefficient ?",2*(k+1),M(2*(k+1)+"x")+".")],traps:[TR(k+1,"Le périmètre compte deux longueurs et deux largeurs."),TR(k*2,"N'oublie pas les deux largeurs.")]});}
const[u,v]=pk([[4,6],[3,8],[5,6],[6,7]]);return Qv("On note "+M("V(x)")+" le volume (en cm³) d'un prisme droit de hauteur "+M("x")+" cm dont la base est un triangle rectangle de côtés de l'angle droit "+Q(u,"cm")+" et "+Q(v,"cm")+". C'est une fonction linéaire "+M("V(x) = ax")+". Que vaut "+M("a")+" ?",(u*v)/ 2,
"Aire de la base : "+M("\\frac{"+u+" \\cdot "+v+"}{2} = "+(u*v)/ 2)+" cm², donc "+M("V(x) = "+(u*v)/ 2+"x")+".",{ctx:"situation-coef",guide:[GS("Aire du triangle rectangle (base) ?",(u*v)/ 2,M((u*v)/ 2)+" cm²."),GS("Volume du prisme = aire de la base × hauteur : coefficient de x ?",(u*v)/ 2,M((u*v)/ 2)+".")],traps:[TR(u*v,"L'aire d'un triangle rectangle est divisée par 2."),TR((u*v)/ 6,"C'est un prisme, pas une pyramide : pas de division par 3.")]});};
const autreAntecedent=()=>{const h=pk([-2,-1,1,2,3]),b=-2*h,c=pk([-5,-3,-2,1,2]),f=(x)=>x*x+b*x+c,d=R.int(2,4),x1=pk([h-d,h+d]),x2=2*h-x1,v=f(x1);if(Math.abs(x2)<2||x2===v||Math.abs(v)<2)return null;
return Qv("Soit "+M("f(x) = "+quad(b,c))+". On a "+M("f("+x1+") = "+v)+". Quel autre nombre a la même image "+M(v)+" par "+M("f")+" ?",x2,
"Les images de "+M("f")+" sont symétriques autour de l'abscisse du sommet, "+M("x = "+h)+" (par exemple "+M("f("+(h-1)+") = f("+(h+1)+") = "+f(h+1))+"). "+M(x1)+" est à "+M(Math.abs(x1-h))+" de "+M(h)+" : l'autre nombre est "+M(x2)+". Vérification : "+M("f("+x2+") = "+sub2(b,c,x2)+" = "+v)+".",
{ctx:"autre-antecedent",guide:[GS("Les valeurs d'un tableau de "+M("f")+" sont symétriques autour de l'abscisse du sommet. Calcule "+M("f("+(h-1)+")")+" et "+M("f("+(h+1)+")")+" : valeur commune ?",f(h+1),M(f(h+1))+" : l'axe de symétrie est "+M("x = "+h)+"."),GS("Vérifie avec "+M(x1)+" : "+M("f("+x1+")")+" = ?",v,M(v)+"."),GS(M(x1)+" est à "+M(Math.abs(x1-h))+" de "+M(h)+" ; le nombre symétrique (de l'autre côté de "+M(h)+") est ?",x2,M(x2)+" ; vérification : "+M("f("+x2+") = "+v)+".")],
traps:[TR(-x1,"f(−x) = f(x) seulement si la courbe est symétrique autour de l'axe vertical (ici, autour de x = "+h+")."),TR(f(v),"Ça, c'est l'image de "+v+". On cherche un autre x d'image "+v+"."),TR(x1+b,"Calcule f de ta réponse pour vérifier.")]});};
const exprTableau=()=>{const t=R.int(0,3),xs=[0,1,2,5,10];
let F,ex,exT,nm,tr;
if(t===0){const a=pk([-3,3,-4,6,-1/ 2]);F=(x)=>a*x;ex=fS(a)+"*x";exT=cx(a)+"x";nm="linéaire";tr=[TX(fS(-a)+"*x","Signe : f(2) = "+fT(2*a)+"."),TX("x+"+fS(a-1),"Le tableau est proportionnel : f(x) = a · x.")];}
else if(t===1){const c=pk([1,-1,2,3,-4]),a=pk([1,2,-1]);F=(x)=>a*x*x+c;ex=(a===1?"":a===-1?"-":a+"*")+"x^2"+(c<0?"-":"+")+Math.abs(c);exT=cx(a)+"x^2"+sg(c);nm="quadratique";tr=[TX(fS(F(1)-c)+"*x"+(c<0?"-":"+")+Math.abs(c),"Les accroissements ne sont pas constants : ce n'est pas affine."),TX((a===1?"":a===-1?"-":a+"*")+"x^2","N'oublie pas f(0) = "+c+".")];}
else if(t===2){const a=pk([1/ 2,2,-1,3]);F=(x)=>a*x**3;ex=fS(a)+"*x^3";exT=cx(a)+"x^3";nm="puissance";tr=[TX(fS(a)+"*x^2","Compare f(10) et f(2) : × 125 quand x est multiplié par 5 : c'est un cube."),TX(fS(a*2)+"*x^2","Teste ton expression en x = 10.")];}
else{const a=pk([3,-2,5,1/ 2]),b=nz2(-6,6);F=(x)=>a*x+b;ex=linP(a,b);exT=lin(a,b);nm="affine";tr=[TX(fS(a)+"*x","f(0) = "+b+" ≠ 0 : ce n'est pas linéaire."),TX(fS(b)+"*x"+(a<0?"-":"+")+fS(Math.abs(a)),"f(0) est l'ordonnée à l'origine (le terme constant).")];}
const ys=xs.map(F);if(ys.some((v)=>Math.abs(v)>1100))return null;
return Qx("Voici le tableau de valeurs d'une fonction "+M("f")+" (linéaire, affine, quadratique ou puissance). Détermine son expression "+M("f(x)")+". "+M("\\begin{array}{c|c} x & f(x) \\\\ \\hline "+xs.map((x,i)=>x+" & "+dT(ys[i])).join(" \\\\ ")+" \\end{array}"),ex,
"Fonction "+nm+" : "+M("f(x) = "+exT)+". Vérification : "+M("f(5) = "+dT(F(5)))+" et "+M("f(10) = "+dT(F(10)))+".",
{ctx:"expr-tableau",canon:ex.replace(/\*/g,""),guide:[GS("Lis "+M("f(0)")+" (le terme constant) :",F(0),M(dT(F(0)))+"."),GX("Expression "+M("f(x)")+" ? (teste-la sur deux colonnes)",ex,M("f(x) = "+exT)+".")],traps:tr});};
const pourcent=()=>{const[p,q]=pk([[30,20],[50,50],[20,25],[10,10],[40,25],[25,40],[60,50]]),a=r6((1+p/ 100)*(1-q/ 100));if(Math.abs(a-1)<1e-9)return null;
return Qv("On désigne par "+M("x")+" le prix initial d'un objet. Il subit une hausse de "+p+" %, suivie immédiatement d'une baisse de "+q+" %. Le nouveau prix est "+M("k(x) = ax")+" (fonction linéaire). Que vaut "+M("a")+" ?",a,
"Hausse de "+p+" % : "+M("\\times "+dT(1+p/ 100))+" ; baisse de "+q+" % : "+M("\\times "+dT(1-q/ 100))+". "+M("k(x) = "+dT(1+p/ 100)+" \\cdot "+dT(1-q/ 100)+" \\cdot x = "+dT(a)+"x")+(a<1?" : le prix final est plus bas qu'au départ.":"."),
{ctx:"pourcent",guide:[GS("Coefficient de la hausse de "+p+" % ?",1+p/ 100,M(dT(1+p/ 100))+"."),GS("Coefficient de la baisse de "+q+" % ?",1-q/ 100,M(dT(1-q/ 100))+"."),GS("Produit des deux coefficients ?",a,M(dT(a))+".")],
traps:[TR(1+(p-q)/ 100,"Les pourcentages ne s'additionnent pas : la baisse porte sur le prix déjà augmenté. On multiplie les coefficients."),TR((p-q)/ 100,"a multiplie le prix initial : c'est un coefficient multiplicateur."),TR(1,"Une hausse puis une baisse du même pourcentage ne se compensent pas.")]});};
const imageQuadFrac=()=>{const b=pk([-2,-4,2,-3]),c=pk([-3,1,-1,2]),x=pk([1/ 2,-1/ 2,3/ 2,-3/ 2,1/ 3]),v=x*x+b*x+c;
return Qv("Soit "+M("f(x) = "+quad(b,c))+". Pour tracer sa courbe avec précision, calcule "+M("f\\left("+fT(x)+"\\right)")+" (fraction irréductible).",v,
M("f\\left("+fT(x)+"\\right) = "+sub2(b,c,x)+" = "+fT(x*x)+sg(b*x)+sg(c)+" = "+fT(v))+".",
{ctx:"image-quad-frac",canon:fS(v),guide:[GS(M(pP(x)+"^2")+" = ?",x*x,M(fT(x*x))+"."),GS(M(b+" \\cdot "+pT(x))+" = ?",b*x,M(fT(b*x))+"."),GS("Somme (même dénominateur) ?",v,M(fT(v))+".")],
traps:[TR(-x*x+b*x+c,"Le carré d'un nombre est positif."),TR(2*x+b*x+c,"x² n'est pas 2x."),TR(x*x-b*x+c,"Attention au signe de "+b+" · "+fT(x)+".")]});};


const coefExpr=()=>{const t=pk(["lin","aff","frac","dec"]);let a,b,D=false;
if(t==="lin"){a=nz2(-6,6);b=0;}else if(t==="aff"){a=nz2(-5,5);b=nz2(-9,9);}else if(t==="frac"){a=pk([3/ 4,-2/ 3,2/ 5,-3/ 2]);b=pk([-1/ 2,4/ 5,1/ 3,-5/ 4]);}else{a=pk([-2.5,1.5,-0.5,3.5]);b=pk([3.5,-1.5,2.5,-4.5]);D=true;}
const asks=t==="lin"?["pente","image"]:["pente","b","image"],ask=pk(asks),k=pk([2,3,-2]),img=a*k+b,v=ask==="pente"?a:ask==="b"?b:img;
const what=ask==="pente"?"sa pente (le coefficient de x)":ask==="b"?"son ordonnée à l'origine":"l'image de "+M(k);
return Qv("Pour la fonction "+M("f : x \\mapsto "+lin(a,b,D))+", donne "+what+(den(v)>1&&!D?", sous forme de fraction.":"."),v,
(b?"Fonction affine "+M("\\(f(x) = ax + b\\)"):"Fonction linéaire "+M("f(x) = ax"))+" avec "+M("a = "+(D?dT(a):fT(a)))+(b?" et "+M("b = "+(D?dT(b):fT(b))):"")+(ask==="image"?" ; "+M("f("+k+") = "+subL(a,b,k,D)+" = "+(D?dT(img):fT(img))):"")+".",
{ctx:"coef-expr",shownOk:ask!=="image",guide:[GS(ask==="pente"?"Le coefficient de "+M("x")+" ?":ask==="b"?"Le terme constant (sans x) ?":M(fT(a)+" \\cdot "+pT(k))+" = ?",ask==="image"?a*k:v,M(D?dT(ask==="image"?a*k:v):fT(ask==="image"?a*k:v))+".")].concat(ask==="image"?[GS(M("f("+k+")")+" = ?",img,M(D?dT(img):fT(img))+".")]:[]),
traps:ask==="pente"?[TR(b,"Ça, c'est l'ordonnée à l'origine (le terme sans x)."),TR(-a,"Le signe fait partie du coefficient.")]:ask==="b"?[TR(a,"Ça, c'est la pente (le coefficient de x)."),TR(-b,"Le signe fait partie de l'ordonnée à l'origine.")]:[TR(a*k-b,"Attention au signe de b."),TR(a+k+b,"On multiplie a par "+k+"."),TR(a*k,"N'oublie pas b.")]});};
const typeFonction=()=>{const L=[["constante",()=>{const b=nz2(-9,9),k=R.int(2,4);return[pk([fT(b),k+"(x "+sg(b)+") - "+k+"x"]),b];}],["linéaire",()=>{const a=nz2(-6,6);return[pk([a+"x","\\frac{x}{"+Math.abs(a)+"}","3(x + 2) - 6 + "+(a-3)+"x"].slice(0,a>=5?3:2)),a];}],
["affine (non linéaire)",()=>{const a=nz2(-5,5),b=nz2(-7,7);return[pk([lin(a,b),fT(b)+(a<0?" - "+-a:" + "+a)+"x","(x + 1)^2 - x^2"+sg(b-1)]),a];}],["quadratique",()=>{const b=nz2(-4,4),c=nz2(-5,5);return[pk([quad(b,c),"2x^2"+sg(c),"x(x "+sg(b)+")"]),b];}]];
const k=R.int(0,3),[ex]=L[k][1]();
return choose("De quel type est la fonction "+M("f(x) = "+ex)+" ? (réduis l'expression si besoin)",L.map((x,i)=>[x[0],i===k,i===0?"une fonction constante ne dépend pas de x.":i===1?"une fonction linéaire s'écrit ax (sans terme constant).":i===2?"une fonction affine s'écrit ax + b, sans x².":"une fonction quadratique contient un terme en x² (après réduction)."]),
"Après réduction, "+M("f(x)")+" est de la forme "+["« b » (aucun x)","« ax »","« ax + b », avec b ≠ 0","« ax² + bx + c », avec a ≠ 0"][k]+" : fonction "+L[k][0]+".",{ctx:"type-fonction"});};
const tracePente=()=>{const[p,q]=pk([[2,3],[-2,3],[3,4],[-3,2],[1,2],[5,2],[-1,3],[3,5]]),a=p/ q,b=nz2(-4,4),dx=q*pk([1,2]);
return Qv("Pour tracer la droite de "+M("f(x) = "+lin(a,b))+", on place d'abord le point "+pt("",0,b)+". En partant de ce point, on avance de "+M(dx)+" vers la droite. De combien faut-il monter (nombre négatif s'il faut descendre) pour retrouver la droite ?",a*dx,
"La pente "+M(fT(a))+" : quand "+M("x")+" augmente de "+M(dx)+", "+M("f(x)")+" varie de "+M(fT(a)+" \\cdot "+dx+" = "+fT(a*dx))+". Deuxième point : "+pt("",dx,b+a*dx)+".",
{ctx:"trace-pente",guide:[GS("Variation de "+M("f(x)")+" quand "+M("x")+" augmente de 1 (la pente) ?",a,M(fT(a))+"."),GS("Pour "+M(dx)+" pas : "+M(fT(a)+" \\cdot "+dx)+" = ?",a*dx,M(fT(a*dx))+".")],
traps:[TR(dx/ a,"La pente est vertical ÷ horizontal : on monte de pente × avancée."),TR(-a*dx,"Pente "+(a>0?"positive : la droite monte.":"négative : la droite descend.")),TR(b+a*dx,"Ça, c'est l'ordonnée du 2e point ; on demande de combien on monte.")]});};
const penteLue=()=>{const[p,q]=pk([[2,1],[-2,1],[3,1],[1,2],[-1,2],[2,3],[-2,3],[3,2],[-3,2]]),a=p/ q,b=nz(-3,3);
const pts=[[0,b],[q,b+p]].map(([x,y])=>[x,y,""]);if(Math.abs(b+p)>6)return null;
return Qv("La droite représente une fonction affine. Lis sa pente"+(q>1?" (fraction)":"")+".",a,
"En partant du point "+pt("",0,b)+", on avance de "+M(q)+" et on "+(p>0?"monte":"descend")+" de "+M(Math.abs(p))+" : pente "+M("\\frac{"+p+"}{"+q+"}"+(q>1?"":" = "+p))+".",
{ctx:"pente-lue",canon:fS(a),fig:PL([{f:(x)=>a*x+b}],pts),guide:[GS("Entre les deux points marqués, de combien avance-t-on horizontalement ?",q,M(q)+"."),GS("De combien monte-t-on (négatif si on descend) ?",p,M(p)+"."),GS("Pente = vertical ÷ horizontal ?",a,M(fT(a))+".")],
traps:[TR(1/ a,"La pente est vertical ÷ horizontal (pas l'inverse)."),TR(-a,"La droite "+(a>0?"monte":"descend")+" : vérifie le signe."),TR(b,"Ça, c'est l'ordonnée à l'origine.")]});};
const f0Donne=()=>{const a=nz2(-5,5),b=nz2(-9,9),x1=pk([-4,-3,-2,2,3,5]),y1=a*x1+b;if(Math.abs(y1)<2)return null;
return Qx("On considère une fonction affine "+M("f")+" telle que "+M("f(0) = "+b)+" et "+M("f("+x1+") = "+y1)+". Détermine l'expression de "+M("f(x)")+".",linP(a,b),
M("f(0) = b = "+b)+". Pente "+M("a = \\frac{"+y1+" - "+pT(b)+"}{"+x1+" - 0} = \\frac{"+(y1-b)+"}{"+x1+"} = "+a)+". Donc "+M("f(x) = "+lin(a,b))+".",
{ctx:"f0-donne",guide:[GS("Ordonnée à l'origine "+M("b = f(0)")+" ?",b,M(b)+"."),GS("Pente "+M("a = \\frac{f("+x1+") - f(0)}{"+x1+" - 0}")+" = ?",a,M(a)+"."),GX(M("f(x)")+" = ?",linP(a,b),M(lin(a,b))+".")],
traps:[TX(linP(-a,b),"Pente : ("+y1+" − "+pT(b)+") ÷ ("+x1+" − 0) ; attention aux signes."),TX(linP(b,a),"\\(b = f(0)\\) est le terme constant, \\(a\\) multiplie \\(x\\)."),TX(linP(1/ a,b),"La pente est (différence des images) ÷ (différence des x).")]});};
const deuxPoints=(fr)=>()=>{let a=null,b,x1,x2,y1,y2;
for(let t=0;t<40&&a===null;t++){const X1=nz(-4,3),X2=X1+R.int(2,6);if(!X2)continue;let A,Y1;if(fr){const[p,q]=pk([[-2,5],[1,2],[-1,2],[3,4],[2,3],[-3,5]]);A=p/ q;if((X2-X1)%q)continue;Y1=nz(-8,8);}else{A=nz2(-5,5);Y1=nz(-9,9);}const Y2=r6(Y1+A*(X2-X1)),Bb=Y1-A*X1;
if(Number.isInteger(Y2)&&Math.abs(Y2)<=20&&(fr?!Number.isInteger(r6(Bb))||R.rand()<0.3:Number.isInteger(r6(Bb)))&&Math.abs(Bb)>1e-9&&den(Bb)<=10){a=A;b=Bb;x1=X1;x2=X2;y1=Y1;y2=Y2;}}
if(a===null)return null;const nm=pk(["f","g","h"]);
return Qx("On considère une fonction affine "+M(nm)+" telle que "+M(nm+"("+x1+") = "+y1)+" et "+M(nm+"("+x2+") = "+y2)+". Détermine l'expression de "+M(nm+"(x)")+(fr?" (fractions acceptées).":"."),linP(a,b),
"Pente "+M("a = \\frac{"+y2+" - "+pT(y1)+"}{"+x2+" - "+pT(x1)+"} = \\frac{"+(y2-y1)+"}{"+(x2-x1)+"} = "+fT(a))+". Puis "+M(fT(a)+" \\cdot "+pT(x1)+" + b = "+y1)+", donc "+M("b = "+fT(b))+". "+M(nm+"(x) = "+lin(a,b))+".",
{ctx:fr?"deux-points-frac":"deux-points",guide:[GS("Pente "+M("a = \\frac{"+y2+" - "+pT(y1)+"}{"+x2+" - "+pT(x1)+"}")+" = ?",a,M(fT(a))+"."),GS("Remplace par "+M("("+x1+" \\,;\\, "+y1+")")+" : "+M(fT(a)+" \\cdot "+pT(x1)+" + b = "+y1)+". "+M("b")+" = ?",b,M(fT(b))+"."),GX(M(nm+"(x)")+" = ?",linP(a,b),M(lin(a,b))+".")],
traps:[TX(linP(1/ a,y1-x1/ a),"Pente = (différence des images) ÷ (différence des x), pas l'inverse."),TX(linP(a,y1+a*x1),"Tu t'es trompé de signe en calculant b : remplace x par l'abscisse du point avec son signe, entre parenthèses."),TX(linP(-a,y1+a*x1),"Différences dans le même ordre en haut et en bas.")]});};
const exprGraphe=(fr)=>()=>{let p,q,b,x1,y1,a;
for(let t=0;t<40;t++){[p,q]=fr?pk([[1,2],[-1,2],[2,3],[-2,3],[3,2],[-3,4],[1,3]]):pk([[2,1],[-2,1],[3,1],[-3,1],[1,2],[-1,2],[1,1],[-1,1]]);a=p/ q;
if(fr){x1=R.int(-4,-1);y1=R.int(-3,3);b=y1-a*x1;if(!Number.isInteger(r6(b))&&Math.abs(y1+2*p)<=6&&x1+2*q<=6&&den(b)<=4)break;}else{b=nz2(-4,4);x1=0;y1=b;if(Math.abs(b+2*p)<=6)break;}a=null;}
if(a===null)return null;const two=fr&&R.rand()<0.5,g2=two?[pk([2,-2,3]),nz(-3,3)]:null;
const fig=PL([{f:(x)=>a*x+b}].concat(two?[{f:(x)=>g2[0]*x+g2[1]}]:[]),fr?[[x1,y1,""],[x1+2*q,y1+2*p,""]]:[],two?{tags:[[x1+2*q+0.4,y1+2*p-0.9,"f"],[g2[0]>0?(4-g2[1])/ g2[0]+0.6:(-4-g2[1])/ g2[0]+0.6,g2[0]>0?3.8:-4.2,"g"]]}:{});
return Qx((two?"Les droites représentent deux fonctions affines "+M("f")+" et "+M("g")+". Détermine l'expression de "+M("f(x)"):"La droite représente une fonction affine "+M("f")+". Détermine l'expression de "+M("f(x)"))+(fr?" (fractions acceptées). Son ordonnée à l'origine tombe entre deux graduations, utilise donc les deux points marqués sur des nœuds du quadrillage.":" (lis l'ordonnée à l'origine et la pente)."),linP(a,b),
fr?"Points "+pt("",x1,y1)+" et "+pt("",x1+2*q,y1+2*p)+" : pente "+M("a = \\frac{"+2*p+"}{"+2*q+"} = "+fT(a))+" ; "+M("b = "+y1+" - "+pT(a)+" \\cdot "+pT(x1)+" = "+fT(b))+". "+M("f(x) = "+lin(a,b))+"."
:"La droite coupe l'axe vertical en "+M(b)+" : "+M("b = "+b)+" ; quand on avance de "+M(q)+", elle "+(p>0?"monte":"descend")+" de "+M(Math.abs(p))+" : "+M("a = "+fT(a))+". "+M("f(x) = "+lin(a,b))+".",
{ctx:fr?"expr-graphe-frac":"expr-graphe",fig,guide:(fr?[GS("Pente entre les deux points marqués (vertical ÷ horizontal) ?",a,M(fT(a))+"."),GS(M("b = y - ax")+" avec "+pt("",x1,y1)+" ?",b,M(fT(b))+".")]:[GS("Ordonnée à l'origine "+M("b")+" (où la droite coupe l'axe vertical) ?",b,M(b)+"."),GS("Pente "+M("a")+" ?",a,M(fT(a))+".")]).concat([GX(M("f(x)")+" = ?",linP(a,b),M(lin(a,b))+".")]),
traps:[TX(linP(1/ a,b),"La pente est vertical ÷ horizontal."),TX(linP(-a,b),"La droite "+(a>0?"monte":"descend")+" : vérifie le signe de la pente."),TX(linP(b,a),"b est le terme constant, a multiplie x.")]});};
const SITU=[
{c:"taxi",t:(a,b)=>"Le prix d'une course de taxi est "+M("P(x) = "+dT(a)+"x + "+dT(b))+" (en CHF), où "+M("x")+" est la distance parcourue en km.",a:[2.8,3.2,3.5],b:[6.5,7,8],A:"le prix de chaque kilomètre parcouru",B:"la prise en charge (prix fixe, payé même pour 0 km)",X:"le prix d'une course de 1 km",Y:"la distance maximale de la course"},
{c:"bougie",t:(a,b)=>"La hauteur d'une bougie allumée est "+M("h(t) = "+dT(b)+" - "+dT(a)+"t")+" (en cm), où "+M("t")+" est le temps en heures.",a:[1.5,2,2.5],b:[18,20,24],A:"la hauteur perdue chaque heure",B:"la hauteur de la bougie au moment où on l'allume",X:"la durée totale de la bougie",Y:"la hauteur après une heure"},
{c:"salle",t:(a,b)=>"Le prix d'un abonnement de salle de sport est "+M("P(n) = "+dT(a)+"n + "+dT(b))+" (en CHF), où "+M("n")+" est le nombre de séances.",a:[6,7.5,8],b:[90,120,150],A:"le prix de chaque séance",B:"la cotisation fixe (payée même sans séance)",X:"le prix de la première séance",Y:"le nombre de séances par an"},
{c:"citerne",t:(a,b)=>"Le volume d'eau dans une citerne qu'on vide est "+M("V(t) = "+dT(b)+" - "+dT(a)+"t")+" (en litres), où "+M("t")+" est le temps en minutes.",a:[12,15,25],b:[600,900,1200],A:"le volume qui s'écoule chaque minute",B:"le volume d'eau au départ",X:"la durée de la vidange",Y:"le volume après une minute"},
];
const interpreter=()=>{const S=pk(SITU),a=pk(S.a),b=pk(S.b),ask=R.rand()<0.5?"a":"b",v=ask==="a"?a:b;
const opts=sh([[S.A,ask==="a"],[S.B,ask==="b"],[S.X,false],[S.Y,false]]).map((o)=>[o[0],o[1],o[0]===S.X?"ça, ce serait la somme (ou la différence) des deux nombres.":o[0]===S.Y?"ce n'est pas lisible dans l'expression.":ask==="a"?"ça, c'est l'ordonnée à l'origine "+dT(b)+".":"ça, c'est la pente "+dT(a)+"."]);
return choose(S.t(a,b)+" Que représente le nombre "+M(dT(v))+" ?",opts,(ask==="a"?"C'est la pente : la variation pour une unité de plus ("+S.A+").":"C'est l'ordonnée à l'origine : la valeur au départ, pour 0 ("+S.B+")."),{ctx:"interpreter"});};
const situationTableau=()=>{const t=R.int(0,2);
if(t===0){const n=pk([8,10,12,15,20]),ask=R.rand()<0.5?"b":"n",v=ask==="b"?-360:180*(n-2);return Qv("Somme des angles d'un polygone : un triangle (3 côtés) a "+M("180^\\circ")+", un quadrilatère (4 côtés) "+M("360^\\circ")+", un pentagone (5 côtés) "+M("540^\\circ")+". La somme est une fonction affine du nombre "+M("n")+" de côtés : "+M("S(n) = an + b")+". "+(ask==="b"?"Que vaut "+M("b")+" ?":"Quelle est la somme des angles d'un polygone à "+n+" côtés (en degrés) ?"),v,
"Chaque côté de plus ajoute "+M("180^\\circ")+" : "+M("a = 180")+". "+M("S(3) = 180 \\cdot 3 + b = 180")+", donc "+M("b = -360")+" : "+M("S(n) = 180n - 360")+(ask==="n"?" et "+M("S("+n+") = 180 \\cdot "+n+" - 360 = "+dT(v)):"")+".",{ctx:"situation-tableau",shownOk:ask==="b",guide:[GS("De combien augmente "+M("S(n)")+" quand "+M("n")+" augmente de 1 ?",180,M(180)+"."),GS(M("b = S(3) - 3a")+" = ?",-360,M("180 - 540 = -360")+".")].concat(ask==="n"?[GS(M("S("+n+")")+" = ?",v,M(dT(v))+".")]:[]),traps:ask==="b"?[TR(180,"Ça, c'est a."),TR(360,"Attention au signe : 180 − 540.")]:[TR(180*n,"Tu as oublié l'ordonnée à l'origine b (la somme pour n = 0)."),TR(180*(n-3),"S(n) = 180n − 360 = 180(n − 2).")]});}
if(t===1){const k=pk([3,4,5]),n=pk([12,15,20,25]),v=(k-1)*n+1;return Qv("Avec des allumettes, on forme une rangée de "+(k===3?"triangles":k===4?"carrés":"pentagones")+" collés les uns aux autres (un côté commun entre deux voisins). Il faut "+k+" allumettes pour 1 figure, "+(2*k-1)+" pour 2, "+(3*k-2)+" pour 3. Le nombre d'allumettes est une fonction affine "+M("A(n) = an + b")+" du nombre "+M("n")+" de figures. Combien faut-il d'allumettes pour "+n+" figures ?",v,
"Chaque figure de plus ajoute "+M(k-1)+" allumettes (un côté est déjà là) : "+M("a = "+(k-1))+" ; "+M("A(1) = "+(k-1)+" + b = "+k)+", donc "+M("b = 1")+" et "+M("A("+n+") = "+(k-1)+" \\cdot "+n+" + 1 = "+v)+".",{ctx:"situation-tableau",guide:[GS("Accroissement "+M("a")+" d'une figure à la suivante ?",k-1,M(k-1)+"."),GS(M("b = A(1) - a")+" = ?",1,M("1")+"."),GS(M("A("+n+")")+" = ?",v,M(v)+".")],traps:[TR(k*n,"Les côtés communs ne se comptent qu'une fois : on ajoute "+(k-1)+" allumettes par figure."),TR((k-1)*n,"Tu as oublié l'ordonnée à l'origine b (la première allumette).")]});}
const[n1,n2,p1,p2]=pk([[100,300,35,65],[200,500,46,82],[100,400,28,64]]),a=r6((p2-p1)/(n2-n1)),b=r6(p1-a*n1),ask=R.rand()<0.5?"a":"b";
return Qv("Une imprimerie facture "+Q(p1,"CHF")+" pour "+n1+" cartes de visite et "+Q(p2,"CHF")+" pour "+n2+" cartes. Le prix est une fonction affine "+M("P(n) = an + b")+" du nombre de cartes. Que vaut "+M(ask)+" ("+(ask==="a"?"prix d'une carte, en CHF":"frais fixes, en CHF")+") ?",ask==="a"?a:b,
M("a = \\frac{"+p2+" - "+p1+"}{"+n2+" - "+n1+"} = "+dT(a))+" CHF par carte ; "+M("b = "+p1+" - "+dT(a)+" \\cdot "+n1+" = "+dT(b))+" CHF de frais fixes.",{ctx:"situation-tableau",guide:[GS("Pente "+M("a")+" (CHF par carte) ?",a,M(dT(a))+"."),GS("Frais fixes "+M("b")+" ?",b,M(dT(b))+".")][ask==="a"?"reverse":"slice"](),traps:ask==="a"?[TR(r6(p1/ n1),"Il y a des frais fixes : le prix n'est pas proportionnel au nombre de cartes."),TR(b,"Ça, c'est b.")]:[TR(p1,"b est le prix pour 0 carte."),TR(r6(p1+a*n1),"b = P("+n1+") − a · "+n1+".")]});};
const situation2pts=()=>{const t=R.int(0,2);
if(t===0){const a=pk([1.5,2,2.5]),h0=pk([18,20,24,25]),t1=R.int(1,3),t2=t1+R.int(2,4),y1=r6(h0-a*t1),y2=r6(h0-a*t2);if(y2<3)return null;
return Qv("Une bougie allumée diminue régulièrement. Elle mesure "+Q(y1,"cm")+" après "+t1+" h et "+Q(y2,"cm")+" après "+t2+" h. Quelle était sa hauteur au moment où on l'a allumée (en cm) ?",h0,
"Elle perd "+M("\\frac{"+dT(y1)+" - "+dT(y2)+"}{"+t2+" - "+t1+"} = "+dT(a))+" cm par heure. Au départ : "+M(dT(y1)+" + "+dT(a)+" \\cdot "+t1+" = "+h0)+" cm ("+M("h(t) = "+h0+" - "+dT(a)+"t")+").",
{ctx:"situation-2pts",guide:[GS("Hauteur perdue par heure ?",a,M(dT(a))+" cm."),GS("Hauteur au départ ("+M("t = 0")+") ?",h0,M(h0)+" cm.")],traps:[TR(r6(y1+a),"On remonte de "+t1+" h, pas d'une seule."),TR(r6(y1-a*t1),"Au départ la bougie était plus haute.")]});}
if(t===1){const a=pk([2.8,3.2,3.5]),b=pk([6.5,7,8]),k1=R.int(5,9),k2=k1+R.int(4,9),P1=r6(a*k1+b),P2=r6(a*k2+b);
return Qv("Un taxi applique un tarif affine : une course de "+k1+" km coûte "+Q(P1,"CHF")+" et une course de "+k2+" km coûte "+Q(P2,"CHF")+". Quelle est la prise en charge (prix fixe, en CHF) ?",b,
"Prix par km : "+M("\\frac{"+dT(P2)+" - "+dT(P1)+"}{"+k2+" - "+k1+"} = "+dT(a))+" CHF ; prise en charge : "+M(dT(P1)+" - "+dT(a)+" \\cdot "+k1+" = "+dT(b))+" CHF.",
{ctx:"situation-2pts",guide:[GS("Prix d'un km (pente) ?",a,M(dT(a))+" CHF."),GS("Prise en charge (ordonnée à l'origine) ?",b,M(dT(b))+" CHF.")],traps:[TR(a,"Ça, c'est le prix d'un km ; on demande la prise en charge (prix pour 0 km)."),TR(r6(P1-a),"Il faut enlever le prix de "+k1+" km, pas d'un seul.")]});}
const a=pk([3,4,5]),b=pk([12,15,20]),d1=R.int(2,4)*10,d2=d1+pk([20,30]),v1=b+a*d1/ 10,v2=b+a*d2/ 10;
return Qv("Un ressort s'allonge régulièrement quand on y suspend des masses : avec "+d1+" g il mesure "+Q(v1,"cm")+", avec "+d2+" g il mesure "+Q(v2,"cm")+". Quelle est sa longueur à vide (en cm) ?",b,
"Allongement : "+M("\\frac{"+v2+" - "+v1+"}{"+d2+" - "+d1+"} = "+dT(a/ 10))+" cm par gramme ; à vide : "+M(v1+" - "+dT(a/ 10)+" \\cdot "+d1+" = "+b)+" cm.",
{ctx:"situation-2pts",guide:[GS("Allongement par gramme (pente) ?",a/ 10,M(dT(a/ 10))+" cm."),GS("Longueur à vide ?",b,M(b)+" cm.")],traps:[TR(r6(v1-a/ 10),"Enlève l'allongement dû aux "+d1+" g, pas à un seul gramme."),TR(v1-(v2-v1),"La pente se calcule par gramme : divise par "+(d2-d1)+".")]});};
const TARIFS=[
{c:"livres",u:"livres achetés dans l'année",o:(A,a,B,b)=>"Un éditeur propose : formule A, abonnement annuel de "+Q(A,"CHF")+" plus "+Q(a,"CHF")+" par livre ; formule B, abonnement de "+Q(B,"CHF")+" plus "+Q(b,"CHF")+" par livre.",F:[[600,5,300,10],[400,4,250,9],[500,6,200,12]]},
{c:"telephone",u:"minutes d'appel par mois",o:(A,a,B,b)=>"Deux abonnements de téléphone : abonnement A, "+Q(A,"CHF")+" par mois plus "+Q(a,"CHF")+" la minute ; abonnement B, "+Q(B,"CHF")+" par mois plus "+Q(b,"CHF")+" la minute.",F:[[36,0.1,12,0.3],[25,0.05,10,0.2],[45,0.05,15,0.25]]},
{c:"train",u:"km parcourus",o:(A,a,B,b)=>"Pour voyager en train pendant l'été : formule A, une carte à "+Q(A,"CHF")+" puis "+Q(a,"CHF")+" par km ; formule B, "+(B?"une carte à "+Q(B,"CHF")+" puis ":"sans carte, ")+Q(b,"CHF")+" par km.",F:[[75,0.2,0,0.25],[150,0.1,50,0.2],[120,0.15,30,0.24]]},
];
const tarifsEgal=()=>{const T=pk(TARIFS),[A,a,B,b]=pk(T.F),n=r6((A-B)/(b-a));if(!Number.isInteger(n))return null;
return Qv(T.o(A,a,B,b)+" Pour combien de "+T.u+" les deux formules coûtent-elles le même prix ?",n,
M("A(x) = "+A+" + "+dT(a)+"x")+" et "+M("B(x) = "+(B?B+" + ":"")+dT(b)+"x")+". "+M((B?B+" + ":"")+dT(b)+"x = "+A+" + "+dT(a)+"x")+" ⟺ "+M(dT(r6(b-a))+"x = "+(A-B))+" ⟺ "+M("x = "+n)+". En dessous, B est moins chère ; au-dessus, A.",
{ctx:"tarifs-egal",guide:[GS("Écris "+M("A(x) = B(x)")+" et regroupe les x : coefficient de x ("+M(dT(b)+" - "+dT(a))+") ?",b-a,M(dT(r6(b-a)))+"."),GS("Différence des parts fixes "+M(A+" - "+B)+" ?",A-B,M(A-B)+"."),GS(M("x")+" = ?",n,M(n)+".")],
traps:[TR(r6((A+B)/(b-a)),"Les parts fixes se soustraient quand on regroupe."),TR(r6((A-B)/(a+b)),"Les prix par unité se soustraient : "+dT(b)+" − "+dT(a)+"."),TR(r6(A/ b),"Il faut égaler les deux formules complètes.")]});};


const parab=()=>{const s=pk([1,-1,0.5,-0.5]),h=R.int(-2,2),k=s>0?R.int(-5,-2):R.int(2,5);return{s,h,k,f:(x)=>s*(x-h)**2+k};};

const tagL=(a,b,xi,s)=>{let best=null;for(let xx=-5;xx<=5;xx+=0.5){const yy=a*xx+b;if(Math.abs(yy)<=4.6&&Math.abs(xx)>=1&&Math.abs(yy-0.9)>=0.6&&(!best||Math.abs(xx-xi)>Math.abs(best[0]-xi)))best=[xx,yy];}if(!best)best=[0,b];return[best[0]+0.5,best[1]+(a>0?-0.9:0.9),s];};
const imageLue=()=>{const P=parab(),xs=[-5,-4,-3,-2,-1,1,2,3,4,5].filter((x)=>x!==P.h&&Number.isInteger(P.f(x))&&Math.abs(P.f(x))<=5&&Math.abs(P.f(x))>=2&&Math.abs(P.f(x))!==Math.abs(x));if(!xs.length)return null;const x=pk(xs),v=P.f(x);
return Qv("On donne la représentation graphique d'une fonction "+M("f")+". Quelle est l'image de "+M(x)+" par "+M("f")+" ?",v,
"On part de "+M("x = "+x)+" sur l'axe horizontal, on va verticalement jusqu'à la courbe, puis horizontalement jusqu'à l'axe vertical : "+M("f("+x+") = "+v)+".",
{ctx:"image-lue",fig:PL([{f:P.f}]),guide:[GS("Repère "+M(x)+" sur l'axe HORIZONTAL et va jusqu'à la courbe : à quelle hauteur est le point ?",v,M(v)+".")],
traps:[TR(x,"L'image se lit sur l'axe vertical."),TR(-v,"Le point est "+(v<0?"sous":"au-dessus de")+" l'axe horizontal."),TR(P.f(-x),"Repère bien "+x+" (et non "+-x+").")]});};
const antecedentsLus=()=>{const P=parab(),d=pk([1,2,3]),y=P.f(P.h+d);if(!Number.isInteger(y)||Math.abs(y)>5||Math.abs(P.h+d)>5||Math.abs(P.h-d)>5||Math.abs(y)<1)return null;const s=[P.h-d,P.h+d];
return Qs("On donne la représentation graphique d'une fonction "+M("f")+". Quelles sont les pré-images de "+M(y)+" par "+M("f")+" ? Écris-les séparées par « ; ».",s,
"On part de "+M(y)+" sur l'axe vertical : la droite horizontale coupe la courbe en deux points, d'abscisses "+M(s[0])+" et "+M(s[1])+". Pré-images : "+M(s[0])+" et "+M(s[1])+".",
{ctx:"antecedents-lus",fig:PL([{f:P.f}]),guide:[GS("Repère "+M(y)+" sur l'axe VERTICAL et va horizontalement jusqu'à la courbe : abscisse du point de gauche ?",s[0],M(s[0])+"."),GS("Et du point de droite ?",s[1],M(s[1])+".")].concat([{ask:"Pré-images ?",spec:{kind:"set",values:s},sol:M(s[0])+" et "+M(s[1])+"."}]),
traps:[TS([s[1]],"Il y a deux points d'intersection : deux pré-images."),TS([P.f(y)].filter(isFinite),"Ça, c'est l'image de "+y+". On part de l'axe vertical.")]});};
const TYPES=["constante","linéaire","affine (non linéaire)","quadratique","puissance 3 (\\(x^3\\))"];
const typeGraphe=()=>{const k=R.int(0,4),c=pk([2,-3,3]),a=pk([2,-1.5,0.5,-2]),b=nz2(-3,3),s=pk([1,-1,0.5]),h=R.int(-2,2),K=R.int(-3,2),q3=pk([2,4]);
const F=[(x)=>c,(x)=>a*x,(x)=>a*x+b,(x)=>s*(x-h)**2+K,(x)=>x**3/ q3][k];
return choose("De quel type est la fonction représentée ?",TYPES.map((x,i)=>[x,i===k,["droite horizontale : f(x) ne dépend pas de x.","droite qui passe par l'origine.","droite qui ne passe pas par l'origine.","courbe en U (parabole), symétrique.","courbe qui monte, aplatie près de l'origine, sans symétrie axiale."][i]]),
["Droite horizontale : fonction constante.","Droite qui passe par l'origine : fonction linéaire.","Droite qui ne passe pas par l'origine : fonction affine.","Parabole : fonction quadratique.","Courbe de "+M("x^3")+" : fonction puissance 3."][k],{ctx:"type-graphe",fig:PL([{f:F}],[],{xr:[-5,5],yr:[-5,5]})});};
const interLue=()=>{let a1,a2,b1,b2,x,y;for(let t=0;t<40;t++){a1=pk([1,2,-1,1/ 2,3]);a2=pk([-1,-2,1/ 2,-3,2]);x=nz2(-3,3);y=nz(-4,4);b1=y-a1*x;b2=y-a2*x;if(a1!==a2&&Number.isInteger(r6(b1))&&Number.isInteger(r6(b2))&&Math.abs(b1)<=5&&Math.abs(b2)<=5&&Math.abs(x)!==Math.abs(y))break;x=null;}
if(x===null)return null;
const T1=tagL(a1,b1,x,"f"),T2=tagL(a2,b2,x,"g");
return Qv("Les droites représentent deux fonctions "+M("f")+" et "+M("g")+". Par lecture graphique, résous l'équation "+M("f(x) = g(x)")+".",x,
"Les droites se coupent au point "+pt("",x,y)+" : la solution est l'abscisse "+M("x = "+x)+" (et non l'ordonnée).",
{ctx:"inter-lue",fig:PL([{f:(t)=>a1*t+b1},{f:(t)=>a2*t+b2}],[],{tags:[T1,T2]}),guide:[GS("Repère le point où les deux droites se coupent. Son abscisse (axe horizontal) ?",x,M(x)+".")],
traps:[TR(y,"Ça, c'est la valeur commune f(x) = g(x) (l'ordonnée). La solution de l'équation est x."),TR(-x,"Le point est "+(x<0?"à gauche":"à droite")+" de l'axe vertical.")]});};
const nbAntecedents=()=>{const P=parab(),sommet=R.rand()<0.35;
if(sommet)return Qv("On donne la représentation graphique d'une fonction "+M("f")+". Quelle image admet exactement une pré-image ?",P.k,
"Une droite horizontale coupe la parabole en deux points, sauf au niveau du sommet "+pt("S",P.h,P.k)+" : seul "+M(P.k)+" a une seule pré-image ("+M(P.h)+").",
{ctx:"nb-antecedents",fig:PL([{f:P.f}]),guide:[GS("Coordonnée verticale (ordonnée) du sommet de la courbe ?",P.k,M(P.k)+".")],traps:[TR(P.h,"Ça, c'est la pré-image (l'abscisse du sommet). On demande l'image."),TR(-P.k,"Le sommet est "+(P.k<0?"sous":"au-dessus de")+" l'axe horizontal.")]});
const y=R.int(-5,5),n=y===P.k?1:(y-P.k)*P.s>0?2:0;if(y===P.k||Math.abs(y)<1)return null;
return choose("On donne la représentation graphique d'une fonction "+M("f")+". Combien le nombre "+M(y)+" a-t-il de pré-images par "+M("f")+" ?",[["aucune",n===0,"la droite horizontale "+M("y = "+y)+" coupe la courbe."],["une seule",n===1,"une seule pré-image seulement au niveau du sommet."],["deux",n===2,"la droite horizontale "+M("y = "+y)+" ne coupe pas la courbe."]],
"On trace la droite horizontale "+M("y = "+y)+" : elle "+(n===2?"coupe la courbe en deux points : deux pré-images.":"ne coupe pas la courbe (le sommet est à la hauteur "+M(P.k)+") : aucune pré-image."),{ctx:"nb-antecedents",fig:PL([{f:P.f}]),guide:[GS("Hauteur (ordonnée) du sommet de la courbe ?",P.k,M(P.k)+".")]});};
const eqKLue=()=>{const P=parab(),d=pk([1,2,3]),y=P.f(P.h+d);if(!Number.isInteger(y)||Math.abs(y)>5||Math.abs(P.h+d)>5||Math.abs(P.h-d)>5||(P.h-d)*(P.h+d)===0)return null;const s=[P.h-d,P.h+d];
return Qs("Résous graphiquement l'équation "+M("f(x) = "+y)+", où "+M("f")+" est la fonction représentée. Écris les solutions séparées par « ; ».",s,
"On trace la droite horizontale "+M("y = "+y)+" et on lit les abscisses des points d'intersection avec la courbe : "+M("x = "+s[0])+" ou "+M("x = "+s[1])+".",
{ctx:"eq-k-lue",fig:PL([{f:P.f}]),guide:[GS("Trace (de tête) la droite horizontale "+M("y = "+y)+". Abscisse du point d'intersection de gauche ?",s[0],M(s[0])+"."),GS("Et de droite ?",s[1],M(s[1])+".")].concat([{ask:"Solutions ?",spec:{kind:"set",values:s},sol:M(s[0])+" ; "+M(s[1])+"."}]),
traps:[TS([s[0]],"La droite coupe la courbe deux fois : deux solutions."),TS([P.f(y)].filter(isFinite),"On cherche les "+M("x")+" tels que "+M("f(x) = "+y)+" : on part de l'axe vertical.")]});};
const SITL=[
{c:"benefice",to:8,t:"Le bénéfice (en milliers de CHF) d'un petit atelier dépend du nombre "+M("x")+" de centaines d'objets fabriqués par mois, selon "+M("B(x) = -x^2 + 8x - 7")+" (représenté ci-dessous).",f:(x)=>-x*x+8*x-7,xr:[-1,9],yr:[-8,10],
Q:[["Pour combien de centaines d'objets le bénéfice est-il maximal ?",4,"le sommet de la courbe est au-dessus de x = 4.",[[9,"Ça, c'est le bénéfice maximal (ordonnée du sommet)."]]],["Quel est le bénéfice maximal (en milliers de CHF) ?",9,"le sommet est à la hauteur 9.",[[4,"Ça, c'est le nombre d'objets (abscisse du sommet)."]]],["Le bénéfice est nul pour 1 et pour un autre nombre de centaines d'objets : lequel ?",7,"la courbe recoupe l'axe horizontal en x = 7.",[[-7,"Ça, c'est B(0) : le bénéfice sans rien fabriquer."],[1,"On demande l'autre nombre."]]]]},
{c:"fontaine",to:5,t:"Le jet d'une fontaine suit la courbe "+M("h(x) = -x^2 + 4x + 5")+", où "+M("h")+" est la hauteur de l'eau (en m) et "+M("x")+" la distance horizontale (en m) depuis la buse (représentée ci-dessous).",f:(x)=>-x*x+4*x+5,xr:[-1,6],yr:[-1,10],
Q:[["À quelle distance de la buse le jet est-il le plus haut (en m) ?",2,"le sommet est au-dessus de x = 2.",[[9,"Ça, c'est la hauteur maximale."]]],["Quelle est la hauteur maximale du jet (en m) ?",9,"le sommet est à la hauteur 9.",[[2,"Ça, c'est la distance horizontale."]]],["À quelle distance de la buse l'eau retombe-t-elle au sol (h = 0) ?",5,"la courbe coupe l'axe horizontal en x = 5.",[[-1,"Une distance depuis la buse est positive."],[9,"Ça, c'est la hauteur maximale."]]],["À quelle hauteur l'eau sort-elle de la buse (x = 0), en m ?",5,"h(0) = 5.",[[9,"Ça, c'est la hauteur maximale."],[2,"Lis h(0), sur l'axe vertical."]]]]},
{c:"barrage",to:6,t:"Pendant des travaux, le niveau d'un lac de barrage (en m au-dessus d'un repère) est "+M("N(t) = 0{,}5t^2 - 2t + 6")+", où "+M("t")+" est le temps en semaines (représenté ci-dessous, de 0 à 6 semaines).",f:(x)=>0.5*x*x-2*x+6,xr:[-1,7],yr:[-1,13],
Q:[["Après combien de semaines le niveau est-il le plus bas ?",2,"le sommet (point le plus bas) est au-dessus de t = 2.",[[4,"Ça, c'est le niveau le plus bas."]]],["Quel est le niveau le plus bas (en m) ?",4,"le sommet est à la hauteur 4.",[[2,"Ça, c'est la durée."]]],["Quel est le niveau après 6 semaines (en m) ?",12,"N(6) = 18 − 12 + 6 = 12.",[[6,"6 est la durée ; lis le niveau sur l'axe vertical."]]]]},
];
const situationLecture=()=>{const S=pk(SITL),[qq,v,why,tr]=pk(S.Q);
return Qv(S.t+" "+qq,v,"Lecture graphique : "+why,{ctx:"situation-lecture",shownOk:true,fig:PL([{f:S.f,from:0,to:S.to}],[],{xr:S.xr,yr:S.yr,maxH:250,step:2}),guide:[GS(qq.replace(/ \(.*\)/,"")+" (lis sur le graphique)",v,M(v)+" : "+why)],traps:tr.map(([x,m])=>TR(x,m))});};
const eqGraphVerif=()=>{let a1,b1,a2,b2,x;for(let t=0;t<40;t++){a1=pk([-1,-2,1,2]);b1=nz(-3,3);a2=pk([1/ 2,-1/ 2,1/ 3,3/ 2]);b2=nz(-3,3);if(a1===a2)continue;x=(b2-b1)/(a1-a2);if(Math.abs(Math.round(x*10)/ 10-x)>1e-6&&Math.abs(x)<4.5&&den(x)<=7&&Math.abs(a1*x+b1)<5)break;x=null;}
if(x===null)return null;
return Qv("On donne "+M("f(x) = "+lin(a1,b1))+" et "+M("g(x) = "+lin(a2,b2))+". Par lecture graphique, la solution de "+M(lin(a1,b1)+" = "+lin(a2,b2))+" est environ "+M(dT(Math.round(x*10)/ 10))+". Résous l'équation de manière algébrique pour obtenir la valeur exacte (fraction).",x,
M(lin(a1,b1)+" = "+lin(a2,b2))+" ⟺ "+M(fT(r6(a1-a2))+"x = "+fT(b2-b1))+" ⟺ "+M("x = "+fT(x))+" (≈ "+M(dT(Math.round(x*100)/ 100))+", cohérent avec la lecture).",
{ctx:"eq-graph-verif",canon:fS(x),fig:PL([{f:(t)=>a1*t+b1},{f:(t)=>a2*t+b2}],[],{tags:[tagL(a1,b1,x,"f"),tagL(a2,b2,x,"g")]}),
guide:[GS("Regroupe les x d'un côté : coefficient "+M(fT(a1)+" - "+pT(a2))+" = ?",a1-a2,M(fT(r6(a1-a2)))+"."),GS("Et les nombres de l'autre : "+M(fT(b2)+" - "+pT(b1))+" = ?",b2-b1,M(fT(b2-b1))+"."),GS(M("x")+" = ?",x,M(fT(x))+".")],
traps:[TR(Math.round(x*10)/ 10,"C'est la valeur lue, approchée ; on demande la valeur exacte."),TR((b2+b1)/(a1-a2),"En regroupant, "+fT(b1)+" change de côté : on le soustrait."),TR((b2-b1)/(a1+a2),"En regroupant, "+fT(a2)+"x change de côté : on le soustrait.")]});};
const tarifs3=()=>{const T=pk(TARIFS),[A,a,B,b]=pk(T.F),n=r6((A-B)/(b-a));if(!Number.isInteger(n))return null;
const Us=[20,25,30,40].filter((U)=>Number.isInteger(r6(B/(U-b)))&&B/(U-b)>=5),withC=T.c==="livres"&&Us.length&&R.rand()<0.5;
if(!withC)return Qv(T.o(A,a,B,b)+" Combien de "+T.u+" faut-il au minimum pour que la formule A coûte au plus autant que la formule B ?",n,
"Les deux formules coûtent autant quand "+M(A+" + "+dT(a)+"x = "+(B?B+" + ":"")+dT(b)+"x")+", soit "+M(dT(r6(b-a))+"x = "+(A-B))+" et "+M("x = "+n)+". Au-delà, A est moins chère (son prix par unité est plus bas) : il faut au moins "+M(n)+".",
{ctx:"tarifs",guide:[GS("Résous "+M("A(x) = B(x)")+" : "+M("x")+" = ?",n,M(n)+"."),GS("Au-delà de ce nombre, la formule au prix par unité le plus bas (A) gagne. Réponse ?",n,"Au moins "+M(n)+".")],traps:[TR(r6(A/ a),"Compare A à B, pas A seule."),TR(r6((A+B)/(b-a)),"Les parts fixes se soustraient.")]});
const U=pk(Us),x0=r6(B/(U-b));
return Qv(T.o(A,a,B,b)+" Formule C : pas d'abonnement, "+Q(U,"CHF")+" par livre. Jusqu'à combien de livres la formule C coûte-t-elle au plus autant que la formule B ?",x0,
M(U+"x = "+B+" + "+b+"x")+" ⟺ "+M((U-b)+"x = "+B)+" ⟺ "+M("x = "+x0)+" : jusqu'à "+M(x0)+" livres, C ne coûte pas plus que B ; au-delà, B est moins chère.",
{ctx:"tarifs",guide:[GS("Prix avec C pour "+M("x")+" livres : "+M(U+"x")+" ; avec B : "+M(B+" + "+b+"x")+". Résous l'égalité : "+M((U-b)+"x")+" = ?",B,M(B)+"."),GS(M("x")+" = ?",x0,M(x0)+".")],
traps:[TR(r6(B/ U),"La formule B a aussi un prix par livre : "+U+"x = "+B+" + "+b+"x."),TR(n,"Ça, c'est la comparaison de A et B.")]});};
const volumesEgaux=()=>{const H=pk([8,9,12,10,6]),cyl=R.rand()<0.4,[l,w]=pk([[5,3],[6,4],[4,3],[8,5]]),x=H/ 4;
const q=cyl?"Un solide est formé d'un cylindre surmonté d'un cône de même base. La hauteur totale du solide est "+Q(H,"cm")+" ; la hauteur du cylindre est "+M("x")+" cm. Pour quelle valeur de "+M("x")+" le volume du cylindre et celui du cône sont-ils égaux ?"
:"Un solide est formé d'un parallélépipède rectangle (longueur "+Q(l,"cm")+", largeur "+Q(w,"cm")+", hauteur "+M("x")+" cm) surmonté d'une pyramide de même base. La hauteur totale du solide est "+Q(H,"cm")+". Pour quelle valeur de "+M("x")+" le volume "+M("V_1(x)")+" du parallélépipède et le volume "+M("V_2(x)")+" de la pyramide sont-ils égaux ?";
const B=cyl?"\\pi r^2":String(l*w);
return Qv(q,x,"Hauteur de la "+(cyl?"partie conique":"pyramide")+" : "+M(H+" - x")+". "+M(B+" \\cdot x = \\frac{"+B+" \\cdot ("+H+" - x)}{3}")+" ⟺ "+M("3x = "+H+" - x")+" ⟺ "+M("4x = "+H)+" ⟺ "+M("x = "+dT(x))+" cm.",
{ctx:"volumes-egaux",guide:[GS("Hauteur de la "+(cyl?"partie conique":"pyramide")+" pour "+M("x = 1")+" ?",H-1,M(H+" - 1 = "+(H-1))+" (en général "+M(H+" - x")+")."),GS("Écris l'égalité des deux volumes et simplifie-la (plus de fraction ni d'aire de base). Les "+M("x")+" regroupés à gauche, quel est leur coefficient ?",4,M(B+" \\cdot x = \\frac{"+B+"("+H+" - x)}{3}")+" ; on simplifie par l'aire de la base et on multiplie par 3 : "+M("3x = "+H+" - x")+", soit "+M("4x = "+H)+"."),GS(M("x")+" = ?",x,M("x = "+dT(x))+" cm.")],
traps:[TR(H/ 2,"Les volumes ne sont pas égaux à mi-hauteur : le volume "+(cyl?"d'un cône":"d'une pyramide")+" est divisé par 3."),TR(H/ 3,M("3x = "+H+" - x")+" : le "+M("x")+" de droite passe à gauche."),TR(3*H/ 4,"x est la hauteur du "+(cyl?"cylindre":"parallélépipède")+", la plus petite partie.")]});};
const typeTableau=()=>{const k=R.int(0,3),xs=pk([[-2,0,1,3],[-1,0,2,4],[-3,-1,0,2]]),a=nz2(-3,3),b=nz2(-4,4),c=nz2(-3,3);
const F=[(x)=>a*x,(x)=>a*x+b,(x)=>x*x+c,(x)=>x**3][k],ys=xs.map(F);
return choose("Ce tableau de valeurs est celui d'une fonction. De quel type est-elle ? "+tab(xs,ys),[["linéaire",k===0,"\\(f(0) \\ne 0\\) ou les images ne sont pas proportionnelles."],["affine (non linéaire)",k===1,k===0?"regarde \\(f(0)\\) : une fonction affine non linéaire a \\(f(0) \\ne 0\\).":"les accroissements ne sont pas proportionnels aux écarts de \\(x\\)."],["quadratique (\\(x^2 + c\\))",k===2,"les images ne sont pas symétriques (\\(f(-x) \\ne f(x)\\))."],["puissance 3 (\\(x^3\\))",k===3,"compare "+M("f("+xs[3]+")")+" à "+M(xs[3]+"^3 = "+xs[3]**3)+"."]],
["Images proportionnelles à \\(x\\) (\\(f(0) = 0\\)) : linéaire "+M("f(x) = "+a+"x")+".","Accroissement constant de "+M(a)+" par unité, "+M("f(0) = "+b)+" : affine "+M("f(x) = "+lin(a,b))+".","Les images ne sont pas proportionnelles et "+M("f(x) - f(0) = x^2")+" : quadratique "+M("f(x) = "+quad(0,c))+".",M("f(x) = x^3")+" : puissance 3."][k],{ctx:"type-tableau"});};





const PUI=()=>pk([["x^2",(a,x)=>a*x*x,"carré"],["x^3",(a,x)=>a*x**3,"cube"],["\\frac{a}{x}",(a,x)=>a/ x,"inverse"]]);
const pointPuiss=()=>{for(let t=0;t<30;t++){const[ex,F,nm]=PUI(),a=nm==="inverse"?pk([6,12,-12,24,-8]):pk([2,3,-2,-3]),x=pk([-3,-2,2,3,4]),v=F(a,x);if(!Number.isInteger(v)||(nm==="cube"&&Math.abs(x)>3))continue;
const fx=nm==="inverse"?"\\frac{"+a+"}{x}":cx(a)+ex,on=R.rand()<0.5,y=on?v:pk([-v,v+pk([-2,2]),nm==="carre"?a*2*x:2*v].filter((w)=>w!==v));
const opts=[["oui",on,"calcule f("+x+") : "+v+", pas "+y+"."],["non",!on,"f("+x+") = "+v+" : c'est bien l'ordonnée du point."]];
return choose("On trace la courbe de "+M("f(x) = "+fx)+" à l'aide d'un tableau de valeurs. Le point "+pt("P",x,y)+" est-il sur cette courbe ?",opts,
M("f("+x+") = "+(nm==="inverse"?"\\frac{"+a+"}{"+x+"}":fT(a)+" \\cdot "+pP(x)+"^"+(nm==="cube"?3:2))+" = "+v)+(on?" : c'est l'ordonnée de "+M("P")+", il est sur la courbe.":" ≠ "+M(y)+" : "+M("P")+" n'est pas sur la courbe."),
{ctx:"point-courbe-puiss",guide:[GS("Calcule l'image de l'abscisse : "+M("f("+x+")")+" = ?",v,M(v)+".")]});}
return null;};
const imagePuissFrac=()=>{for(let t=0;t<30;t++){const[ex,F,nm]=PUI(),a=nm==="inverse"?pk([3,2,-4,6]):pk([2,4,-2,8,-3]),x=pk([1/ 2,-1/ 2,3/ 2,1/ 3,-2/ 3]),v=F(a,x);if(Math.abs(v)<0.2||den(v)>27||(nm==="cube"&&Math.abs(x)>1))continue;
const fx=nm==="inverse"?"\\frac{"+a+"}{x}":cx(a)+ex;
return Qv("Pour tracer avec précision la courbe de "+M("f(x) = "+fx)+", on ajoute au tableau de valeurs "+M("x = "+fT(x))+". Calcule "+M("f\\left("+fT(x)+"\\right)")+" (fraction ou nombre décimal).",v,
M("f\\left("+fT(x)+"\\right) = "+(nm==="inverse"?a+" \\div "+pP(x)+" = "+a+" \\cdot "+pT(1/ x):fT(a)+" \\cdot "+pP(x)+"^"+(nm==="cube"?3:2)+" = "+fT(a)+" \\cdot "+pT(nm==="cube"?x**3:x*x))+" = "+fT(v))+".",
{ctx:"image-puiss-frac",guide:[GS(nm==="inverse"?"Diviser par "+M(fT(x))+", c'est multiplier par son inverse : "+M("\\frac{1}{x}")+" = ?":M(pP(x)+"^"+(nm==="cube"?3:2))+" = ?",nm==="inverse"?1/ x:nm==="cube"?x**3:x*x,M(fT(nm==="inverse"?1/ x:nm==="cube"?x**3:x*x))+"."),GS(M("f\\left("+fT(x)+"\\right)")+" = ?",v,M(fT(v))+".")],
traps:[TR(nm==="inverse"?a*x:a*x*(nm==="cube"?3:2),nm==="inverse"?"On divise par "+({0.5:"1/2","-0.5":"−1/2",1.5:"3/2"}[x]||(x>0?"1/3":"−2/3"))+" : on multiplie par son inverse.":"La puissance n'est pas un produit par "+(nm==="cube"?3:2)+"."),TR(-v,"Vérifie le signe."),TR(nm==="inverse"?x/ a:(a*x)**(nm==="cube"?3:2),nm==="inverse"?"C'est "+a+" ÷ x, pas x ÷ "+a+".":"La puissance porte sur x seulement.")]});}
return null;};
const antecedentPuiss=()=>{const a=pk([2,3,5,-2]),r=pk([2,3,4,5]),y=a*r*r;
return Qs("Soit "+M("f(x) = "+cx(a)+"x^2")+". On veut placer sur la courbe tous les points d'ordonnée "+M(y)+". Quels nombres "+M("x")+" ont pour image "+M(y)+" ? Écris-les séparés par « ; ».",[-r,r],
M(cx(a)+"x^2 = "+y)+", donc "+M("x^2 = "+y+" \\div "+pT(a)+" = "+r*r)+" : "+M("x = "+r)+" ou "+M("x = -"+r)+" (la parabole est symétrique par rapport à l'axe vertical).",
{ctx:"antecedent-puiss",guide:[GS("Divise par "+M(fT(a))+" : "+M("x^2")+" = ?",r*r,M(r*r)+"."),GS("Un nombre positif dont le carré vaut "+M(r*r)+" ?",r,M(r)+" ; et son opposé "+M(-r)+" convient aussi.")],
traps:[TS([r],"Tu n'as donné qu'un nombre : il y en a DEUX, un nombre et son opposé ont le même carré."),TS([y/ a/ 2,-y/ a/ 2],"x² n'est pas 2x : cherche un nombre dont le CARRÉ vaut "+r*r+".")]});};
const coefPuiss=()=>{for(let t=0;t<30;t++){const inv=R.rand()<0.5,a=inv?pk([6,12,-12,18,-24]):pk([2,3,-2,1/ 2]),x0=inv?pk([2,3,4,-3]):pk([2,-2,3]),y0=inv?a/ x0:a*x0*x0,x1=inv?pk([-6,8,-4,6].filter((x)=>x!==x0)):pk([4,-4,5,-1].filter((x)=>x!==x0&&x!==-x0)),v=inv?a/ x1:a*x1*x1;
if(!Number.isInteger(y0)||den(v)>4||Math.abs(v)<0.5)continue;
return Qv("La courbe d'une fonction "+(inv?M("f(x) = \\frac{a}{x}"):M("f(x) = ax^2"))+" passe par le point "+pt("P",x0,y0)+". Calcule "+M("f("+x1+")")+".",v,
"Plan : trouver "+M("a")+" avec le point, puis calculer l'image. "+(inv?M(y0+" = \\frac{a}{"+x0+"}")+", donc "+M("a = "+y0+" \\cdot "+pT(x0)+" = "+a)+" ; "+M("f("+x1+") = \\frac{"+a+"}{"+x1+"} = "+fT(v)):M(y0+" = a \\cdot "+pT(x0)+"^2 = "+x0*x0+"a")+", donc "+M("a = "+fT(a))+" ; "+M("f("+x1+") = "+fT(a)+" \\cdot "+pP(x1)+"^2 = "+fT(v)))+".",
{ctx:"coef-puiss",guide:[GS("Plan : remplace les coordonnées de "+M("P")+" pour trouver "+M("a")+". "+M("a")+" = ?",a,M("a = "+fT(a))+"."),GS(M("f("+x1+")")+" = ?",v,M(fT(v))+".")],
traps:[TR(inv?y0/ x0:y0/ x0,inv?"\\(\\frac{a}{x} = y\\) donne \\(a = y \\cdot x\\) (on multiplie).":M("x^2")+" : on divise par "+x0*x0+", pas par "+x0+"."),TR(a,"Ça, c'est "+M("a")+" ; on demande "+M("f("+x1+")")+"."),TR(inv?a*x1:a*x1,"Applique la bonne fonction : "+M(inv?"a \\div x":"a \\cdot x^2")+".")]});}
return null;};
const puissRapport=()=>{const[ex,k,nm,e]=pk([["ax^2",2,"carré",2],["ax^2",3,"carré",2],["ax^3",2,"cube",3],["ax^3",3,"cube",3]]),x0=pk([1,2]),y0=pk([3,5,6,7,-4])*(e===3?1:1),x1=x0*k,v=y0*k**e;
return Qv("Pour une fonction "+M("f(x) = "+ex)+" ("+M("a")+" inconnu), le tableau de valeurs commence par "+M("f("+x0+") = "+y0)+". Sans calculer "+M("a")+", trouve "+M("f("+x1+")")+".",v,
"Plan : "+M("x")+" est multiplié par "+M(k)+" ; avec "+M("x^"+e)+", l'image est multipliée par "+M(k+"^"+e+" = "+k**e)+". "+M("f("+x1+") = "+y0+" \\cdot "+k**e+" = "+v)+". (Contrôle : "+M("a = "+fT(y0/ x0**e))+".)",
{ctx:"puiss-rapport",guide:[GS("Plan : par combien "+M("x")+" est-il multiplié ?",k,M(x1+" \\div "+x0+" = "+k)+"."),GS("Par combien "+M("x^"+e)+" est-il alors multiplié ?",k**e,M(k+"^"+e+" = "+k**e)+"."),GS(M("f("+x1+")")+" = ?",v,M(v)+".")],
traps:[TR(y0*k,"La fonction n'est pas linéaire : "+M("x^"+e)+" est multiplié par "+M(k+"^"+e)+"."),TR(y0*k*e,"C'est une puissance : "+M(k+"^"+e+" = "+k**e)+", pas "+M(k+" \\cdot "+e)+"."),TR(y0+(x1-x0),"Une fonction "+nm+" n'augmente pas d'une quantité fixe.")]});};

const racineDec=()=>{const r=pk([1.2,1.5,0.8,2.5,0.7,1.1,3.5]),a=pk([1,2,-1]),b=pk([0,1,-2,3]),x=r6(r*r),v=r6(a*r+b);
return Qv("Pour tracer la courbe de "+M("f(x) = "+(a===1?"":a===-1?"-":a)+"\\sqrt{x}"+(b?sg(b):""))+", on calcule une image de plus. Calcule "+M("f("+dT(x)+")")+" sans calculatrice.",v,
M("\\sqrt{"+dT(x)+"} = "+dT(r))+" car "+M(dT(r)+"^2 = "+dT(x))+" ; "+M("f("+dT(x)+") = "+(a===1?"":a===-1?"-":a+" \\cdot ")+dT(r)+(b?sg(b):"")+" = "+dT(v))+".",
{ctx:"racine-dec",guide:[GS("Quel nombre décimal a pour carré "+M(dT(x))+" ? ("+M("\\sqrt{"+dT(x)+"}")+")",r,M(dT(r)+"^2 = "+dT(x))+"."),GS(M("f("+dT(x)+")")+" = ?",v,M(dT(v))+".")],
traps:[TR(r6(a*x/ 2+b),"La racine carrée n'est pas la moitié."),TR(r6(a*r*10+b),"Attention à la virgule : vérifie en élevant ta réponse au carré."),TR(r6(a*x+b),"N'oublie pas la racine carrée.")]});};
const pointParabole=()=>{for(let t=0;t<30;t++){const a=pk([2,-2,3,-1]),b=nz2(-5,5),c=nz(-6,6),x=pk([-3,-2,-1,2,3]),v=a*x*x+b*x+c;if(Math.abs(v)<2||Math.abs(v)>40)continue;
const ex=cx(a)+"x^2"+(b<0?" - "+(b===-1?"":-b):" + "+(b===1?"":b))+"x"+sg(c);
return Qv("On trace la parabole "+M("y = "+ex)+" avec un tableau de valeurs. Le point "+M("Q("+x+" \\,;\\, k)")+" est sur la parabole. Que vaut "+M("k")+" ?",v,
M("k = "+fT(a)+" \\cdot "+pP(x)+"^2"+(b<0?" - "+-b:" + "+b)+" \\cdot "+pT(x)+sg(c)+" = "+a*x*x+sg(b*x)+sg(c)+" = "+v)+".",
{ctx:"point-parabole",guide:[GS(M(fT(a)+" \\cdot "+pP(x)+"^2")+" = ?",a*x*x,M(a*x*x)+" (le carré d'abord)."),GS(M(b+" \\cdot "+pT(x))+" = ?",b*x,M(b*x)+"."),GS(M("k")+" = ?",v,M(v)+".")],
traps:[TR((a*x)**2+b*x+c,"Le carré porte sur x seulement : "+a+" · ("+x+")², pas ("+a*x+")²."),TR(-a*x*x+b*x+c,"("+x+")² est positif."),TR(a*x*x-b*x+c,"Attention au signe de "+b+" · ("+x+").")]});}
return null;};
const paraMinTableau=()=>{for(let t=0;t<30;t++){const h=R.int(1,3),k=-R.int(7,14),b=-2*h,c=h*h+k;if(c===0||Math.abs(c)===-k||Math.abs(c)>15)continue;
const xs=[0,1,2,3,4,5,6,7].slice(0,2*h+2),f=(x)=>x*x+b*x+c,ex=quad(b,c);
return Qv("Pour tracer la parabole de "+M("f(x) = "+ex)+", on calcule ses images pour "+M("x = "+xs.join(" ; "))+". Quelle est la plus petite des images obtenues ? (c'est l'ordonnée du sommet)",k,
"Images : "+xs.map((x)=>M("f("+x+") = "+f(x))).join(", ")+". Elles sont symétriques autour de "+M("x = "+h)+" : la plus petite est "+M("f("+h+") = "+k)+", le sommet est "+pt("S",h,k)+".",
{ctx:"para-min-tableau",guide:[GS(M("f(0)")+" = ?",c,M(c)+"."),GS(M("f("+h+")")+" = ?",k,M(h*h+sg(b*h)+sg(c)+" = "+k)+"."),GS("Plus petite image ?",k,"Les images diminuent jusqu'à "+M("x = "+h)+", puis augmentent : "+M(k)+".")],
traps:[TR(c,"f(0) n'est pas forcément la plus petite : la parabole descend encore."),TR(h,"Ça, c'est l'abscisse du sommet ; on demande l'image."),TR(f(xs[xs.length-1]),"Celle-ci est la plus grande du tableau.")]});}
return null;};

const penteSens=()=>{const a=nz2(-5,5)*pk([1,0.5]),b=nz2(-8,8),k=a>0?1:2;
const opts=[["elle monte (de gauche à droite)",a>0,"la pente "+dT(a)+" est négative."],["elle descend (de gauche à droite)",a<0,"la pente "+dT(a)+" est positive."],["elle est horizontale",false,"elle le serait avec une pente nulle."]];
return choose("La droite de "+M("f(x) = "+lin(a,b,true))+" monte-t-elle ou descend-elle ?",opts,"la pente vaut "+M(dT(a))+(a>0?" > 0 : quand x augmente de 1, f(x) augmente de "+dT(a)+".":" < 0 : quand x augmente de 1, f(x) diminue de "+dT(-a)+"."),
{ctx:"pente-sens",guide:[GS("Pente (coefficient de "+M("x")+") ?",a,M(dT(a))+".")]});};
const SIT1=[["Le prix d'une course en taxi (en fr.) est "+M("P(x) = 2{,}5x + 6")+", où "+M("x")+" est le nombre de km.",[["le prix de la prise en charge (à payer même pour 0 km)",true],["le prix d'un km",false,"le prix d'un km est la pente 2,5."],["le prix total de la course",false,"le prix total dépend de x."]],"6","6 = P(0) : le prix sans avoir roulé."],
["La hauteur d'une bougie (en cm) est "+M("h(t) = 20 - 1{,}5t")+", où "+M("t")+" est le temps en heures.",[["la hauteur de la bougie avant de l'allumer",true],["la hauteur perdue en une heure",false,"c'est la pente (−1,5 cm par heure)."],["la durée avant qu'elle soit consumée",false,"il faudrait résoudre h(t) = 0."]],"20","20 = h(0) : la hauteur au départ."],
["Dans une réserve d'eau, le volume (en L) est "+M("V(t) = 150 + 12t")+", où "+M("t")+" est le temps en minutes.",[["le volume qui arrive chaque minute",true],["le volume au départ",false,"le volume au départ est 150 L (l'ordonnée à l'origine)."],["le volume après 12 minutes",false,"après 12 minutes : V(12) = 294 L."]],"12","12 est la pente : chaque minute, le volume augmente de 12 L."],
["Le salaire mensuel d'un vendeur (en fr.) est "+M("S(x) = 0{,}05x + 3\\text{'}200")+", où "+M("x")+" est le montant de ses ventes en fr.",[["un fixe, payé même sans aucune vente",true],["la commission sur chaque franc vendu",false,"la commission est la pente 0,05 (5 %)."],["le salaire maximal",false,"le salaire augmente avec les ventes."]],"3'200","3'200 = S(0) : le salaire sans aucune vente."]];
const interpChoix=()=>{const[txt,opts0,nb,why]=pk(SIT1),opts=sh(opts0.map((o)=>[o[0],o[1],o[2]||""]));
return choose(txt+" Que représente le nombre "+M(nb.replace("'","\\text{'}"))+" ?",opts,why,{ctx:"interp-choix"});};
const vidange=()=>{for(let t=0;t<30;t++){const[obj,u,un,uns,il]=pk([["Une piscine gonflable se vide","L","minute","minutes","elle"],["Un réservoir de mazout se vide","L","jour","jours","il"],["La batterie d'un téléphone se décharge","%","heure","heures","elle"]]),d=u==="%"?pk([4,5,8]):pk([12,15,18,24,25]),T=pk([20,24,30,40]),V0=u==="%"?100:d*T;
if(u==="%"&&100%d)continue;const TT=V0/ d,x=pk([Math.round(TT/ 4),Math.round(TT/ 2)]);
return Qv(obj+" ; la quantité restante est donnée par "+M("Q(t) = "+V0+" - "+d+"t")+" (en "+u+", "+M("t")+" en "+uns+"). Interprète "+M(V0)+" et "+M(d)+", puis trouve au bout de combien de "+uns+" "+il+" sera vide"+(/batterie/.test(obj)?" (0 %)":"")+".",TT,
"Plan : interpréter les coefficients, puis résoudre "+M("Q(t) = 0")+". "+M(V0)+" = "+M("Q(0)")+" : la quantité au départ ; "+M(-d)+" = la pente : on perd "+d+" "+u+" par "+un+". "+M(V0+" - "+d+"t = 0")+", "+M("t = "+V0+" \\div "+d+" = "+TT)+" "+uns+".",
{ctx:"vidange",guide:[GS("Plan : quantité au départ ("+M("Q(0)")+") ?",V0,M(V0)+" "+u+"."),GS("Perte par "+un+" (la pente, sans le signe) ?",d,M(d)+" "+u+" par "+un+"."),GS("Durée pour tout perdre ("+M(V0+" \\div "+d)+") ?",TT,M(TT)+" "+uns+".")],
traps:[TR(V0-d*x,"Ça, c'est la quantité restante au bout de "+x+" "+uns+"."),TR(V0*d,"On divise la quantité par la perte par "+un+"."),TR(d,"C'est la perte par "+un+".")]});}
return null;};

const ordLue=()=>{const a=pk([2,-2,1,-1,3,1/ 2,-1/ 2]),b=nz2(-4,4),q=den(a);
return Qv("La droite représente une fonction affine "+M("\\(f(x) = ax + b\\)")+". Lis son ordonnée à l'origine "+M("b")+".",b,
"La droite coupe l'axe vertical au point "+pt("",0,b)+" : "+M("b = f(0) = "+b)+".",
{ctx:"ordonnee-lue",fig:PL([{f:(x)=>a*x+b}]),guide:[GS("À quelle hauteur la droite coupe-t-elle l'axe VERTICAL ?",b,M(b)+".")],
traps:[TR(-b/ a,"Ça, c'est l'abscisse du point où la droite coupe l'axe horizontal."),TR(a,"Ça, c'est la pente."),TR(-b,"Le point est "+(b<0?"sous":"au-dessus de")+" l'axe horizontal.")]});};
const exprChoix=()=>{const a=pk([2,-2,1,-1,3,-3]),b=nz2(-4,4);if(Math.abs(a)===Math.abs(b))return null;
const opts=sh([[M("f(x) = "+lin(a,b)),true,""],[M("f(x) = "+lin(b,a)),false,"pente et ordonnée à l'origine sont échangées."],[M("f(x) = "+lin(-a,b)),false,"la droite "+(a>0?"monte":"descend")+" : la pente est "+(a>0?"positive":"négative")+"."]]);
return choose("Quelle expression correspond à la droite tracée ?",opts,"la droite coupe l'axe vertical en "+M(b)+" et "+(a>0?"monte":"descend")+" de "+M(Math.abs(a))+" quand on avance de 1 : "+M("f(x) = "+lin(a,b))+".",
{ctx:"expr-choix",fig:PL([{f:(x)=>a*x+b}]),guide:[GS("Ordonnée à l'origine (lue sur l'axe vertical) ?",b,M(b)+".")]});};
const exprGraphePb=()=>{for(let t=0;t<30;t++){const[obj,ux,uy,aa,bb,X,ask]=pk([["Location de vélo","heures","fr.",[2,3],[5,6,8],[7,9,11],(x)=>"Combien coûte une location de "+M(x)+" heures ?"],["Abonnement de téléphone (prix du mois)","Go de données","fr.",[2,3],[6,8,10],[9,13,15],(x)=>"Combien paie-t-on un mois où l'on utilise "+M(x)+" Go ?"],["Taxi","km","fr.",[2,3],[4,5,6],[14,17,23],(x)=>"Combien coûte une course de "+M(x)+" km ?"]]),a=pk(aa),b=pk(bb),x=pk(X),v=a*x+b;
return Qv(obj+" : le graphique donne le prix (en "+uy+") en fonction du nombre de "+ux+" "+M("x")+" (droite). "+ask(x)+" (le graphique ne va pas si loin)",v,
"Plan : lire l'expression sur le graphique, puis calculer. Ordonnée à l'origine : "+M(b)+" ; pente : le prix augmente de "+M(a)+" par unité (de "+pt("",0,b)+" à "+pt("",1,a+b)+"). "+M("P(x) = "+a+"x + "+b)+" ; "+M("P("+x+") = "+a+" \\cdot "+x+" + "+b+" = "+v)+" "+uy,
{ctx:"expr-graphe-pb",fig:PL([{f:(z)=>a*z+b,from:0}],[],{xr:[-1,6],yr:[-2,Math.ceil((a*6+b)/ 2)*2+2],step:2,maxH:320,label:"prix en fonction de x"}),guide:[GS("Plan : lis l'ordonnée à l'origine (le prix pour 0) :",b,M(b)+" "+uy),GS("De combien le prix augmente-t-il quand "+M("x")+" augmente de 1 (la pente) ?",a,M(a)+" "+uy),GS("Prix pour "+x+" "+ux+" ?",v,M(a+" \\cdot "+x+" + "+b+" = "+v)+" "+uy)],
traps:[TR(a*x,"N'oublie pas le prix de départ ("+b+")."),TR(b*x+a,"La pente multiplie x ; l'ordonnée à l'origine s'ajoute."),TR((a+b)*x,"Seul le prix par unité est multiplié par x.")]});}
return null;};

const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};


const L11={};
const add=(id,lv,fns)=>{(L11[id]=L11[id]||{})[lv]=C11(()=>{for(let t=0;t<12;t++){const q=pk(fns)();if(q)return q;}return null;});};
globalThis.FCT11=(id,lv)=>L11[id]&&L11[id][lv]?L11[id][lv]():null;


const imageDroite=()=>{const a=pk([-2,-1,1,2,0.5,-0.5]),b=R.int(-3,3),f=(t)=>a*t+b;
const xs=[-4,-3,-2,-1,1,2,3,4].filter((x)=>Number.isInteger(f(x))&&Math.abs(f(x))<=5&&Math.abs(f(x))>=1&&f(x)!==x&&f(x)!==-x);if(!xs.length)return null;const x=pk(xs),v=f(x);
return Qv("La droite représente une fonction "+M("f")+". Quelle est l'image de "+M(x)+" par "+M("f")+" ?",v,
"On part de "+M("x = "+x)+" sur l'axe horizontal, on monte (ou descend) jusqu'à la droite, puis on lit la hauteur sur l'axe vertical : "+M("f("+x+") = "+v)+".",
{ctx:"image-droite",fig:PL([{f}]),guide:[GS("Repère "+M(x)+" sur l'axe HORIZONTAL et va jusqu'à la droite : à quelle hauteur est le point ?",v,M(v)+".")],
traps:[TR(x,"L'image se lit sur l'axe vertical."),TR(-v,"Le point est "+(v<0?"sous":"au-dessus de")+" l'axe horizontal.")]});};
const ordonneeDec=()=>{const a=pk([-1.5,2.5,-0.5,1.5,-2.5,0.5,1.2,-0.8]),b=nz2(-6,6),x=pk([1.2,2.4,-1.6,3.2,-2.4,0.8,1.4,-0.6]),y=r6(a*x+b);if(Number.isInteger(a*x)||Math.abs(y)<0.5)return null;
return Qv("Le point "+M("A("+dT(x)+" \\,;\\, ?)")+" est sur la droite de "+M("f(x) = "+lin(a,b,true))+". Quelle est son ordonnée ?",y,
"L'ordonnée est l'image de l'abscisse : "+M("f("+dT(x)+") = "+subL(a,b,x,true)+" = "+dT(r6(a*x))+sg(b,true)+" = "+dT(y))+".",
{ctx:"ordonnee-dec",guide:[GS("Remplace "+M("x")+" par "+M(dT(x))+" : "+M(dT(a)+" \\cdot "+pD(x))+" = ?",r6(a*x),M(dT(r6(a*x)))+"."),GS("Ajoute "+M(dT(b))+" : ordonnée ?",y,M(dT(y))+".")],
traps:[TR(r6((y-b)/ a),"On connaît l'abscisse : on calcule l'image, on ne résout pas d'équation."),TR(r6(-a*x+b),"Attention au signe du produit "+M(dT(a)+" \\cdot "+pD(x))+"."),TR(r6(a*x-b),"On ajoute "+M(dT(b))+" (signe compris).")]});};
const memeImage=()=>{const k=pk([2,3,4,5,6,-2,-3,-4]),c=pk([0,0,1,-2,3]),q2="x^2"+(c?sg(c):""),l=cx(k)+"x"+(c?sg(c):"");
return Qs("On donne "+M("f(x) = "+q2)+" et "+M("g(x) = "+l)+". Pour quels nombres "+M("x")+" les deux fonctions ont-elles la même image ? Écris-les séparés par « ; ».",[0,k],
M(q2+" = "+l)+(c?" donne "+M("x^2 = "+cx(k)+"x"):"")+", soit "+M("x^2 - "+(k<0?"("+k+")":k)+"x = 0")+", "+M("x(x "+(k<0?"+ "+-k:"- "+k)+") = 0")+" : "+M("x = 0")+" ou "+M("x = "+k)+".",
{ctx:"meme-image",guide:[GS("On écrit "+M("f(x) = g(x)")+" et on ramène tout d'un côté : "+M("x^2 - "+(k<0?"("+k+")":k)+"x = 0")+". Mets "+M("x")+" en évidence : "+M("x(x - \\ldots) = 0")+". Que vaut « … » ?",k,M(k)+"."),GS("Une solution est "+M("0")+". L'autre ?",k,M("x = "+k)+".")],
traps:[TS([k],"Tu as divisé par \\(x\\) : tu perds la solution \\(x = 0\\) (vérifie : \\(f(0) = g(0)\\))."),TS([0,-k],"Vérifie le signe : \\(x - k = 0\\) donne \\(x = k\\).")]});};
add("repere",1,[surCourbe,ordonneePoint,pointTableau,sommetLu]);
add("repere",2,[abscissePoint,intrus,coupeAxes,ordonneeDec]);
add("repere",3,[paramPoint,sommetTableau,interCalc,interLuPair]);
add("tabval",1,[imageFrac,imageQuad,imagePuiss,imageRacine,pointPuiss]);
add("tabval",2,[imageFrac2,antecedent,antecedentFrac,lineaireTableau,situationCoef,imagePuissFrac,antecedentPuiss,racineDec,pointParabole,paraMinTableau]);
add("tabval",3,[autreAntecedent,exprTableau,pourcent,imageQuadFrac,coefPuiss,puissRapport]);
add("affine",1,[coefExpr,typeFonction,tracePente,penteLue,penteSens,interpChoix,ordLue,exprChoix]);
add("affine",2,[f0Donne,deuxPoints(false),exprGraphe(false),interpreter,situationTableau]);
add("affine",3,[deuxPoints(true),exprGraphe(true),situation2pts,tarifsEgal,vidange,exprGraphePb]);
const antLu1=()=>{const q=antecedentsLus();if(q)q.guide=[q.guide[0],q.guide[2]];return q;};
add("fctlec",1,[imageLue,imageDroite,typeGraphe,interLue,antLu1]);
add("fctlec",2,[nbAntecedents,eqKLue,situationLecture,typeTableau]);
add("fctlec",3,[eqGraphVerif,tarifs3,volumesEgaux,memeImage]);
const T11={
repere:[
["Vérifier qu'un point est sur une courbe, calculer une coordonnée manquante",["sur-courbe","ordonnee-point","ordonnee-dec","abscisse-point","param-point"]],
["Placer les points d'un tableau de valeurs",["point-tableau","intrus-tableau","sommet-tableau"]],
["Lire les coordonnées d'un point d'une courbe",["sommet-lu","inter-lu"]],
["Calculer les points d'intersection (axes, deux droites)",["coupe-axes","inter-calc"]]],
tabval:[
["Calculer une image (coefficients fractionnaires)",["image-frac","image-frac2"]],
["Calculer une image : x², x³, a/x, √x",["image-quad","image-puiss","image-racine","image-quad-frac","point-courbe-puiss","image-puiss-frac","racine-dec","point-parabole","para-min-tableau"]],
["Trouver une pré-image (résoudre f(x) = y)",["antecedent","antecedent-frac","autre-antecedent","antecedent-puiss"]],
["Trouver l'expression d'une fonction (tableau, situation, pourcentages)",["lineaire-tableau","situation-coef","expr-tableau","pourcent","coef-puiss","puiss-rapport"]]],
affine:[
["Reconnaître le type, la pente et l'ordonnée à l'origine",["coef-expr","type-fonction","trace-pente","pente-sens"]],
["Lire la pente et l'ordonnée à l'origine sur un graphique, écrire f(x)",["pente-lue","expr-graphe","expr-graphe-frac","ordonnee-lue","expr-choix","expr-graphe-pb"]],
["Trouver f(x) à partir de deux points (deux images)",["f0-donne","deux-points","deux-points-frac"]],
["Interpréter la pente et l'ordonnée à l'origine dans une situation",["interpreter","situation-tableau","situation-2pts","tarifs-egal","interp-choix","vidange"]]],
fctlec:[
["Lire une image ou des pré-images sur un graphique",["image-lue","image-droite","antecedents-lus","nb-antecedents"]],
["Reconnaître le type d'une fonction (graphique, tableau)",["type-graphe","type-tableau"]],
["Résoudre graphiquement une équation",["inter-lue","eq-k-lue","eq-graph-verif","meme-image"]],
["Résoudre un problème modélisé par une fonction",["situation-lecture","tarifs","volumes-egaux"]]]};
const C11L={
repere:["Points d'une courbe : vérifier, calculer, lire","Abscisse d'un point, point faux, intersection avec un axe","Paramètre, sommet, intersection de deux droites"],
tabval:["Calculer une image ou une pré-image","Images à fractions, racines, fonction linéaire d'un tableau","Pré-images d'une quadratique, expression d'un tableau, pourcentages"],
affine:["Type, pente, ordonnée à l'origine","Expression par deux points ou un graphique, interprétation","Expression à coefficients fractionnaires, problèmes"],
fctlec:["Images, pré-images, types sur un graphique","Nombre de pré-images, résolution graphique, situation","Résolution graphique vérifiée par le calcul, tarifs, volumes"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}

})();

indicesForme("affine",{
"pente-lue":"Choisis deux points de la droite sur des nœuds du quadrillage : de combien monte-t-elle (ou descend-elle) quand on avance de 1 vers la droite ?",
"pente-sens":"Regarde le signe du coefficient de x : positif, la droite monte ; négatif, elle descend.",
"ordonnee-lue":"L'ordonnée à l'origine se lit là où la droite coupe l'axe vertical.",
"interp-choix":"Le terme constant est la valeur quand la variable vaut 0 : que vaut la grandeur au tout début ?",
"expr-choix":"Lis où la droite coupe l'axe vertical, puis regarde si elle monte ou descend : élimine les propositions qui ne collent pas.",
"trace-pente":"La pente dit de combien on monte quand on avance de 1 vers la droite ; ici on avance de plusieurs unités.",
"f0-donne":"f(0) donne directement l'ordonnée à l'origine ; la pente se trouve avec l'autre point.",
"expr-graphe":"Lis d'abord où la droite coupe l'axe vertical, puis de combien elle monte quand on avance de 1.",
"situation-tableau":"Regarde de combien la grandeur augmente quand la variable augmente de 1 : c'est la pente ; le terme constant est la valeur pour 0.",
"deux-points":"Pente = différence des images divisée par différence des x ; trouve ensuite b avec un des deux points.",
"interpreter":"Le coefficient de la variable est ce qui s'ajoute (ou s'enlève) à chaque unité de plus ; le terme constant est la valeur au départ.",
"expr-graphe-frac":"Utilise les deux points marqués sur le quadrillage : la pente est le déplacement vertical divisé par le déplacement horizontal.",
"deux-points-frac":"Pente = différence des images divisée par différence des x (une fraction est possible) ; puis trouve b avec un des points.",
"situation-2pts":"Calcule de combien la grandeur change par unité entre les deux données ; la valeur cherchée correspond à une variable nulle.",
"tarifs-egal":"Écris le prix de chaque formule en fonction de la quantité, puis cherche quand les deux prix sont égaux.",
"vidange":"Le terme constant est la quantité au départ, le coefficient de t ce qui part à chaque unité de temps ; « vide » signifie Q(t) = 0.",
"expr-graphe-pb":"Lis sur le graphique le prix fixe (pour 0) et le prix d'une unité de plus ; écris l'expression, puis calcule.",
},{seul:11});
indicesForme("repere",{
"point-tableau":"Remplace x par la valeur de la colonne pour trouver y.",
"ordonnee-point":"Le point est sur la courbe : son ordonnée est l'image de son abscisse.",
"sur-courbe":"Calcule l'image de l'abscisse du point et compare-la à son ordonnée.",
"sommet-lu":"Repère le point le plus bas de la courbe, puis lis son abscisse et son ordonnée sur les axes.",
"intrus-tableau":"Pour chaque point, calcule l'image de son abscisse et compare avec l'ordonnée donnée.",
"abscisse-point":"On connaît l'ordonnée : cherche le x dont l'image vaut cette ordonnée (résous l'équation).",
"ordonnee-dec":"Le point est sur la droite : son ordonnée est l'image de son abscisse.",
"coupe-axes":"Sur l'axe horizontal, l'ordonnée vaut 0 : cherche le x dont l'image est 0.",
"inter-lu":"Lis le point où les deux droites se croisent, puis vérifie que ses coordonnées conviennent aux deux expressions.",
"sommet-tableau":"Complète le tableau : le point le plus bas est celui qui a la plus petite image (les images sont symétriques autour de lui).",
"inter-calc":"Au point commun, les deux images sont égales : écris f(x) = g(x) et résous.",
"param-point":"Remplace x et f(x) par les coordonnées du point : il reste une équation en m.",
},{seul:11});
indicesForme("tabval",{
"image-racine":"Remplace x dans l'expression, ou, si l'image est donnée, écris f(x) égal à cette image et isole d'abord la racine.",
"image-quad":"Remplace x par sa valeur entre parenthèses : le carré d'abord, puis les produits.",
"image-puiss":"La puissance passe avant la multiplication par le coefficient.",
"point-courbe-puiss":"Calcule l'image de l'abscisse du point et compare-la à son ordonnée.",
"image-frac":"Remplace x : une fraction d'un nombre, c'est diviser par le dénominateur et multiplier par le numérateur.",
"racine-dec":"Cherche le décimal dont le carré donne le nombre sous la racine.",
"image-puiss-frac":"Élève la fraction au cube (numérateur et dénominateur), puis multiplie par le coefficient.",
"image-frac2":"Remplace x, puis additionne les deux fractions avec un dénominateur commun.",
"antecedent-puiss":"Écris f(x) = l'image donnée, isole x² ; un carré positif a deux racines, une positive et une négative.",
"point-parabole":"Le point est sur la parabole : k est l'image de son abscisse.",
"para-min-tableau":"Calcule les images de chaque x du tableau, puis compare-les.",
"antecedent-frac":"Écris f(x) = l'image donnée et résous : isole le terme en x, puis multiplie par l'inverse de la fraction.",
"puiss-rapport":"Par combien x est-il multiplié ? Avec un cube, l'image est multipliée par le cube de ce nombre.",
"coef-puiss":"Le point P est sur la courbe : remplace ses coordonnées pour trouver a.",
"image-quad-frac":"Remplace x par la fraction entre parenthèses : le carré porte sur le numérateur, le dénominateur et le signe.",
"autre-antecedent":"Les images d'une parabole sont symétriques autour de l'abscisse du sommet : cherche ce sommet.",
},{seul:11});
indicesForme("fctlec",{
"image-droite":"L'image se lit en partant de l'axe horizontal : monte (ou descends) jusqu'à la droite, puis lis la hauteur.",
"inter-lue":"Les solutions de f(x) = g(x) sont les abscisses des points où les deux droites se coupent.",
"image-lue":"L'image se lit en partant de l'axe horizontal : va jusqu'à la courbe, puis lis la hauteur.",
"eq-k-lue":"Trace la droite horizontale à la hauteur demandée : les solutions sont les abscisses des points où elle coupe la courbe.",
"nb-antecedents":"Trace la droite horizontale à la hauteur demandée et compte ses points de rencontre avec la courbe.",
"situation-lecture":"Repère sur l'axe horizontal la distance demandée, puis lis la hauteur sur la courbe.",
"antecedents-lus":"Les pré-images se lisent en partant de l'axe vertical : va horizontalement jusqu'à la courbe, puis lis les abscisses.",
"meme-image":"Écris \\(f(x) = g(x)\\), ramène tout d'un côté et factorise.",
"volumes-egaux":"Écris le volume du cylindre et celui du cône avec x (la hauteur du cône est le reste de la hauteur totale), puis égale-les.",
"eq-graph-verif":"Résous l'équation : rassemble les x d'un côté (multiplie d'abord pour enlever la fraction).",
"tarifs":"Écris le prix de chaque formule en fonction de la quantité, puis cherche quand ils sont égaux.",
},{seul:11});

