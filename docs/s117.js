








(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const sg=(v)=>(v<0?" - "+-v:" + "+v);

const pT=(cs,v="x")=>{const n=cs.length-1;let s="";cs.forEach((c,i)=>{if(!c)return;const e=n-i,a=Math.abs(c),m=e===0?String(a):(a===1?"":a)+v+(e>1?"^{"+e+"}":"");s+=s?(c<0?" - ":" + ")+m:(c<0?"-":"")+m;});return s||"0";};
const pE=(cs,v="x")=>{const n=cs.length-1,t=[];cs.forEach((c,i)=>{if(!c)return;const e=n-i;t.push("("+c+")"+(e?"*"+v+(e>1?"^"+e:""):""));});return t.join("+")||"0";};
const mul=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>(r[i+j]+=a*b)));return r;};
const addP=(p,q)=>{const n=Math.max(p.length,q.length),P=Array(n-p.length).fill(0).concat(p),Q=Array(n-q.length).fill(0).concat(q);return P.map((a,i)=>a+Q[i]);};
const trim=(p)=>{while(p.length>1&&p[0]===0)p=p.slice(1);return p;};
const bT=(a,b,v="x")=>"("+pT([a,b],v)+")";
const QX=(q,expr,sol,o={})=>({q,spec:Object.assign({kind:"expr",expr,form:o.form||"reduced"},o.minFactors?{minFactors:o.minFactors}:{}),sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:o.canon});
const Qv=(q,value,sol,o={})=>({q,spec:{kind:"value",value},sol,guide:o.guide,traps:(o.traps||[]).filter((t)=>Math.abs(t.v-value)>1e-9),ctx:o.ctx,co:[12]});
const GX=(ask,expr,sol,form)=>({ask,spec:{kind:"expr",expr,form:form||"reduced"},sol});
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};
const L12={},T12={},C12L={};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q){q.co=[12];return q;}}return GEN[id](lv);};};


const crochets3=()=>{for(let t=0;t<30;t++){const a=ri(2,6),b=ri(2,5),c=ri(2,9),d=ri(2,5),e=ri(2,4),f=ri(2,6),kx=a-(b+d-1-e),k0=-(e*f-c);if(!kx||!k0)continue;
return QX("Réduis : "+M(a+"x - \\left["+b+"x - ("+c+" - "+d+"x) - \\left(x - "+e+"("+f+" - x)\\right)\\right]"),pE([kx,k0]),
"De l'intérieur vers l'extérieur : "+M("x - "+e+"("+f+" - x) = "+pT([1+e,-e*f]))+" ; crochet "+M(b+"x - "+c+" + "+d+"x - ("+pT([1+e,-e*f])+") = "+pT([b+d-1-e,e*f-c]))+" ; "+M(a+"x - ("+pT([b+d-1-e,e*f-c])+") = "+pT([kx,k0]))+".",
{ctx:"crochets3",canon:pT([kx,k0]),guide:[GX("Parenthèse intérieure "+M("x - "+e+"("+f+" - x)"),pE([1+e,-e*f]),M(pT([1+e,-e*f]))+"."),GX("Crochet réduit",pE([b+d-1-e,e*f-c]),M(pT([b+d-1-e,e*f-c]))+"."),GX("Résultat",pE([kx,k0]),M(pT([kx,k0]))+".")],
traps:[{e:pE([a-(b-d-1-e),-(e*f+c)]),m:"Un « − » devant une parenthèse change TOUS les signes à l'intérieur."}]});}return null;};
const monomeQuot2=()=>{for(let t=0;t<40;t++){const p=ri(2,6),m=ri(1,3),n=ri(1,2),q=pk([-3,-2,2,3]),r=ri(1,2),s=1,dd=pk([2,3,4,6]),u=ri(1,3),w=ri(1,2);
const C=(p*q*q)/ dd,A=m+2*r-u,B=n+2*s-w;if(!Number.isInteger(C)||A<1||B<1||Math.abs(C)===1)continue;
const mono=(c,x,y)=>(c===1?"":c===-1?"-":c)+"a"+(x>1?"^{"+x+"}":"")+(y?"b"+(y>1?"^{"+y+"}":""):""),monoE=(c,x,y)=>c+"*a^"+x+(y?"*b^"+y:"");
return QX("Simplifie ("+M("a")+" et "+M("b")+" non nuls) : "+M("\\frac{"+mono(p,m,n)+" \\cdot ("+mono(q,r,s)+")^2}{"+mono(dd,u,w)+"}"),monoE(C,A,B),
M("("+mono(q,r,s)+")^2 = "+mono(q*q,2*r,2*s))+" ; numérateur "+M(mono(p*q*q,m+2*r,n+2*s))+" ; on divise : "+M(mono(C,A,B))+".",
{ctx:"monome-quot2",canon:mono(C,A,B),guide:[GX("Carré "+M("("+mono(q,r,s)+")^2"),monoE(q*q,2*r,2*s),M(mono(q*q,2*r,2*s))+"."),GX("Résultat",monoE(C,A,B),M(mono(C,A,B))+".")],
traps:[{e:monoE((p*q*2)/ dd,A,B),m:"Le carré porte aussi sur le coefficient : "+M(q+"^2 = "+q*q)+"."}]});}return null;};
const epreuveDev=()=>{for(let t=0;t<30;t++){const a=ri(2,4),b=R.nz(-3,3),c=ri(1,4),d=ri(2,4),k=pk([2,3,-2]),e=R.nz(-4,4);
const P1=mul([a,b],[-d,c]),P2=mul([k],mul([1,e],[1,e])),S=trim(addP(P1,P2));if(S.some((x)=>Math.abs(x)>60)||S.length<2)continue;
return QX("Développe et réduis : "+M(bT(a,b)+"("+c+" - "+d+"x) "+(k<0?"- "+-k:"+ "+k)+"("+pT([1,e])+")^2"),pE(S),
M(bT(a,b)+"("+c+" - "+d+"x) = "+pT(P1))+" ; "+M((k<0?"-"+-k:k)+"("+pT([1,e])+")^2 = "+k+"("+pT([1,2*e,e*e])+") = "+pT(P2))+" ; somme : "+M(pT(S))+".",
{ctx:"epreuve-dev",canon:pT(S),guide:[GX("Premier produit",pE(P1),M(pT(P1))+"."),GX("Deuxième terme",pE(P2),M(pT(P2))+"."),GX("Somme réduite",pE(S),M(pT(S))+".")],
traps:[{e:pE(trim(addP(P1,[k,0,k*e*e]))),m:"Le carré d'une somme a un double produit : "+M("(x"+sg(e)+")^2 = x^2"+sg(2*e)+"x + "+e*e)+"."}]});}return null;};
const produitIdentites=()=>{const a=ri(1,4),v=pk(["x","a","y"]),A4=a**4;
return QX("Développe et réduis : "+M("("+v+" - "+a+")("+v+" + "+a+")("+v+"^2 + "+a*a+")"),"("+v+")^4-"+A4,
M("("+v+" - "+a+")("+v+" + "+a+") = "+v+"^2 - "+a*a)+", puis "+M("("+v+"^2 - "+a*a+")("+v+"^2 + "+a*a+") = "+v+"^4 - "+A4)+".",
{ctx:"produit-identites",canon:v+"^4 - "+A4,guide:[GX("Produit des deux premiers facteurs",v+"^2-"+a*a,M(v+"^2 - "+a*a)+"."),GX("Résultat",v+"^4-"+A4,M(v+"^4 - "+A4)+".")],traps:[{e:v+"^4+"+A4,m:"C'est encore une identité \\((a - b)(a + b) = a^2 - b^2\\) : le signe est « − »."}]});};
const idremLettres=()=>{const p=ri(2,5),q=ri(1,4),[u,w]=pk([["a","b"],["x","y"],["m","n"]]),k=4*p*q;
return QX("Développe et réduis : "+M("("+p+u+" + "+(q===1?"":q)+w+")^2 - ("+p+u+" - "+(q===1?"":q)+w+")^2"),k+"*"+u+"*"+w,
M(p*p+u+"^2 + "+2*p*q+u+w+" + "+(q*q===1?"":q*q)+w+"^2 - ("+p*p+u+"^2 - "+2*p*q+u+w+" + "+(q*q===1?"":q*q)+w+"^2) = "+k+u+w)+".",
{ctx:"idrem-lettres",canon:k+u+w,guide:[GX("Développe "+M("("+p+u+" + "+(q===1?"":q)+w+")^2"),p*p+"*"+u+"^2+"+2*p*q+"*"+u+"*"+w+"+"+q*q+"*"+w+"^2",M(p*p+u+"^2 + "+2*p*q+u+w+" + "+(q*q===1?"":q*q)+w+"^2")+"."),GX("Résultat",k+"*"+u+"*"+w,M(k+u+w)+".")],
traps:[{e:"0",m:"Les doubles produits ne s'annulent pas : ils sont de signes contraires, on les SOUSTRAIT."}]});};
const identiteTriple=()=>{const p=ri(2,4),q=ri(1,3),v=pk(["a","x"]),A=p**4,B=q**4;
return QX("Développe et réduis : "+M("("+p+v+" + "+q+")("+p*p+v+"^2 + "+q*q+")("+p+v+" - "+q+")"),A+"*"+v+"^4-"+B,
"On regroupe les facteurs conjugués : "+M("("+p+v+" + "+q+")("+p+v+" - "+q+") = "+p*p+v+"^2 - "+q*q)+", puis "+M("("+p*p+v+"^2 - "+q*q+")("+p*p+v+"^2 + "+q*q+") = "+A+v+"^4 - "+B)+".",
{ctx:"identite-triple",canon:A+v+"^4 - "+B,guide:[GX("Produit des facteurs conjugués",p*p+"*"+v+"^2-"+q*q,M(p*p+v+"^2 - "+q*q)+"."),GX("Résultat",A+"*"+v+"^4-"+B,M(A+v+"^4 - "+B)+".")],traps:[{e:A+"*"+v+"^4+"+B,m:"Différence de deux carrés : le signe est « − »."}]});};
const parentheseMax=()=>{for(let t=0;t<40;t++){const a=ri(1,3),b=R.nz(-4,4),r1=R.nz(-6,6),r2=R.nz(-6,6);if(r1===r2||r1===-r2)continue;
const s=-(r1+r2),pr=r1*r2,p=s-a,qq=pr-b;if(!p||!qq)continue;const tri=[1,p,qq];
const E="("+a+"*x+("+b+"))*(x-("+r1+"))*(x-("+r2+"))";
return QX("Factorise au maximum : "+M(bT(a,b)+"^2 + "+bT(a,b)+"("+pT(tri)+")"),E,
"Facteur commun "+M(bT(a,b))+" : "+M(bT(a,b)+"\\left["+bT(a,b)+" + "+pT(tri)+"\\right] = "+bT(a,b)+"("+pT([1,s,pr])+")")+" ; somme "+M(s)+", produit "+M(pr)+" : "+M(bT(a,b)+bT(1,-r1)+bT(1,-r2))+".",
{ctx:"parenthese-max",form:"product",minFactors:3,canon:bT(a,b)+bT(1,-r1)+bT(1,-r2),guide:[GX("Après la mise en évidence de "+M(bT(a,b))+", deuxième facteur réduit",pE([1,s,pr]),M(pT([1,s,pr]))+"."),GX("Factorisation complète",E,M(bT(a,b)+bT(1,-r1)+bT(1,-r2))+".","product")],
traps:[{e:"("+a+"*x+("+b+"))*("+pE([1,s,pr])+")",m:"Le trinôme se factorise encore (somme et produit)."}]});}return null;};
const evidenceCarre=()=>{for(let t=0;t<30;t++){const k=ri(2,4),a=ri(1,3),b=R.nz(-3,3),P=mul([k,0],mul([a,b],[a,b]));if(a>1&&b%a===0||a>1&&a%Math.abs(b)===0&&Math.abs(b)>1)continue;
return QX("Factorise au maximum : "+M(pT(P)),k+"*x*("+a+"*x+("+b+"))^2","Mise en évidence de "+M(k+"x")+" : "+M(k+"x("+pT([a*a,2*a*b,b*b])+")")+", puis carré parfait : "+M(k+"x"+bT(a,b)+"^2")+".",
{ctx:"evidence-carre",form:"product",minFactors:2,canon:k+"x"+bT(a,b)+"^2",guide:[GX("Facteur commun",k+"*x",M(k+"x")+".","product"),GX("Factorisation complète",k+"*x*("+a+"*x+("+b+"))^2",M(k+"x"+bT(a,b)+"^2")+".","product")],
traps:[{e:k+"*x*("+pE([a*a,2*a*b,b*b])+")",m:"La parenthèse est un carré parfait : elle se factorise encore."}]});}return null;};
const diffCarresBinomes=()=>{for(let t=0;t<30;t++){const a=ri(1,3),b=R.nz(-6,6),c=ri(1,4),d=R.nz(-5,5);if(a===c||b===d)continue;
const f1=[a-c,b-d],f2=[a+c,b+d];const g2=(x,y)=>(y?g2(y,x%y):Math.abs(x));if(!f1[0]||!f2[1]||g2(Math.abs(f1[0]),Math.abs(f1[1]))!==1||g2(Math.abs(f2[0]),Math.abs(f2[1]))!==1)continue;const E="("+pE(f1)+")*("+pE(f2)+")";
return QX("Factorise : "+M(bT(a,b)+"^2 - "+bT(c,d)+"^2")+". Réduis chaque facteur.",E,
M("A^2 - B^2 = (A - B)(A + B)")+" : "+M("\\left["+bT(a,b)+" - "+bT(c,d)+"\\right]\\left["+bT(a,b)+" + "+bT(c,d)+"\\right] = ("+pT(f1)+")("+pT(f2)+")")+".",
{ctx:"diff-carres-binomes",form:"product",canon:"("+pT(f1)+")("+pT(f2)+")",guide:[GX("Premier facteur "+M("A - B")+" réduit",pE(f1),M(pT(f1))+"."),GX("Factorisation",E,M("("+pT(f1)+")("+pT(f2)+")")+".","product")],
traps:[{e:"("+pE([a-c,b+d])+")*("+pE(f2)+")",m:"Dans "+M("A - B")+", le « − » porte sur toute la parenthèse "+M(bT(c,d))+"."}]});}return null;};


const gg=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const Fr=(n,d)=>{if(d<0){n=-n;d=-d;}const g=gg(n,d)||1;return[n/ g,d/ g];};
const frT=(f,lead)=>{const a=Math.abs(f[0]),t=f[1]===1?(a===1?"":String(a)):"\\frac{"+a+"}{"+f[1]+"}";return(f[0]<0?(lead?"-":" - "):lead?"":" + ")+t;};
const frE=(f)=>"("+f[0]+"/"+f[1]+")";
const lettresFrac=()=>{for(let t=0;t<40;t++){const ds=pk([[2,3,6],[3,4,12],[2,5,10],[4,6,12],[3,6,2]]),c=[R.nz(-5,5),R.nz(-5,5),R.nz(-5,5),R.nz(-5,5)],d=[ds[0],ds[1],ds[2],ds[0]];
const t1=Fr(c[0],d[0]),t2=Fr(c[1],d[1]),t3=Fr(c[2],d[2]),t4=Fr(c[3],d[3]);if([t1,t2,t3,t4].some((x)=>x[1]===1))continue;
const A=Fr(t1[0]*t3[1]+t3[0]*t1[1],t1[1]*t3[1]),B=Fr(t2[0]*t4[1]+t4[0]*t2[1],t2[1]*t4[1]);if(!A[0]||!B[0]||A[1]===1&&B[1]===1)continue;
const E=frE(A)+"*a^2*b+"+frE(B)+"*a*b^2",T=frT(A,true)+"a^{2}b"+frT(B)+"ab^{2}";
return QX("Réduis : "+M(frT(t1,true)+"a^2b"+frT(t2)+"ab^2"+frT(t3)+"a^2b"+frT(t4)+"ab^2"),E,"On regroupe les termes semblables : "+M("\\left("+frT(t1,true)+frT(t3)+"\\right)a^2b + \\left("+frT(t2,true)+frT(t4)+"\\right)ab^2 = "+T)+" ("+M("a^2b")+" et "+M("ab^2")+" ne sont pas semblables).",
{ctx:"lettres-frac",canon:T,guide:[GS("Coefficient de "+M("a^2b")+" ?",A[0]/ A[1],M(frT(t1,true)+frT(t3)+" = "+frT(A,true).replace(/^-?$/,(m)=>m+"1"))+"."),GS("Coefficient de "+M("ab^2")+" ?",B[0]/ B[1],M(frT(t2,true)+frT(t4)+" = "+frT(B,true).replace(/^-?$/,(m)=>m+"1"))+"."),GX("Résultat réduit",E,M(T)+".")],
traps:[{e:"("+(A[0]*B[1]+B[0]*A[1])+"/"+A[1]*B[1]+")*a^2*b",m:M("a^2b")+" et "+M("ab^2")+" ne sont pas semblables : on ne les additionne pas."}]});}return null;};
const reduireValeur=()=>{for(let t=0;t<40;t++){const p=R.nz(-4,4),q=R.nz(-4,4),r=R.nz(-4,4),u=R.nz(-4,4),w=R.nz(-4,4),a=R.nz(-3,3),b=R.nz(-3,3);
const k2=p+r,k1=q+u;if(!k2||!k1||w===0)continue;const v=k2*a*a*b+k1*a*b*b+w*a*b;if(Math.abs(v)>200||a===b)continue;
const mono=(c,m,first)=>(c<0?(first?"-":" - "):first?"":" + ")+(Math.abs(c)===1?"":Math.abs(c))+m;
const ex=mono(p,"a^2b",true)+mono(q,"ab^2")+mono(w,"ab")+mono(r,"ba^2")+mono(u,"b^2a"),red=mono(k2,"a^2b",true)+mono(k1,"ab^2")+mono(w,"ab");
return Qv("Réduis "+M("E = "+ex)+", puis calcule "+M("E")+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",v,
M("ba^2 = a^2b")+" et "+M("b^2a = ab^2")+" : "+M("E = "+red)+". Pour "+M("a = "+a+", b = "+b)+" : "+M(k2+" \\cdot "+a*a+" \\cdot "+(b<0?"("+b+")":b)+" + "+(k1<0?"("+k1+")":k1)+" \\cdot "+(a<0?"("+a+")":a)+" \\cdot "+b*b+" + "+(w<0?"("+w+")":w)+" \\cdot "+(a<0?"("+a+")":a)+" \\cdot "+(b<0?"("+b+")":b)+" = "+v)+".",
{ctx:"reduire-valeur",guide:[GX("Forme réduite de "+M("E"),k2+"*a^2*b+("+k1+")*a*b^2+("+w+")*a*b",M(red)+"."),GS("Valeur pour "+M("a = "+a+", b = "+b)+" ?",v,M(v)+".")],
traps:[{v:-k2*a*a*b+k1*a*b*b+w*a*b,m:"Le carré d'un nombre négatif est positif : "+M("("+-Math.abs(a)+")^2 = "+a*a)+"."}].filter((x)=>x.v!==v)});}return null;};
const opposeFrac=()=>{for(let t=0;t<40;t++){const[d1,d2]=pk([[2,3],[3,4],[2,5],[4,6],[3,6]]),a1=R.nz(-5,5),b1=R.nz(-5,5),a2=R.nz(-5,5),b2=R.nz(-5,5);
const x1=Fr(a1,d1),c1=Fr(b1,d2),x2=Fr(a2,d2),c2=Fr(b2,d1);if([x1,c1,x2,c2].some((f)=>f[1]===1))continue;
const X=Fr(-x1[0]*x2[1]-x2[0]*x1[1],x1[1]*x2[1]),C=Fr(-c1[0]*c2[1]-c2[0]*c1[1],c1[1]*c2[1]);if(!X[0]||!C[0])continue;
const E=frE(X)+"*x+"+frE(C),T=frT(X,true)+"x"+(C[0]<0?" - ":" + ")+(C[1]===1?Math.abs(C[0]):"\\frac{"+Math.abs(C[0])+"}{"+C[1]+"}");
const par=(u,v)=>"\\left("+frT(u,true)+"x"+(v[0]<0?" - ":" + ")+"\\frac{"+Math.abs(v[0])+"}{"+v[1]+"}\\right)";
return QX("Réduis : "+M("-"+par(x1,c1)+" - "+par(x2,c2)),E,"Un « − » devant une parenthèse change tous les signes : on regroupe les "+M("x")+" (dénominateur commun "+M(x1[1]*x2[1]/ gg(x1[1],x2[1]))+") et les constantes : "+M(T)+".",
{ctx:"oppose-frac",canon:T,guide:[GS("Coefficient de "+M("x")+" ?",X[0]/ X[1],M(frT(Fr(-x1[0],x1[1]),true)+frT(Fr(-x2[0],x2[1]))+" = "+frT(X,true).replace(/^-?$/,(m)=>m+"1"))+"."),GS("Terme constant ?",C[0]/ C[1],M(frT(Fr(-c1[0],c1[1]),true)+frT(Fr(-c2[0],c2[1]))+" = "+(C[1]===1?C[0]:(C[0]<0?"-":"")+"\\frac{"+Math.abs(C[0])+"}{"+C[1]+"}"))+"."),GX("Résultat réduit",E,M(T)+".")],
traps:[{e:frE(X)+"*x+"+frE(Fr(c1[0]*c2[1]-c2[0]*c1[1],c1[1]*c2[1])),m:"Le « − » devant la première parenthèse change AUSSI le signe de la constante."}]});}return null;};
const crochetsAB=()=>{for(let t=0;t<40;t++){const p=ri(2,6),q=ri(2,5),r=ri(2,4),s2=ri(2,5),u=ri(2,4);

const inA=-1-s2-u,inB=q+r+1;const A=p-inA,B=-inB;if(!A||!B)continue;
const E=A+"*a+("+B+")*b",T=pT([A,0]).replace("x","a")+(B<0?" - "+(B===-1?"":-B):" + "+B)+"b";
return QX("Réduis : "+M(p+"a - \\left["+q+"b - (a - "+r+"b) - \\left["+s2+"a - (b - "+u+"a)\\right]\\right]"),E,
"De l'intérieur vers l'extérieur : "+M(s2+"a - (b - "+u+"a) = "+(s2+u)+"a - b")+" ; grand crochet "+M(q+"b - a + "+r+"b - "+(s2+u)+"a + b = "+inA+"a + "+inB+"b")+" ; enfin "+M(p+"a - ("+inA+"a + "+inB+"b) = "+T)+".",
{ctx:"crochets-ab",canon:T,guide:[GX("Crochet intérieur "+M(s2+"a - (b - "+u+"a)"),(s2+u)+"*a-b",M((s2+u)+"a - b")+"."),GX("Grand crochet réduit",inA+"*a+"+inB+"*b",M(inA+"a + "+inB+"b")+"."),GX("Résultat",E,M(T)+".")],
traps:[{e:(p+inA)+"*a+("+inB+")*b",m:"Le « − » devant le grand crochet change TOUS ses signes."}]});}return null;};
const erreurEtape=()=>{for(let t=0;t<40;t++){const a=ri(2,6),b=ri(2,7),c=ri(2,5),d=ri(1,6),k=ri(1,3);

if(a===c||d===b)continue;const wrong=k,s1=wrong===1?a+"x - ["+b+" - "+c+"x - "+d+"]":a+"x - ["+b+" - "+c+"x + "+d+"]";
const s2=wrong===1?a+"x - "+b+" + "+c+"x + "+d:wrong===2?a+"x - "+b+" - "+c+"x - "+d:a+"x - "+b+" + "+c+"x - "+d;
const s3=wrong===1?pT([a+c,d-b]):pT([a-c,-b-d]);
const lines=["\\text{Étape 1 : } "+s1.replace(/\[/g,"\\left[").replace(/\]/g,"\\right]"),"\\text{Étape 2 : } "+s2,"\\text{Étape 3 : } "+s3];
const Rx=(a+c)+"*x-"+(b+d),RT=(a+c)+"x - "+(b+d);
return{q:"Léo réduit "+M(a+"x - \\left["+b+" - ("+c+"x - "+d+")\\right]")+" :<br>"+lines.map((l)=>M(l)).join("<br>")+"<br>Quelle étape contient la PREMIÈRE erreur ? Écris son numéro (1, 2 ou 3).",
spec:{kind:"value",value:wrong},sol:"Étape "+wrong+" : "+["« "+M("-("+c+"x - "+d+")")+" » donne "+M("-"+c+"x + "+d)+".","le « − » devant le crochet change tous les signes : "+M(a+"x - "+b+" + "+c+"x - "+d)+".","on regroupe : "+M(a+"x + "+c+"x = "+(a+c)+"x")+" et "+M("-"+b+" - "+d+" = "+-(b+d))+"."][wrong-1]+" Résultat correct : "+M(RT)+".",
guide:[GX("Réduis toi-même "+M(a+"x - \\left["+b+" - ("+c+"x - "+d+")\\right]"),Rx,M(RT)+"."),GS("Première étape fausse ?",wrong,"Étape "+wrong+".")],traps:[],ctx:"erreur-etape",co:[12],shownOk:true,choix:3};}return null;};

add("reduire",1,[old("reduire",2,["x2","desordre"]),old("reduire",2,["decimaux"]),old("reduire",2,["xy"]),old("reduire",3,["fractions"])]);
add("reduire",2,[old("reduire",3,["erreur"]),old("reduire",3,["a2b"]),old("reduire",3,["fractions"]),old("reduire",2,["xy"])]);
add("reduire",3,[old("reduire",3,["fractions-binomes"]),lettresFrac,reduireValeur,crochets3]);
T12.reduire=[["Réduire et ordonner (une lettre, décimaux)",["x2","desordre","decimaux","erreur","crochets3"]],["Plusieurs lettres",["xy","a2b","lettres-frac","reduire-valeur"]],["Fractions (une seule fraction)",["fractions","fractions-binomes"]]];
C12L.reduire=["Réduire, ordonner, deux lettres, fractions","Erreur, a²b, fractions","Une seule fraction, coefficients fractionnaires, réduire puis calculer, crochets"];
add("monomes",1,[old("monomes",2,["deuxlettres","carre"]),old("monomes",3,["quotient"]),old("monomes",2,["erreur"])]);
add("monomes",2,[old("monomes",2,["erreur"]),old("monomes",2,["trois"]),old("monomes",3,["manquant"]),old("monomes",3,["racine"]),old("monomes",3,["quotient"])]);
add("monomes",3,[monomeQuot2,old("monomes",3,["racine"]),old("monomes",2,["trois"]),old("monomes",3,["manquant"])]);
T12.monomes=[["Produits et puissances de monômes",["deuxlettres","carre","trois"]],["Quotients, monôme manquant",["quotient","manquant","monome-quot2"]],["Racine carrée d'un monôme",["racine"]],["Trouver l'erreur",["erreur"]]];
C12L.monomes=["Produits, carrés, quotient, erreur","Trois facteurs, monôme manquant, racine","Quotient d'un produit avec carré, racine"];
add("parenth",1,[old("parenth",2,["oppose","opposes"]),old("parenth",2,["trois"]),old("parenth",3,["erreur"])]);
add("parenth",2,[old("parenth",3,["crochets","emboite"]),old("parenth",2,["opposes"]),old("parenth",3,["erreur"])]);
add("parenth",3,[crochets3,crochetsAB,opposeFrac,erreurEtape]);
T12.parenth=[["Opposé d'une parenthèse",["oppose","opposes","oppose-frac"]],["Plusieurs parenthèses, crochets imbriqués",["trois","crochets","emboite","crochets3","crochets-ab"]],["Trouver l'erreur",["erreur","erreur-etape"]]];
C12L.parenth=["Opposés, trois parenthèses, erreur","Crochets, parenthèses emboîtées","Crochets à trois étages (une ou deux lettres), opposés à fractions, étape fausse"];
add("distrib",1,[old("distrib",2,["trinome","erreur"]),old("distrib",2,["double","double2"]),old("distrib",2,["deuxsimples"])]);
add("distrib",2,[old("distrib",2,["erreur"]),old("distrib",3,["dec-deux","troisdev"]),old("distrib",3,["deuxlettres"]),old("distrib",3,["difference"])]);
add("distrib",3,[old("distrib",3,["degre3"]),old("distrib",3,["deuxdev"]),old("distrib",3,["difference"]),epreuveDev]);
T12.distrib=[["Simple distributivité",["trinome","erreur"]],["Double distributivité",["double","double2"]],["Développer et réduire une somme de produits",["deuxsimples","dec-deux","troisdev","deuxdev","epreuve-dev"]],["Plusieurs lettres, degré 3",["deuxlettres","degre3"]],["Différence de deux produits",["difference"]]];
C12L.distrib=["Simple et double distributivité, deux produits","Décimaux, trois produits, deux lettres, différence","Degré 3, produit et carré (épreuve), différence"];
add("idrem",1,[old("idrem",2,["diff2","coef"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"])]);



const completerCarre=()=>{for(let t=0;t<30;t++){const a=ri(2,5),b=pk([1,3,5,7]),v=pk(["x","y"]);if(b%a===0)continue;
const c=(b*b)/ 4;
return Qv("Quel nombre "+M("c")+" faut-il ajouter à "+M(a*a+v+"^2 + "+a*b+v)+" pour obtenir le carré d'un binôme ? (fraction acceptée)",c,
M(a*a+v+"^2 = ("+a+v+")^2")+" et "+M(a*b+v+" = 2 \\cdot "+a+v+" \\cdot \\frac{"+b+"}{2}")+" : "+M("c = \\left(\\frac{"+b+"}{2}\\right)^2 = \\frac{"+b*b+"}{4}")+", car "+M(a*a+v+"^2 + "+a*b+v+" + \\frac{"+b*b+"}{4} = \\left("+a+v+" + \\frac{"+b+"}{2}\\right)^2")+".",
{ctx:"completer-carre",guide:[GS("Le binôme est "+M("("+a+v+" + m)")+". Que vaut "+M("m")+" (le double produit "+M("2 \\cdot "+a+v+" \\cdot m")+" doit valoir "+M(a*b+v)+") ?",b/ 2,M("m = \\frac{"+b+"}{2}")+"."),GS(M("c = m^2")+" = ?",c,M("\\frac{"+b*b+"}{4}")+".")],
traps:[{v:b*b,m:"Le double produit vaut "+M("2 \\cdot "+a+v+" \\cdot m")+" : "+M("m = \\frac{"+b+"}{2}")+", pas "+b+"."},{v:(a*b/ 2)**2,m:"On divise le coefficient de "+M(v)+" par "+M("2 \\cdot "+a)+", pas seulement par 2."}]});}return null;};
add("idrem",2,[old("idrem",2,["deuxlettres"]),old("idrem",3,["mental","racines"]),old("idrem",3,["diffcarres"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"])]);


const carreK=()=>{for(let t=0;t<30;t++){const a=ri(2,7),b=ri(2,9),neg=R.rand()<0.5,v=pk(["x","y","t"]);if(a===b)continue;
const k=2*a*b;
return Qv("Pour quelle valeur "+(neg?"négative":"positive")+" de "+M("k")+" l'expression "+M(a*a+v+"^2 + k"+v+" + "+b*b)+" est-elle le carré d'un binôme ?",neg?-k:k,
M(a*a+v+"^2 = ("+a+v+")^2")+" et "+M(b*b+" = "+b+"^2")+" : c'est "+M("("+a+v+(neg?" - ":" + ")+b+")^2 = "+a*a+v+"^2 "+(neg?"- ":"+ ")+k+v+" + "+b*b)+", donc "+M("k = "+(neg?-k:k))+" (double produit).",
{ctx:"carre-k",guide:[GS("Plan : reconnaître "+M("a^2")+" et "+M("b^2")+". "+M(a*a+v+"^2")+" est le carré de "+M("\\ldots "+v)+" : quel coefficient ?",a,M("("+a+v+")^2")+"."),GS(M(b*b)+" est le carré de ?",b,M(b)+"."),GS(M("k")+" (double produit, avec son signe) ?",neg?-k:k,M("k = "+(neg?"-":"")+"2 \\cdot "+a+" \\cdot "+b+" = "+(neg?-k:k))+".")],
traps:[{v:neg?-a*b:a*b,m:"Il faut le DOUBLE produit : 2ab."},{v:neg?k:-k,m:"Le signe demandé est "+(neg?"négatif":"positif")+"."},{v:a*a+b*b,m:"On n'additionne pas les carrés : le terme du milieu est le double produit 2ab."}]});}return null;};
add("idrem",3,[old("idrem",3,["racines"]),produitIdentites,idremLettres,completerCarre,carreK]);
T12.idrem=[["Développer (a ± b)² et (a + b)(a − b)",["diff2","coef","deuxlettres","produit-identites"]],["Calcul mental, racines",["mental","racines"]],["Différence de carrés développée, compléter",["diffcarres","completer","idrem-lettres","completer-carre","carre-k"]],["Trouver l'erreur",["erreur"]]];
C12L.idrem=["Carrés, conjugués, compléter, erreur","Deux lettres, calcul mental, racines, différence","Racines, (x − a)(x + a)(x² + a²), (pa + q)² − (pa − q)²"];
add("polyop",1,[old("polyop",1,["double-distrib"]),old("polyop",1,["identite-carre","identite-diff"]),old("polyop",2,["cubique"]),old("polyop",3,["identite-x2"])]);
add("polyop",2,[old("polyop",1,["moins-parenthese"]),old("polyop",2,["erreur"]),old("polyop",2,["carre-moins-produit","difference-carres"])]);

const identiteParam=()=>{const a=R.int(2,9),k=4*a,v=pk(["x","y","t"]);
return Qv("Trouve le nombre "+M("a > 0")+" tel que, pour tout "+M(v)+", "+M("("+v+" + a)^2 - ("+v+" - a)^2 = "+k+v)+".",a,
M("("+v+" + a)^2 - ("+v+" - a)^2 = ("+v+"^2 + 2a"+v+" + a^2) - ("+v+"^2 - 2a"+v+" + a^2) = 4a"+v)+". Donc "+M("4a = "+k)+" et "+M("a = "+a)+".",
{ctx:"identite-param",guide:[GS("Plan : développer avec les identités, réduire, puis comparer à "+M(k+v)+". Coefficient de "+M(v)+" après réduction : "+M("\\ldots \\cdot a")+" ?",4,M("4a"+v)+" (les "+M(v+"^2")+" et "+M("a^2")+" s'éliminent)."),GS(M("a")+" = ?",a,M("4a = "+k)+", "+M("a = "+a)+".")],
traps:[{v:k/ 2,m:"Les deux doubles produits s'ajoutent : \\(2a - (-2a) = 4a\\)."},{v:Math.sqrt(k),m:"Les \\(a^2\\) s'éliminent : il reste "+M("4a"+v)+"."}].filter((x)=>Number.isFinite(x.v)&&x.v!==a)});};
const coefProduit=()=>{for(let t=0;t<30;t++){const p=R.int(2,4),q=R.nz(-5,5),k=R.nz(-5,5),c=R.nz(-6,6),c2=p*k+q;if(c2===0||Math.abs(c2)>20)continue;
return Qv("Dans le développement de "+M("("+p+"x"+sg(q)+")(x^2 + kx"+sg(c)+")")+", le coefficient de "+M("x^2")+" vaut "+M(c2)+". Trouve "+M("k")+".",k,
"Les termes en "+M("x^2")+" viennent de "+M(p+"x \\cdot kx = "+p+"kx^2")+" et de "+M(par(q)+" \\cdot x^2")+" : coefficient "+M(p+"k"+sg(q))+". "+M(p+"k"+sg(q)+" = "+c2)+", donc "+M("k = "+k)+".",
{ctx:"coef-produit",guide:[GS("Plan : repérer les deux produits qui donnent "+M("x^2")+". Avec "+M("k")+" inconnu, le coefficient vaut "+M(p+"k + \\ldots")+" : quel nombre ?",q,M(par(q)+" \\cdot x^2")+" donne "+M(q)+"."),GS(M("k")+" = ?",k,M(p+"k = "+(c2-q))+", "+M("k = "+k)+".")],
traps:[{v:(c2+q)/ p,m:"On soustrait "+q+" des deux côtés."},{v:c2/ p,m:"Il y a deux termes en x² : "+p+"x · kx et "+q+" · x²."}].filter((x)=>Number.isFinite(x.v)&&Math.abs(x.v-k)>1e-9)});}return null;};
add("polyop",3,[old("polyop",3,["trois-facteurs"]),old("polyop",3,["cube"]),identiteTriple,old("polyop",2,["erreur"]),identiteParam,coefProduit]);
T12.polyop=[["Distributivité (simple, double, degré 3)",["moins-parenthese","double-distrib","cubique","coef-produit"]],["Identités remarquables",["identite-carre","identite-diff","identite-x2","cube","identite-triple","identite-param"]],["Développer et réduire une combinaison",["difference-carres","carre-moins-produit","trois-facteurs"]],["Trouver l'erreur",["erreur"]]];
C12L.polyop=["Distributivité, identités, différence de carrés","Degré 3, carré moins produit, erreur","Trois facteurs, cubes, (2a + 1)(4a² + 1)(2a − 1)"];
add("factor",1,[old("factor",2,["lettre2","parenthese"]),old("factor",2,["diffcarres2","diffcarres-inv"]),old("factor",2,["carre2"]),old("factor",2,["trinome-pos","trinome"]),old("factor",2,["methode","erreur-mise"])]);
add("factor",2,[old("factor",3,["trinome-complete"]),old("factor",3,["maximal","maximal-carre"]),old("factor",3,["erreur"]),old("factor",2,["parenthese"])]);
add("factor",3,[old("factor",3,["trinome-max"]),old("factor",3,["cube","binome-identite"]),parentheseMax,old("factor",3,["erreur"])]);
T12.factor=[["Mettre en évidence un facteur commun (monôme, parenthèse)",["lettre2","parenthese","parenthese-max"]],["Factoriser une différence de deux carrés",["diffcarres2","diffcarres-inv"]],["Reconnaître et factoriser un carré parfait",["carre2"]],["Factoriser un trinôme x² + sx + p (somme et produit)",["trinome-pos","trinome","trinome-complete"]],["Factoriser au maximum (plusieurs étapes)",["maximal","maximal-carre","trinome-max","cube","binome-identite"]],["Choisir la méthode, trouver l'erreur",["methode","erreur-mise","erreur"]]];
C12L.factor=["Facteur commun, identités, trinôme, quelle méthode ?","Compléter un trinôme, factoriser au maximum, erreur","Trinôme après mise en évidence, cubes, (A)² − B², parenthèse commune"];


const xk=(k)=>(k<0?"x - "+-k:"x + "+k);
const diffCarresSimple=()=>{const k=ri(2,12),e="(x-"+k+")*(x+"+k+")";
return QX("Factorise "+M("x^2 - "+k*k)+".",e,"Différence de carrés "+M("a^2 - b^2 = (a - b)(a + b)")+" avec "+M("b = "+k)+" : "+M("(x - "+k+")(x + "+k+")")+".",
{ctx:"diff-carres-simple",form:"product",canon:"(x-"+k+")(x+"+k+")",guide:[GX("Factorisation ?",e,M("(x - "+k+")(x + "+k+")")+".","product")],traps:[{e:"(x-"+k+")^2",m:M("(x - "+k+")^2")+" donne un double produit : ce n'est pas une différence de carrés."}]});};
const carreParfaitSimple=()=>{const k=ri(2,9)*pk([1,-1]),e="(x"+(k<0?"":"+")+k+")^2";
return QX("Factorise "+M("x^2 "+(k<0?"- "+-2*k:"+ "+2*k)+"x + "+k*k)+".",e,"Carré parfait "+M("a^2 "+(k<0?"-":"+")+" 2ab + b^2 = (a "+(k<0?"-":"+")+" b)^2")+" : "+M("("+xk(k)+")^2")+".",
{ctx:"carre-parfait-simple",form:"product",canon:"("+xk(k).replace(/\s/g,"")+")^2",guide:[GX("Factorisation ?",e,M("("+xk(k)+")^2")+".","product")],traps:[{e:"(x-"+k+")*(x+"+k+")",m:"Il y a un terme en "+M("x")+" : c'est un carré parfait, pas une différence de carrés."}]});};
add("factor2",1,[old("factor2",1,["mise-en-evidence"]),diffCarresSimple,carreParfaitSimple]);
add("factor2",2,[old("factor2",2,["diff-carres-bloc"]),old("factor2",2,["evidence-puis-diff"]),old("factor2",2,["somme-produit"]),evidenceCarre,old("factor2",1,["diff-carres","carre-parfait"])]);



const grpSomme=()=>{for(let t=0;t<30;t++){const a=ri(2,3),b=R.nz(-5,5),c=pk([2,3,4,5,9]);if(gg(a,b)!==1)continue;
const P=mul([a,b],[1,0,c]),E="("+pE([a,b])+")*(x^2+"+c+")",F=bT(a,b)+"(x^2 + "+c+")";
return QX("Factorise au maximum : "+M(pT(P))+".",E,"Groupements : "+M("x^2"+bT(a,b)+" + "+c+bT(a,b)+" = "+F)+". "+M("x^2 + "+c)+" est une SOMME (toujours positive) : elle ne se factorise pas.",
{ctx:"groupement-somme",form:"product",minFactors:2,canon:F,guide:[GX("Facteur commun de "+M(pT([P[0],P[1],0,0]))+" ?","x^2",M("x^2")+"."),GX("Factorisation complète",E,M(F)+".","product")],
traps:[{e:"("+pE([a,b])+")*(x^2-"+c+")",m:"Vérifie le signe : "+M(pT([a*c,b*c]))+" = "+M("+"+c+bT(a,b))+"."}].concat(c===4||c===9?[{e:"("+pE([a,b])+")*(x-"+Math.sqrt(c)+")*(x+"+Math.sqrt(c)+")",m:M("x^2 + "+c)+" n'est pas une différence de carrés."}]:[])});}return null;};
const grpIdentite=()=>{for(let t=0;t<30;t++){const a=ri(2,7),k=R.nz(-6,6);if(Math.abs(k)===a||a+k===0||k===-2*a)continue;
const E="(x-"+a+")*("+pE([1,a+k])+")",F="(x - "+a+")"+bT(1,a+k),kx=pT([k,0]),kc=-k*a;
return QX("Factorise : "+M("x^2 - "+a*a+(k<0?" - ":" + ")+Math.abs(k)+"x"+(kc<0?" - ":" + ")+Math.abs(kc))+" (regroupe les termes deux par deux).",E,
M("x^2 - "+a*a+" = (x - "+a+")(x + "+a+")")+" et "+M(kx+(kc<0?" - ":" + ")+Math.abs(kc)+" = "+(k===1?"":k===-1?"-":k)+"(x - "+a+")")+", donc "+M(F)+".",
{ctx:"groupement-identite",form:"product",minFactors:2,canon:F,guide:[GX("Factorise "+M("x^2 - "+a*a),"(x-"+a+")*(x+"+a+")",M("(x - "+a+")(x + "+a+")")+".","product"),GX("Factorisation complète",E,M(F)+".","product")],
traps:[{e:"(x-"+a+")*(x+"+a+")*("+k+")",m:"Mets "+M("(x - "+a+")")+" en évidence dans la somme des deux groupes."},{e:"(x-"+a+")*("+pE([1,a-k])+")",m:"Le facteur "+M(k)+" s'ajoute à "+M("x + "+a)+" avec son signe."}]});}return null;};



const grpParam=()=>{for(let t=0;t<30;t++){const a=R.nz(-6,6),q=pk([4,9,16,25]),c=-q*a;if(Math.abs(a)===Math.sqrt(q))continue;
return Qv("Pour quelle valeur de "+M("c")+" l'expression "+M("x^3"+sg(a)+"x^2 - "+q+"x + c")+" se factorise-t-elle par groupements, avec le facteur commun "+M("(x"+sg(a)+")")+" ?",c,
M("x^3"+sg(a)+"x^2 = x^2(x"+sg(a)+")")+". Pour que "+M("-"+q+"x + c")+" soit aussi un multiple de "+M("(x"+sg(a)+")")+", il faut "+M("-"+q+"x + c = -"+q+"(x"+sg(a)+")")+", donc "+M("c = "+c)+". Alors l'expression vaut "+M("(x"+sg(a)+")(x^2 - "+q+") = (x"+sg(a)+")(x - "+Math.sqrt(q)+")(x + "+Math.sqrt(q)+")")+".",
{ctx:"groupement-param",guide:[GS("Plan : le premier groupe donne le facteur "+M("(x"+sg(a)+")")+". Le second groupe doit s'écrire "+M("-"+q+"(x"+sg(a)+")")+". Que vaut alors "+M("c")+" ?",c,M("c = -"+q+" \\cdot "+(a<0?"("+a+")":a)+" = "+c)+".")],
traps:[{v:-c,m:"Attention au signe : −"+q+" · ("+a+")."},{v:a,m:"c n'est pas a : le second groupe est −"+q+"(x + a)."},{v:-q,m:"c est le terme constant de −"+q+"(x"+sg(a)+")."}]});}return null;};
const zerosPoly=()=>{for(let t=0;t<30;t++){const z=[R.nz(-4,4),R.nz(-4,4),R.nz(-4,4)];if(new Set(z).size<3)continue;z.sort((u,v)=>u-v);
const P=mul(mul([1,-z[0]],[1,-z[1]]),[1,-z[2]]),ask=pk([1,2,3]),nm=["","b","c","d"][ask],v=P[ask];if(v===0)continue;
return Qv("Le polynôme "+M("P(x) = x^3 + bx^2 + cx + d")+" a exactement trois zéros : "+M(z[0])+", "+M(z[1])+" et "+M(z[2])+". Que vaut "+M(nm)+" ?",v,
"Forme factorisée : "+M("P(x) = (x"+sg(-z[0])+")(x"+sg(-z[1])+")(x"+sg(-z[2])+")")+". En développant : "+M(pT(P))+", donc "+M(nm+" = "+v)+".",
{ctx:"zeros-poly",guide:[GS("Plan : écrire P sous forme factorisée, puis développer. Facteur qui s'annule en "+M(z[0])+" : "+M("(x + \\ldots)")+" ?",-z[0],M("(x"+sg(-z[0])+")")+"."),GS(M(nm)+" (après développement) = ?",v,M(pT(P))+" : "+M(nm+" = "+v)+".")],
traps:[{v:-v,m:"Les facteurs sont (x − zéro) : attention aux signes."},{v:ask===3?z[0]*z[1]*z[2]:ask===1?z[0]+z[1]+z[2]:NaN,m:"Développe (x − z₁)(x − z₂)(x − z₃) : les signes changent."}].filter((x)=>isFinite(x.v)&&x.v!==v)});}return null;};
const aireRect=()=>{const p=ri(1,6),q=ri(p+1,9),A=mul([1,p],[1,q]),m=2*(p+q);
return Qv("Un rectangle a une aire de "+M("("+pT(A)+")")+" cm² et une largeur de "+M("(x + "+p+")")+" cm. Son périmètre s'écrit "+M("4x + m")+" (en cm). Que vaut "+M("m")+" ?",m,
M(pT(A)+" = (x + "+p+")(x + "+q+")")+" : la longueur est "+M("x + "+q)+". Périmètre "+M("2(x + "+p+" + x + "+q+") = 4x + "+m)+", donc "+M("m = "+m)+".",
{ctx:"aire-rect",guide:[GS("Plan : factoriser l'aire pour trouver la longueur. Longueur "+M("x + \\ldots")+" ?",q,M("x + "+q)+" (somme "+(p+q)+", produit "+p*q+")."),GS(M("m")+" = ?",m,M("2("+p+" + "+q+") = "+m)+".")],
traps:[{v:p+q,m:"Le périmètre compte chaque côté deux fois : 2(longueur + largeur)."},{v:2*q,m:"La largeur compte aussi : 2("+p+" + "+q+")."},{v:p*q,m:"C'est le terme constant de l'aire, pas du périmètre."}]});};
add("factor2",3,[old("factor2",3,["groupement"]),old("factor2",3,["non-unitaire"]),old("factor2",3,["x4"]),diffCarresBinomes,grpSomme,grpIdentite,grpParam,zerosPoly,aireRect]);
T12.factor2=[["Mise en évidence (puis identité)",["mise-en-evidence","evidence-puis-diff","evidence-carre"]],["Identités (différence de carrés, carré parfait)",["diff-carres-simple","carre-parfait-simple","diff-carres","carre-parfait","diff-carres-bloc","x4","diff-carres-binomes"]],["Trinômes (somme-produit, coefficient non unitaire)",["somme-produit","non-unitaire"]],["Groupements",["groupement","groupement-somme","groupement-identite","groupement-param"]],["Forme factorisée en situation (zéros, aire)",["zeros-poly","aire-rect"]]];
C12L.factor2=["Facteur commun, x² − b², carré parfait","(A)² − c², évidence puis identité, 27x³ + 36x² + 12x, factoriser au maximum, somme-produit","Groupements (identité, somme x² + c, paramètre), trinôme non unitaire, x⁴ − 1, (ax + b)² − (cx + d)², polynôme de zéros donnés, rectangle"];

globalThis.LIT12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>LIT12(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};
const getter=(O,id,v12)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined"&&C12L[id])getter(COMPS,id,C12L[id]);}
})();

