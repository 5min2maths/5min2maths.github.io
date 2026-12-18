







(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.radical?{radical:true}:{},o.sci?{sci:true}:{},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[12]};if(o.canon)x.canon=o.canon;if(o.shownOk)x.shownOk=true;return x;};
const Qp=(q,vals,sol,o={})=>({q,spec:{kind:"pair",values:vals},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:"("+vals.join(" ; ")+")"});
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,guide:(o.guide||[]).concat([GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<60;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};

const F=(n,d=1)=>{if(d<0){n=-n;d=-d;}const g=g2(n,d)||1;return[n/ g,d/ g];};
const fa=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),fs=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),fm=(x,y)=>F(x[0]*y[0],x[1]*y[1]),fd=(x,y)=>F(x[0]*y[1],x[1]*y[0]);
const fp=(x,e)=>{let r=[1,1];const b=e<0?[x[1],x[0]]:x;for(let i=0;i<Math.abs(e);i++)r=fm(r,b);return F(r[0],r[1]);};
const fv=(x)=>x[0]/ x[1];
const fT=(x)=>(x[0]<0?"-":"")+(x[1]===1?Math.abs(x[0]):"\\frac{"+Math.abs(x[0])+"}{"+x[1]+"}");
const fP=(x)=>(x[0]<0?"\\left("+fT(x)+"\\right)":fT(x));
const fC=(x)=>(x[1]===1?String(x[0]):x[0]+"/"+x[1]);
const par=(v)=>(v<0?"("+v+")":String(v));

const sqf=(n)=>{let k=1,m=n;for(let p=2;p*p<=m;p++)while(m%(p*p)===0){m/=p*p;k*=p;}return[k,m];};
const rT=(k,m)=>(m===1?String(k):(k===1?"":k===-1?"-":k)+"\\sqrt{"+m+"}");

const radT=(p,q,r,d)=>{if(d<0){p=-p;q=-q;d=-d;}const g=g2(g2(p,q),d)||1;p/=g;q/=g;d/=g;
const num=q===0?String(p):p===0?rT(q,r):p+(q<0?" - ":" + ")+rT(Math.abs(q),r);
return d===1?num:"\\frac{"+num+"}{"+d+"}";};
const radC=(p,q,r,d)=>{if(d<0){p=-p;q=-q;d=-d;}const g=g2(g2(p,q),d)||1;p/=g;q/=g;d/=g;
const num=q===0?String(p):p===0?(Math.abs(q)===1?(q<0?"-":""):q)+"√"+r:p+(q<0?"-":"+")+(Math.abs(q)===1?"":Math.abs(q))+"√"+r;
return d===1?num:"("+num+")/"+d;};
const L12={},T12={},C12L={};
const C12=(f)=>()=>{const q=f();if(q)q.co=[12];return q;};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=C12(()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q)return q;}return GEN[id](lv);});};


const imbrique=()=>{for(let t=0;t<40;t++){const a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(2,12),e=ri(2,4),f=ri(1,9),g=ri(2,5),h=ri(2,5),i=ri(2,5),j=ri(1,4),k=ri(2,6),l=ri(1,3);
const i1=i*-j-(-k)*(-l),i2=f-g*h-i1,i3=-b-(c-d)-e*i2,E=a+i3;if(Math.abs(E)>150||i2===0)continue;
const tex="-("+-a+") + \\left("+-b+" - ("+c+" - "+d+") - "+e+" \\cdot \\left["+f+" - "+g+" \\cdot "+h+" - \\left("+i+" \\cdot ("+-j+") - ("+-k+") \\cdot ("+-l+")\\right)\\right]\\right)";
return Qv("Calcule sans calculatrice : "+M(tex),E,"Parenthèse la plus intérieure : "+M(i+" \\cdot ("+-j+") - ("+-k+") \\cdot ("+-l+") = "+-i*j+" - "+k*l+" = "+i1)+" ; crochet : "+M(f+" - "+g*h+" - "+par(i1)+" = "+i2)+" ; grande parenthèse : "+M(-b+" - "+par(c-d)+" - "+e+" \\cdot "+par(i2)+" = "+i3)+" ; enfin "+M(a+" + "+par(i3)+" = "+E)+".",
{ctx:"imbrique",guide:[GS("Parenthèse la plus intérieure "+M(i+" \\cdot ("+-j+") - ("+-k+") \\cdot ("+-l+")")+" ?",i1,M(-i*j+" - "+k*l+" = "+i1)+"."),GS("Crochet ?",i2,M(f+" - "+g*h+" - "+par(i1)+" = "+i2)+"."),GS("Grande parenthèse ?",i3,M(i3)+"."),GS("Résultat ?",E,M(-a<0?"-("+-a+") = "+a:"")+" ; "+M(a+" + "+par(i3)+" = "+E)+".")],
traps:[TR(-a+i3,M("-("+-a+") = +"+a)+" : moins devant un nombre négatif."),TR(a+(-b-(c-d)-e*(f-g*h-(i*-j+k*l))),M("("+-k+") \\cdot ("+-l+") = +"+k*l)+" : on le SOUSTRAIT.")]});}return null;};
const placerPar=()=>{for(let t=0;t<40;t++){const a=R.nz(-9,9),b=ri(2,7),c=R.nz(-6,6),d=R.nz(-6,6),base=a-b*c+d;
const op=[["("+a+" - "+b+") \\cdot "+par(c)+" + "+par(d),(a-b)*c+d],[a+" - "+b+" \\cdot ("+c+" + "+par(d)+")",a-b*(c+d)],["("+a+" - "+b+") \\cdot ("+c+" + "+par(d)+")",(a-b)*(c+d)],[a+" - ("+b+" \\cdot "+par(c)+" + "+par(d)+")",a-(b*c+d)]];
const vals=op.map((x)=>x[1]);if(new Set(vals.concat([base])).size<5)continue;const k=ri(0,3),Rv=vals[k];
return choose("On ajoute des parenthèses dans le calcul "+M(a+" - "+b+" \\cdot "+par(c)+" + "+par(d))+" pour que son résultat devienne "+M(Rv)+". Quelle écriture convient ?",op.map((x,i)=>[M(x[0].replace(/\(-/g,"(-")),i===k,"ce calcul donne "+x[1]+"."]),
M(op[k][0]+" = "+Rv)+". Sans parenthèses, on obtiendrait "+M(base)+".",{ctx:"placer-par",guide:[GS("Sans parenthèses, que vaut le calcul ?",base,M(a+" - "+b*c+" + "+par(d)+" = "+base)+".")]});}return null;};
const puissSignes=(hard)=>()=>{if(!hard){const a=ri(2,3),n=ri(11,99),s=n%2?-1:1,E=-(a**4)+(-a)**3-s;
return Qv("Calcule : "+M("-"+a+"^{4} + (-"+a+")^{3} - (-1)^{"+n+"}"),E,M("-"+a+"^{4} = "+-(a**4))+" (le signe « − » n'est pas élevé à la puissance) ; "+M("(-"+a+")^{3} = "+(-a)**3)+" ; "+M("(-1)^{"+n+"} = "+s)+" (exposant "+(s<0?"impair":"pair")+"). Total : "+M(-(a**4)+" "+((-a)**3<0?"- "+a**3:"+ "+a**3)+(s<0?" + 1":" - 1")+" = "+E)+".",
{ctx:"puiss-signes",guide:[GS(M("-"+a+"^{4}")+" = ?",-(a**4),M(-(a**4))+"."),GS(M("(-"+a+")^{3}")+" = ?",(-a)**3,M((-a)**3)+"."),GS(M("(-1)^{"+n+"}")+" = ?",s,M(s)+"."),GS("Résultat ?",E,M(E)+".")],
traps:[TR(a**4+(-a)**3-s,M("-"+a+"^{4} = -("+a+"^{4})")+" : le carré ne porte que sur "+a+"."),TR(-(a**4)+(-a)**3+s,M("(-1)^{"+n+"} = "+s)+" : on le soustrait.")]});}
const n=ri(2001,2099),s=n%2?-1:1,a=ri(2,5),b=ri(2,4),c=ri(1,3),E=s*a*a+b+2*c**3;
return Qv("Calcule sans calculatrice : "+M("(-1)^{"+n+"} \\cdot (-"+a+")^{2} - (-"+b+"^{3}) : (-"+b+")^{2} - 2 \\cdot (-"+c+")^{3}"),E,
M("(-1)^{"+n+"} = "+s)+", "+M("(-"+a+")^2 = "+a*a)+" ; "+M("(-"+b+"^{3}) : (-"+b+")^{2} = "+-(b**3)+" : "+b*b+" = "+-b)+" ; "+M("2 \\cdot (-"+c+")^{3} = "+-2*c**3)+". Total : "+M(s*a*a+" - ("+-b+") - ("+-2*c**3+") = "+E)+".",
{ctx:"puiss-signes3",guide:[GS(M("(-1)^{"+n+"} \\cdot (-"+a+")^{2}")+" = ?",s*a*a,M(s+" \\cdot "+a*a+" = "+s*a*a)+"."),GS(M("(-"+b+"^{3}) : (-"+b+")^{2}")+" = ?",-b,M(-(b**3)+" : "+b*b+" = "+-b)+"."),GS(M("2 \\cdot (-"+c+")^{3}")+" = ?",-2*c**3,M(-2*c**3)+"."),GS("Résultat ?",E,M(E)+".")],
traps:[TR(-s*a*a+b+2*c**3,M("(-1)^{"+n+"}")+" : exposant "+(s<0?"impair, donc −1.":"pair, donc 1.")),TR(s*a*a-b+2*c**3,"Moins un nombre négatif : on ajoute."),TR(s*a*a+b-2*c**3,M("(-"+c+")^{3}")+" est négatif.")]});};
const valeurAB=()=>{const a=-ri(2,5),b=ri(2,5),T=pk([0,1,2]);
const E=[a*a*b-2*a*b*b,(a-b)**2-a*b,a**3-3*a*b+b*b][T],ex=["a^2 b - 2ab^2","(a - b)^2 - ab","a^3 - 3ab + b^2"][T];
const det=[M(par(a)+"^2 \\cdot "+b+" - 2 \\cdot "+par(a)+" \\cdot "+b+"^2 = "+a*a*b+" - ("+2*a*b*b+")"),M("("+a+" - "+b+")^2 - "+par(a)+" \\cdot "+b+" = "+(a-b)**2+" - ("+a*b+")"),M(par(a)+"^3 - 3 \\cdot "+par(a)+" \\cdot "+b+" + "+b+"^2 = "+a**3+" + "+-3*a*b+" + "+b*b)][T];
return Qv("Calcule "+M(ex)+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",E,det+" "+M("= "+E)+".",{ctx:"valeur-ab",guide:[GS("Remplace (avec parenthèses autour de "+M(a)+") et calcule :",E,det+" "+M("= "+E)+".")],
traps:[TR([-a*a*b-2*a*b*b,(a+b)**2-a*b,-(a**3)-3*a*b+b*b][T],"Mets "+M(a)+" entre parenthèses avant de l'élever à la puissance.")]});};
const valeurFrac=()=>{for(let t=0;t<30;t++){const a=R.nz(-6,6),b=R.nz(-6,6);if(a+b===0||a===b||a>0===b>0)continue;
const v=fs(F(a-2*b,a+b),F(b,a));if(v[1]===1||v[1]>60)continue;
return Qv("Calcule "+M("\\frac{a - 2b}{a + b} - \\frac{b}{a}")+" pour "+M("a = "+a)+" et "+M("b = "+b)+". Donne une fraction irréductible.",fv(v),
M("\\frac{"+a+" - 2 \\cdot "+par(b)+"}{"+a+" + "+par(b)+"} - \\frac{"+b+"}{"+a+"} = "+fT(F(a-2*b,a+b))+" - "+fP(F(b,a))+" = "+fT(v))+".",{ctx:"valeur-frac",canon:fC(v),
guide:[GS("Première fraction "+M("\\frac{a - 2b}{a + b}")+" ?",fv(F(a-2*b,a+b)),M(fT(F(a-2*b,a+b)))+"."),GS("Deuxième fraction "+M("\\frac{b}{a}")+" ?",b/ a,M(fT(F(b,a)))+"."),GS("Différence (fraction irréductible) ?",fv(v),M(fT(v))+".")],
traps:[TR(fv(fa(F(a-2*b,a+b),F(b,a))),"Moins une fraction négative : attention aux signes."),TR(fv(fs(F(a+2*b,a+b),F(b,a))),M("-2b")+" avec "+M("b = "+b)+" : "+M("-2 \\cdot "+par(b)+" = "+-2*b)+".")]});}return null;};
add("rel",1,[old("rel",3,["gauche-droite"]),old("rel",3,["puiss-prio"]),old("rel",2,["puiss-par","puiss-sans-par"]),old("rel",3,["valeur-x"])]);
add("rel",2,[old("rel",3,["crochets"]),old("rel",3,["fraction-rel"]),puissSignes(false),valeurAB]);
add("rel",3,[imbrique,placerPar,puissSignes(true),valeurFrac]);
T12.rel=[["Priorités, parenthèses et crochets imbriqués",["gauche-droite","crochets","imbrique","placer-par"]],["Puissances de nombres relatifs (signe, parité de l'exposant)",["puiss-par","puiss-sans-par","puiss-prio","puiss-signes","puiss-signes3"]],["Valeur d'une expression littérale pour des relatifs",["valeur-x","valeur-ab","valeur-frac"]],["Quotients de relatifs",["fraction-rel"]]];
C12L.rel=["Priorités, puissances de relatifs, valeur pour x","Crochets, signes des puissances, deux lettres","Parenthèses imbriquées, (−1)ⁿ, fractions littérales"];


const PR=[[2,3],[2,5],[3,4],[3,5],[4,5],[2,7],[3,7],[4,7],[5,6],[5,7],[6,7],[3,8],[5,8],[7,8],[4,9],[5,9],[7,9],[8,9]];
const decT=(n)=>{const fs=[];let m=n;for(let p=2;p*p<=m;p++){let e=0;while(m%p===0){m/=p;e++;}if(e)fs.push(p+(e>1?"^{"+e+"}":""));}if(m>1)fs.push(String(m));return fs.join(" \\cdot ");};
const pgdc=()=>{for(let t=0;t<30;t++){const[m,n]=pk(PR),g=ri(12,60),a=g*m,b=g*n;if(b>999)continue;
return Qv("Calcule le PGDC de "+M(a)+" et "+M(b)+".",g,M(a+" = "+decT(a))+", "+M(b+" = "+decT(b))+" : PGDC "+M("= "+decT(g)+" = "+g)+" (facteurs communs, plus petit exposant).",{ctx:"pgdc",
guide:[GS("Décompose "+M(a)+" : combien de facteurs premiers distincts ?",decT(a).split("\\cdot").length,M(a+" = "+decT(a))+"."),GS("PGDC (facteurs communs, plus petit exposant) ?",g,M(decT(g)+" = "+g)+".")],
traps:[TR(g*m*n,"C'est le PPMC (le plus petit multiple commun) ; le PGDC divise les deux nombres."),TR(b-a,"La différence n'est pas forcément un diviseur commun.")]});}return null;};
const ppmc=()=>{for(let t=0;t<30;t++){const[m,n]=pk(PR),g=ri(4,18),a=g*m,b=g*n;if(a*b/ g>2000||g===a)continue;const P=g*m*n;
return Qv("Calcule le PPMC de "+M(a)+" et "+M(b)+".",P,M(a+" = "+decT(a))+", "+M(b+" = "+decT(b))+" : PPMC "+M("= "+decT(P)+" = "+D(P))+" (tous les facteurs, plus grand exposant).",{ctx:"ppmc",
guide:[GS("PGDC de "+M(a)+" et "+M(b)+" ?",g,M(g)+"."),GS("PPMC "+M("= \\frac{"+a+" \\cdot "+b+"}{\\text{PGDC}}")+" ?",P,M(D(a*b)+" : "+g+" = "+D(P))+".")],
traps:[TR(a*b,"Le produit est un multiple commun, mais pas le plus petit : divise par le PGDC."),TR(g,"C'est le PGDC.")]});}return null;};
const diveucl=()=>{const d=ri(7,29),q=ri(40,400),r=ri(1,d-1),N=d*q+r,ask=R.rand()<0.5;
return Qv("Effectue la division euclidienne de "+M(D(N))+" par "+M(d)+". Quel est "+(ask?"le reste":"le quotient")+" ?",ask?r:q,M(D(N)+" = "+d+" \\cdot "+q+" + "+r)+" avec "+M("0 \\le "+r+" < "+d)+" : quotient "+M(q)+", reste "+M(r)+".",
{ctx:"div-eucl",guide:[GS("Quotient (partie entière de "+M(D(N)+" : "+d)+") ?",q,M(q)+"."),GS("Reste "+M(D(N)+" - "+d+" \\cdot "+q)+" ?",r,M(r)+"."),GS((ask?"Reste":"Quotient")+" ?",ask?r:q,M(ask?r:q)+".")],
traps:ask?[TR(Math.round((N/ d-q)*100),"Le reste n'est pas la partie décimale du quotient : "+M(D(N)+" - "+d+" \\cdot "+q)+".")]:[TR(q+1,"Le reste doit être positif : "+M(d+" \\cdot "+(q+1)+" > "+D(N))+".")]});};
const irred=(big)=>()=>{for(let t=0;t<40;t++){const[m,n]=pk(PR.concat([[7,11],[9,11],[8,13],[11,12]])),g=big?pk([22,33,34,38,39,46,51,57,68,69,74,87,91]):ri(6,24),a=g*m,b=g*n;if(!big&&b>400)continue;
return Qv("Écris "+M("\\frac{"+D(a)+"}{"+D(b)+"}")+" sous forme de fraction irréductible"+(big?" (sans calculatrice : cherche le PGDC).":"."),m/ n,"PGDC "+M("("+a+" \\,;\\, "+b+") = "+g)+" : "+M("\\frac{"+a+"}{"+b+"} = \\frac{"+m+" \\cdot "+g+"}{"+n+" \\cdot "+g+"} = \\frac{"+m+"}{"+n+"}")+".",
{ctx:big?"irred-grand":"irred",canon:m+"/"+n,guide:[GS("PGDC de "+M(a)+" et "+M(b)+" ?",g,M(a+" = "+decT(a))+", "+M(b+" = "+decT(b))+" : PGDC "+M(g)+"."),GS("Fraction irréductible ?",m/ n,M("\\frac{"+m+"}{"+n+"}")+".")]});}return null;};
const pgdcDecomp=(ppm)=>()=>{for(let t=0;t<40;t++){const e=[ri(0,4),ri(0,3),ri(0,2),ri(0,1)],f=[ri(0,4),ri(0,3),ri(0,2),ri(0,1)],P=[2,3,5,7];
if(e.filter(Boolean).length<2||f.filter(Boolean).length<2||e.join()===f.join())continue;
const tx=(x)=>P.map((p,i)=>(x[i]?p+(x[i]>1?"^{"+x[i]+"}":""):"")).filter(Boolean).join(" \\cdot "),val=(x)=>P.reduce((s,p,i)=>s*p**x[i],1);
const gg=P.map((p,i)=>Math.min(e[i],f[i])),pp=P.map((p,i)=>Math.max(e[i],f[i])),G=val(gg),Pm=val(pp);if(G<4||Pm>200000)continue;
const v=ppm?Pm:G,w=ppm?tx(pp):tx(gg);
return Qv("On donne "+M("A = "+tx(e))+" et "+M("B = "+tx(f))+". Calcule le "+(ppm?"PPMC":"PGDC")+" de "+M("A")+" et "+M("B")+" (résultat en nombre entier).",v,(ppm?"PPMC : tous les facteurs, avec le plus GRAND exposant : ":"PGDC : facteurs communs, avec le plus PETIT exposant : ")+M(w+" = "+D(v))+".",
{ctx:ppm?"ppmc-decomp":"pgdc-decomp",guide:[GS("Exposant de 2 dans le "+(ppm?"PPMC":"PGDC")+" ?",ppm?pp[0]:gg[0],M(ppm?pp[0]:gg[0])+"."),GS("Exposant de 3 ?",ppm?pp[1]:gg[1],M(ppm?pp[1]:gg[1])+"."),GS((ppm?"PPMC":"PGDC")+" ?",v,M(w+" = "+D(v))+".")],
traps:[TR(ppm?G:Pm,ppm?"Plus petit exposant : c'est le PGDC.":"Plus grand exposant : c'est le PPMC.")]});}return null;};
const ppmc3=()=>{for(let t=0;t<40;t++){const a=pk([4,6,8,9,10,12,14,15,18,20]),b=pk([6,8,9,10,12,15,16,18,21,24]),c=pk([10,14,15,20,21,25,27,28,30]);if(new Set([a,b,c]).size<3)continue;
const l=(x,y)=>(x*y)/ g2(x,y),P=l(l(a,b),c);if(P===a*b*c||P>3000||[a,b,c].includes(P))continue;
return Qv("Calcule le PPMC de "+M(a)+", "+M(b)+" et "+M(c)+".",P,M(a+" = "+decT(a))+", "+M(b+" = "+decT(b))+", "+M(c+" = "+decT(c))+" : PPMC "+M("= "+decT(P)+" = "+D(P))+".",
{ctx:"ppmc3",guide:[GS("PPMC de "+M(a)+" et "+M(b)+" ?",l(a,b),M(l(a,b))+"."),GS("PPMC de ce nombre et de "+M(c)+" ?",P,M(D(P))+".")],traps:[TR(a*b*c,"Le produit est un multiple commun, pas le plus petit."),TR(l(a,b),"Il faut aussi un multiple de "+c+".")]});}return null;};
const pralines=()=>{const d=pk([12,16,18,20,24,30,36]),q=ri(400,2400),r=ri(1,d-1),N=d*q+r,ask=R.rand()<0.5;
return Qv("Un chocolatier a confectionné "+M(D(N))+" pralinés identiques. Il les range dans des boîtes de "+M(d)+". "+(ask?"Combien de pralinés restera-t-il hors des boîtes pleines ?":"Combien de boîtes pleines remplira-t-il ?"),ask?r:q,
"Division euclidienne : "+M(D(N)+" = "+d+" \\cdot "+D(q)+" + "+r)+" : "+M(D(q))+" boîtes pleines, "+M(r)+" pralinés restants.",{ctx:"pralines",
guide:[GS("Nombre de boîtes pleines (quotient) ?",q,M(D(q))+"."),GS("Pralinés restants (reste) ?",r,M(D(N)+" - "+d+" \\cdot "+D(q)+" = "+r)+"."),GS(ask?"Pralinés restants ?":"Boîtes pleines ?",ask?r:q,M(ask?r:D(q))+".")],
traps:ask?[TR(d-r,"C'est ce qu'il manque pour remplir une boîte de plus, pas ce qui reste.")]:[TR(q+1,"La dernière boîte n'est pas pleine.")]});};
const phares=()=>{for(let t=0;t<30;t++){const a=ri(6,20),b=ri(8,30);if(a===b||a%b===0||b%a===0)continue;const P=(a*b)/ g2(a,b);if(P===a*b&&R.rand()<0.6)continue;if(P>400)continue;
const[x,y]=pk([["Un phare émet un éclair toutes les "+a+" secondes, un autre toutes les "+b+" secondes. Ils viennent d'émettre un éclair en même temps.","Dans combien de secondes émettront-ils de nouveau un éclair ensemble ?"],["Deux feux de signalisation passent au vert, l'un toutes les "+a+" s, l'autre toutes les "+b+" s. Ils passent au vert ensemble à midi.","Dans combien de secondes passeront-ils de nouveau au vert en même temps ?"]]);
return Qv(x+" "+y,P,"Le premier instant commun est un multiple commun de "+M(a)+" et "+M(b)+", le plus petit : PPMC "+M("= "+P)+" s.",{ctx:"phares",guide:[GS("PGDC de "+M(a)+" et "+M(b)+" ?",g2(a,b),M(g2(a,b))+"."),GS("PPMC ?",P,M(a+" \\cdot "+b+" : "+g2(a,b)+" = "+P)+".")],traps:[TR(g2(a,b),"Se retrouver ensemble : un MULTIPLE commun (PPMC), pas un diviseur."),TR(a+b,"On ne les additionne pas : il faut un multiple des deux durées.")]});}return null;};
const bouquets=()=>{for(let t=0;t<30;t++){const[m,n]=pk(PR),g=ri(6,24),a=g*m,b=g*n,ask=pk(["nb","roses"]);
const v=ask==="nb"?g:m;
return Qv("Une fleuriste a "+M(a)+" roses et "+M(b)+" tulipes. Elle veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. "+(ask==="nb"?"Combien de bouquets ?":"Combien de roses y aura-t-il dans chaque bouquet ?"),v,
"Le nombre de bouquets divise "+M(a)+" et "+M(b)+" : c'est le PGDC "+M("= "+g)+". Chaque bouquet : "+M(a+" : "+g+" = "+m)+" roses et "+M(b+" : "+g+" = "+n)+" tulipes.",{ctx:"bouquets",
guide:[GS("Nombre de bouquets (PGDC de "+M(a)+" et "+M(b)+") ?",g,M(g)+"."),GS(ask==="nb"?"Nombre de bouquets ?":"Roses par bouquet ?",v,M(v)+".")],traps:[TR((a*b)/ g,"Partager en parts égales : un DIVISEUR commun (PGDC), pas un multiple."),TR(ask==="nb"?m:g,ask==="nb"?"C'est le nombre de roses par bouquet.":"C'est le nombre de bouquets.")]});}return null;};
const carrelage=()=>{for(let t=0;t<30;t++){const[m,n]=pk(PR),g=pk([15,20,25,30,40,45,50,60]),L=g*n,l=g*m;if(L>900)continue;const N=m*n;
return Qv("Une pièce rectangulaire mesure "+M(D(L))+" cm sur "+M(D(l))+" cm. On la pave avec des dalles carrées identiques, les plus grandes possible, sans découpe. Combien de dalles faut-il ?",N,
"Côté de la dalle = PGDC "+M("("+L+" \\,;\\, "+l+") = "+g)+" cm ; "+M(L+" : "+g+" = "+n)+" dalles sur la longueur, "+M(l+" : "+g+" = "+m)+" sur la largeur : "+M(n+" \\cdot "+m+" = "+N)+" dalles.",
{ctx:"carrelage",guide:[GS("Côté de la dalle (PGDC) en cm ?",g,M(g)+" cm."),GS("Dalles sur la longueur ?",n,M(n)+"."),GS("Nombre de dalles ?",N,M(N)+".")],traps:[TR(g,"C'est le côté d'une dalle ; on demande leur nombre."),TR(m+n,"Les dalles couvrent un rectangle : on multiplie.")]});}return null;};
const engrenage=()=>{for(let t=0;t<30;t++){const a=ri(12,30),b=ri(32,72);const P=(a*b)/ g2(a,b);if(P===a*b||P>1500||P/ a<3)continue;
return Qv("Deux roues dentées s'engrènent : la petite a "+M(a)+" dents, la grande "+M(b)+". Combien de tours la petite roue fait-elle, au minimum, avant que les deux roues reviennent ensemble à leur position de départ ?",P/ a,
"Il passe un même nombre de dents : un multiple de "+M(a)+" et de "+M(b)+", le plus petit, PPMC "+M("= "+P)+" ; la petite roue fait "+M(P+" : "+a+" = "+P/ a)+" tours.",{ctx:"engrenage",
guide:[GS("Nombre de dents qui passent (PPMC de "+M(a)+" et "+M(b)+") ?",P,M(P)+"."),GS("Tours de la petite roue ?",P/ a,M(P+" : "+a+" = "+P/ a)+".")],traps:[TR(P/ b,"C'est le nombre de tours de la GRANDE roue."),TR(b,"Après "+b+" tours, ça marche, mais ce n'est pas le minimum.")]});}return null;};
const resteKn=()=>{for(let t=0;t<30;t++){const d=ri(7,19),r=ri(2,d-1),k=ri(2,5),c=ri(1,9),v=(k*r+c)%d;if(k*r+c<d||v===0)continue;
return Qv("Dans la division euclidienne d'un entier "+M("n")+" par "+M(d)+", le reste est "+M(r)+". Quel est le reste de la division de "+M(k+"n + "+c)+" par "+M(d)+" ?",v,
M("n = "+d+"q + "+r)+", donc "+M(k+"n + "+c+" = "+k*d+"q + "+(k*r+c)+" = "+d+"("+k+"q + "+Math.floor((k*r+c)/ d)+") + "+v)+" ; comme "+M("0 \\le "+v+" < "+d)+", le reste est "+M(v)+".",
{ctx:"reste-kn",guide:[GS("Écris "+M("n = "+d+"q + "+r)+". Alors "+M(k+"n + "+c+" = "+k*d+"q + \\ldots")+" ?",k*r+c,M(k+" \\cdot "+r+" + "+c+" = "+(k*r+c))+"."),GS("Reste de "+M(k*r+c)+" dans la division par "+M(d)+" ?",v,M((k*r+c)+" = "+d+" \\cdot "+Math.floor((k*r+c)/ d)+" + "+v)+".")],
traps:[TR(k*r+c,"Ce nombre dépasse "+d+" : ce n'est pas encore un reste."),TR(k*r,"Il faut aussi ajouter "+c+".")]});}return null;};
add("arith",1,[pgdc,ppmc,diveucl,irred(false)]);
add("arith",2,[pgdcDecomp(false),pralines,irred(true),phares,ppmc3]);
add("arith",3,[pgdcDecomp(true),resteKn,bouquets,carrelage,engrenage]);
T12.arith=[["PGDC et PPMC (décomposition en facteurs premiers)",["pgdc","ppmc","pgdc-decomp","ppmc-decomp","ppmc3"]],["Division euclidienne (quotient, reste)",["div-eucl","pralines","reste-kn"]],["Fraction irréductible (simplifier par le PGDC)",["irred","irred-grand"]],["Problèmes de PGDC ou de PPMC",["phares","bouquets","carrelage","engrenage"]]];
C12L.arith=["PGDC, PPMC, division euclidienne, fraction irréductible","Décompositions, trois nombres, grandes fractions, problèmes","Reste de kn + c, problèmes de partage et d'engrenages"];


const decs=(p,q,n)=>{const out=[];let r=p%q;for(let i=0;i<n;i++){r*=10;out.push(Math.floor(r/ q));r%=q;}return out;};
const perLen=(p,q)=>{let r=p%q;const seen={};for(let i=0;i<200;i++){if(seen[r]!==undefined)return i-seen[r];seen[r]=i;r=(r*10)%q;}return 0;};
const OV=(s)=>"\\overline{"+s+"}";
const periode=()=>{for(let t=0;t<30;t++){const q=pk([7,11,13,21,27,33,37,41]),p=ri(1,q-1);if(g2(p,q)>1)continue;const L=perLen(p,q);if(L<2)continue;
return Qv("Combien de chiffres compte la période de l'écriture décimale de "+M("\\frac{"+p+"}{"+q+"}")+" ?",L,M("\\frac{"+p+"}{"+q+"} = 0{,}"+OV(decs(p,q,L).join("")))+" : la période compte "+M(L)+" chiffres.",{ctx:"periode",
guide:[GS("Les restes de la division de "+M(p)+" par "+M(q)+" reviennent : après combien de chiffres ?",L,"Les chiffres "+decs(p,q,L).join("")+" se répètent : "+M(L)+" chiffres.")],traps:[TR(q-1,"Au plus "+(q-1)+" restes possibles, mais la période peut être plus courte.")]});}return null;};
const chiffreN=(big)=>()=>{for(let t=0;t<30;t++){const q=pk([7,13,27,37,11]),p=ri(1,q-1);if(g2(p,q)>1)continue;const L=perLen(p,q);if(L<2)continue;const n=big?ri(100,999):ri(15,60),ds=decs(p,q,L),v=ds[(n-1)%L];if(n%L===0&&!big)continue;
return Qv("Quel est le "+M(n)+"e chiffre après la virgule dans l'écriture décimale de "+M("\\frac{"+p+"}{"+q+"}")+" ?",v,M("\\frac{"+p+"}{"+q+"} = 0{,}"+OV(ds.join("")))+" (période de "+L+" chiffres). "+M(n+" = "+L+" \\cdot "+Math.floor(n/ L)+" + "+(n%L))+(n%L===0?" : reste 0, c'est le dernier chiffre de la période, ":" : c'est le "+(n%L)+"e chiffre de la période, ")+M(v)+".",
{ctx:big?"chiffre-n2":"chiffre-n",shownOk:true,guide:[GS("Longueur de la période ?",L,M(L)+" chiffres : "+ds.join("")+"."),GS("Rang dans la période (de 1 à "+L+") ?",(n-1)%L+1,"Reste de la division de "+n+" par "+L+(n%L===0?" nul : dernier chiffre.":".")),GS("Chiffre ?",v,M(v)+".")],traps:[TR(ds[n%L],"Décalage d'un rang : le 1er chiffre après la virgule a le rang 1.")]});}return null;};
const perPur=()=>{for(let t=0;t<30;t++){const two=R.rand()<0.75,ab=two?ri(10,98):ri(1,8),den=two?99:9,f=F(ab,den);if(two&&ab%11===0)continue;if(f[1]===den&&two&&R.rand()<0.5)continue;
const s=two?String(ab).padStart(2,"0"):String(ab);
return Qv("Écris "+M("0{,"+"}"+OV(s))+" sous forme de fraction irréductible.",fv(f),M("x = 0{,}"+OV(s))+" ; "+M((two?"100":"10")+"x = "+s+"{,}"+OV(s))+" ; en soustrayant : "+M(den+"x = "+ab)+", "+M("x = \\frac{"+ab+"}{"+den+"}"+(f[1]!==den?" = "+fT(f):""))+".",
{ctx:"per-pur",canon:fC(f),guide:[GS("Par quelle puissance de 10 multiplier "+M("x = 0{,}"+OV(s))+" pour décaler une période ?",two?100:10,M(two?100:10)+"."),GS("Alors "+M((two?99:9)+"x")+" = ?",ab,M(ab)+"."),GS("Fraction irréductible ?",fv(f),M(fT(f))+".")],
traps:[TR(ab/(two?100:10),"C'est la valeur décimale limitée "+M("0{,}"+s)+" : les chiffres se répètent à l'infini."),TR(ab/(two?90:90),"Pour une période de "+(two?2:1)+" chiffre(s), on divise par "+den+".")]});}return null;};
const perMixte=()=>{for(let t=0;t<30;t++){const a=ri(1,9),b=ri(1,9);if(a===b)continue;const f=F(10*a+b-a,90);
return Qv("Écris "+M("0{,"+"}"+a+OV(b))+" sous forme de fraction irréductible.",fv(f),M("x = 0{,}"+a+OV(b))+" ; "+M("100x = "+a+b+"{,}"+OV(b))+" et "+M("10x = "+a+"{,}"+OV(b))+" ; "+M("90x = "+(10*a+b-a))+", "+M("x = \\frac{"+(10*a+b-a)+"}{90} = "+fT(f))+".",
{ctx:"per-mixte",canon:fC(f),guide:[GS(M("100x - 10x")+" = ?",10*a+b-a,M(a*10+b+" - "+a+" = "+(9*a+b))),GS("Fraction irréductible ?",fv(f),M(fT(f))+".")],traps:[TR((10*a+b)/ 99,"La période ne commence pas juste après la virgule : "+M("0{,}"+a+OV(b)+" \\ne 0{,}"+OV(String(a)+b))+"."),TR((10*a+b)/ 90,"On soustrait "+M("10x = "+a+"{,}"+OV(b))+" : le numérateur est "+(9*a+b)+".")]});}return null;};
const perEntier=()=>{for(let t=0;t<30;t++){const e=ri(1,4),ab=ri(10,98);if(ab%11===0)continue;const f=F(99*e+ab,99);if(f[1]===1)continue;
return Qv("Écris "+M(e+"{,"+"}"+OV(ab))+" sous forme de fraction irréductible.",fv(f),M(e+"{,}"+OV(ab)+" = "+e+" + \\frac{"+ab+"}{99} = \\frac{"+(99*e+ab)+"}{99}"+(f[1]!==99?" = "+fT(f):""))+".",
{ctx:"per-entier",canon:fC(f),guide:[GS(M("0{,}"+OV(ab))+" en fraction : numérateur sur 99 ?",ab,M("\\frac{"+ab+"}{99}")+"."),GS("Fraction irréductible du nombre entier ?",fv(f),M(fT(f))+".")],traps:[TR(e+ab/ 100,"Les chiffres "+ab+" se répètent à l'infini.")]});}return null;};
const calcPer=(lv)=>()=>{for(let t=0;t<30;t++){
if(lv===1){const a=ri(1,8),b=ri(1,8);if(a+b===9)continue;const v=F(a+b,9);
return Qv("Calcule "+M("0{,}"+OV(a)+" + 0{,}"+OV(b))+" et donne une fraction irréductible.",fv(v),M("\\frac{"+a+"}{9} + \\frac{"+b+"}{9} = "+fT(v))+".",{ctx:"calc-per",canon:fC(v),guide:[GS(M("0{,}"+OV(a))+" en fraction ?",a/ 9,M("\\frac{"+a+"}{9}")+"."),GS("Somme ?",fv(v),M(fT(v))+".")],traps:[TR((a+b)/ 10,M("0{,}"+OV(a))+" n'est pas "+M("0{,"+"}"+a)+".")]});}
if(lv===2){const a=ri(4,8),b=ri(1,5),c=ri(2,8),x=F(a,9),y=fm(F(b,9),F(c,9)),v=fs(x,y);if(v[0]<=0)continue;
return Qv("Calcule "+M("0{,}"+OV(a)+" - 0{,}"+OV(b)+" \\cdot 0{,}"+OV(c))+" et donne une fraction irréductible.",fv(v),M("\\frac{"+a+"}{9} - \\frac{"+b+"}{9} \\cdot \\frac{"+c+"}{9} = "+fT(x)+" - "+fT(y)+" = "+fT(v))+".",
{ctx:"calc-per2",canon:fC(v),guide:[GS("Produit "+M("0{,}"+OV(b)+" \\cdot 0{,}"+OV(c))+" ?",fv(y),M(fT(y))+"."),GS("Résultat ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fm(fs(F(a,9),F(b,9)),F(c,9))),"Priorité : la multiplication avant la soustraction.")]});}
const a=ri(1,8),b=ri(1,8),c=ri(2,8),e=ri(1,2),x=fa(F(a,9),F(9*e+b,9)),v=fd(x,F(c,9));if(a+b===9||v[1]>30)continue;
return Qv("Calcule "+M("\\left(0{,}"+OV(a)+" + "+e+"{,}"+OV(b)+"\\right) : 0{,}"+OV(c))+" et donne une fraction irréductible.",fv(v),M("\\left(\\frac{"+a+"}{9} + \\frac{"+(9*e+b)+"}{9}\\right) : \\frac{"+c+"}{9} = "+fT(x)+" \\cdot \\frac{9}{"+c+"} = "+fT(v))+".",
{ctx:"calc-per3",canon:fC(v),guide:[GS(M(e+"{,}"+OV(b))+" en fraction ?",(9*e+b)/ 9,M("\\frac{"+(9*e+b)+"}{9}")+"."),GS("Somme dans la parenthèse ?",fv(x),M(fT(x))+"."),GS("Résultat ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fd(fa(F(a,10),F(10*e+b,10)),F(c,10))),"Les chiffres se répètent à l'infini : "+M("0{,}"+OV(a)+" = \\frac{"+a+"}{9}")+".")]});}return null;};
const perMixte3=()=>{for(let t=0;t<30;t++){const e=ri(1,3),a=ri(1,9),bc=ri(10,98);if(bc%11===0)continue;const N=e*1000+a*100+bc-(e*10+a),f=F(N,990);if(f[1]===1)continue;
return Qv("Écris "+M(e+"{,"+"}"+a+OV(bc))+" sous forme de fraction irréductible.",fv(f),M("x = "+e+"{,}"+a+OV(bc))+" ; "+M("1000x = "+(e*1000+a*100+bc)+"{,}"+OV(bc))+" et "+M("10x = "+(e*10+a)+"{,}"+OV(bc))+" ; "+M("990x = "+N)+", "+M("x = \\frac{"+N+"}{990} = "+fT(f))+".",
{ctx:"per-mixte3",canon:fC(f),guide:[GS(M("1000x - 10x = 990x")+" = ?",N,M((e*1000+a*100+bc)+" - "+(e*10+a)+" = "+N)+"."),GS("Fraction irréductible ?",fv(f),M(fT(f))+".")],traps:[TR((e*1000+a*100+bc-e*10-a)/ 999,"La période commence au 2e chiffre après la virgule : on soustrait \\(10x\\), et \\(1000x - 10x = 990x\\).")]});}return null;};
const sommeChiffres=()=>{for(let t=0;t<30;t++){const q=pk([7,13,27,37]),p=ri(1,q-1);if(g2(p,q)>1)continue;const L=perLen(p,q),ds=decs(p,q,L),n=ri(3,9)*L+ri(1,L-1),S=decs(p,q,n).reduce((s,x)=>s+x,0),sp=ds.reduce((s,x)=>s+x,0),k=Math.floor(n/ L),rr=n%L;
return Qv("Calcule la somme des "+M(n)+" premiers chiffres après la virgule dans l'écriture décimale de "+M("\\frac{"+p+"}{"+q+"}")+".",S,
M("\\frac{"+p+"}{"+q+"} = 0{,}"+OV(ds.join("")))+" : période de "+L+" chiffres, de somme "+M(sp)+". "+M(n+" = "+L+" \\cdot "+k+" + "+rr)+" : "+M(k+" \\cdot "+sp+" + ("+ds.slice(0,rr).join(" + ")+") = "+S)+".",
{ctx:"somme-chiffres",guide:[GS("Somme des chiffres d'une période ?",sp,ds.join(" + ")+" = "+sp+"."),GS("Nombre de périodes complètes ?",k,M(n+" = "+L+" \\cdot "+k+" + "+rr)+"."),GS("Somme totale ?",S,M(S)+".")],traps:[TR(k*sp,"Il reste "+rr+" chiffre(s) après les périodes complètes."),TR((k+1)*sp,"La dernière période n'est pas complète.")]});}return null;};
const comparerPer=()=>{for(let t=0;t<30;t++){const a=ri(1,8),b=ri(1,9);if(a===b)continue;
const opts=[[M("0{,}"+OV(String(a)+b)),(10*a+b)/ 99],[M("0{,}"+a+OV(b)),(9*a+b)/ 90],[M("0{,}"+a+b),(10*a+b)/ 100],[M("0{,}"+OV(a)),a/ 9]];
const vs=opts.map((o)=>o[1]);if(new Set(vs.map(r6)).size<4)continue;const big=Math.max(...vs),k=vs.indexOf(big);
return choose("Lequel de ces nombres est le plus grand ?",opts.map((o,i)=>[o[0],i===k,"plus petit (compare chiffre à chiffre en écrivant les décimales)."]),opts[k][0]+" = "+D(Math.floor(big*1e5)/ 1e5)+"… est le plus grand (écris quelques décimales de chacun).",
{ctx:"comparer-per",guide:[GS("Troisième chiffre après la virgule de "+M("0{,}"+a+OV(b))+" ?",b,M("0{,}"+a+b+b+b+"\\ldots")+".")]});}return null;};
add("fracper",1,[periode,chiffreN(false),perPur,calcPer(1)]);
add("fracper",2,[chiffreN(true),perMixte,perEntier,calcPer(2)]);
add("fracper",3,[sommeChiffres,perMixte3,calcPer(3),comparerPer]);
T12.fracper=[["Fraction → écriture décimale (période, n-ième chiffre)",["periode","chiffre-n","chiffre-n2","somme-chiffres"]],["Nombre périodique → fraction irréductible",["per-pur","per-mixte","per-entier","per-mixte3"]],["Calculer avec des nombres périodiques",["calc-per","calc-per2","calc-per3"]],["Comparer des écritures périodiques",["comparer-per"]]];
C12L.fracper=["Période, n-ième chiffre, 0,ab… en fraction","Périodes qui ne commencent pas tout de suite, calculs","Somme de chiffres, a,b(cd) en fraction, comparer"];


const baseCommune=(hard)=>()=>{for(let t=0;t<40;t++){const B=pk([2,3]),a=R.nz(-4,5),b=R.nz(-3,3),c=R.nz(-3,3);
if(!hard){const E=a+2*b-3*c;if(Math.abs(E)>12||Math.abs(a)===1)continue;
return Qv("Écris "+M("\\frac{"+B+"^{"+a+"} \\cdot "+B*B+"^{"+b+"}}{"+B**3+"^{"+c+"}}")+" sous la forme d'une puissance de "+M(B)+". Quel est l'exposant ?",E,
M(B*B+" = "+B+"^2")+", "+M(B**3+" = "+B+"^3")+" : "+M("\\frac{"+B+"^{"+a+"} \\cdot "+B+"^{"+2*b+"}}{"+B+"^{"+3*c+"}} = "+B+"^{"+a+" + "+par(2*b)+" - "+par(3*c)+"} = "+B+"^{"+E+"}")+".",
{ctx:"base-commune",guide:[GS(M(B*B+"^{"+b+"}")+" = "+M(B+"^{?}"),2*b,M("("+B+"^2)^{"+b+"} = "+B+"^{"+2*b+"}")+"."),GS(M(B**3+"^{"+c+"}")+" = "+M(B+"^{?}"),3*c,M(B+"^{"+3*c+"}")+"."),GS("Exposant final ?",E,M(E)+".")],
traps:[TR(a+b-c,M(B*B)+" n'est pas "+M(B)+" : "+M(B*B+" = "+B+"^2")+"."),TR(a+2*b+3*c,"Diviser : on SOUSTRAIT l'exposant du dénominateur.")]});}
const E=a+4*b-2*c;if(Math.abs(E)>15||Math.abs(E)<2||Math.abs(a)===1||Math.abs(c)===1)continue;
return Qv("Écris "+M("\\frac{0{,}5^{"+-a+"} \\cdot 16^{"+b+"}}{\\left(\\frac{1}{4}\\right)^{"+-c+"}}")+" sous la forme d'une puissance de 2. Quel est l'exposant ?",E,
M("0{,}5 = 2^{-1}")+", "+M("16 = 2^4")+", "+M("\\frac{1}{4} = 2^{-2}")+" : "+M("\\frac{2^{"+a+"} \\cdot 2^{"+4*b+"}}{2^{"+2*c+"}} = 2^{"+E+"}")+".",
{ctx:"base-commune3",guide:[GS(M("0{,}5^{"+-a+"}")+" = "+M("2^{?}"),a,M("(2^{-1})^{"+-a+"} = 2^{"+a+"}")+"."),GS(M("\\left(\\frac{1}{4}\\right)^{"+-c+"}")+" = "+M("2^{?}"),2*c,M("(2^{-2})^{"+-c+"} = 2^{"+2*c+"}")+"."),GS("Exposant final ?",E,M(a+" + "+par(4*b)+" - "+par(2*c)+" = "+E)+".")],
traps:[TR(-a+4*b-2*c,M("0{,}5 = 2^{-1}")+" : l'exposant change de signe."),TR(a+4*b+2*c,"Diviser : on SOUSTRAIT l'exposant du dénominateur.")]});}return null;};


const QL=(q,A,B,sol,o)=>{const E="a^("+A+")*b^("+B+")",T="a^{"+A+"} b^{"+B+"}";
return{q,spec:{kind:"expr",expr:E,form:"reduced"},sol,guide:o.guide.concat([{ask:"Écris le résultat sous la forme "+M("a^{m} b^{n}")+" :",spec:{kind:"expr",expr:E,form:"reduced"},sol:M(T)+"."}]),traps:o.traps||[],ctx:o.ctx,co:[12],canon:T};};
const lettres=(quot)=>()=>{for(let t=0;t<40;t++){
if(!quot){const m=R.nz(-3,4),n=R.nz(-3,3),k=ri(2,3),p=R.nz(-5,4),q=R.nz(-4,5),A=m*k+p,B=n*k+q;if([m,n,p,q].includes(1)||A===0||B===0||Math.abs(A)===1||Math.abs(B)===1)continue;
return QL("Simplifie "+M("\\left(a^{"+m+"} b^{"+n+"}\\right)^{"+k+"} \\cdot a^{"+p+"} b^{"+q+"}")+" ("+M("a")+" et "+M("b")+" non nuls). Écris le résultat sous la forme "+M("a^{m} b^{n}")+" (exposants entiers, éventuellement négatifs).",A,B,
M("a^{"+m*k+"} b^{"+n*k+"} \\cdot a^{"+p+"} b^{"+q+"} = a^{"+A+"} b^{"+B+"}")+".",{ctx:"lettres",
guide:[GS("Exposant de "+M("a")+" dans "+M("\\left(a^{"+m+"}\\right)^{"+k+"}")+" ?",m*k,M(m+" \\cdot "+k+" = "+m*k)+"."),GS("Exposant de "+M("a")+" au total ?",A,M(m*k+" + "+par(p)+" = "+A)+"."),GS("Exposant de "+M("b")+" au total ?",B,M(n*k+" + "+par(q)+" = "+B)+".")],
traps:[{e:"a^("+(m+k+p)+")*b^("+(n+k+q)+")",m:"Puissance d'une puissance : on MULTIPLIE les exposants, "+M("\\left(a^{"+m+"}\\right)^{"+k+"} = a^{"+m*k+"}")+"."}]});}
const m=R.nz(-3,3),n=R.nz(-2,4),k=ri(2,3),p=R.nz(-3,4),q=R.nz(-3,3),A=m*k-p,B=n*k-q;if([m,n,p,q].includes(1)||A===0||B===0||Math.abs(A)===1||Math.abs(B)===1)continue;
return QL("Simplifie "+M("\\frac{\\left(a^{"+m+"} b^{"+n+"}\\right)^{"+k+"}}{a^{"+p+"} b^{"+q+"}}")+" ("+M("a")+" et "+M("b")+" non nuls). Écris le résultat sous la forme "+M("a^{m} b^{n}")+" (exposants entiers, éventuellement négatifs).",A,B,
M("\\frac{a^{"+m*k+"} b^{"+n*k+"}}{a^{"+p+"} b^{"+q+"}} = a^{"+m*k+" - "+par(p)+"} b^{"+n*k+" - "+par(q)+"} = a^{"+A+"} b^{"+B+"}")+".",{ctx:"lettres-quot",
guide:[GS("Exposant de "+M("a")+" au numérateur ?",m*k,M(m*k)+"."),GS("Exposant de "+M("a")+" après division ?",A,M(m*k+" - "+par(p)+" = "+A)+"."),GS("Exposant de "+M("b")+" après division ?",B,M(n*k+" - "+par(q)+" = "+B)+".")],
traps:[{e:"a^("+(m*k+p)+")*b^("+(n*k+q)+")",m:"Diviser par "+M("a^{"+p+"}")+" : on SOUSTRAIT son exposant."}]});}return null;};
const sommeEgale=()=>{const B=pk([2,3,5]),n=ri(5,30),k=B;
return Qv("Complète : "+M(Array(k).fill(B+"^{"+n+"}").join(" + ")+" = "+B+"^{\\square}")+". Quel est l'exposant ?",n+1,M(k+" \\cdot "+B+"^{"+n+"} = "+B+" \\cdot "+B+"^{"+n+"} = "+B+"^{"+(n+1)+"}")+".",
{ctx:"somme-egale",guide:[GS("Combien de termes "+M(B+"^{"+n+"}")+" ?",k,M(k)+", c'est-à-dire "+M(B)+"."),GS("Exposant ?",n+1,M(B+" \\cdot "+B+"^{"+n+"} = "+B+"^{"+(n+1)+"}")+".")],traps:[TR(n*k,"On additionne des puissances égales : "+k+" fois la même, pas une puissance de puissance."),TR(n,"La somme n'est pas égale à un seul terme.")]});};
const miseEnEvidence=()=>{const B=pk([2,3]),n=ri(5,40),a=ri(1,3),b=pk([-1,1]),c=ri(1,2),num=B**(a+c)+b*B**c,v=num;
return Qv("Calcule sans calculatrice : "+M("\\frac{"+B+"^{"+(n+a)+"} "+(b<0?"-":"+")+" "+B+"^{"+n+"}}{"+B+"^{"+(n-c)+"}}"),v,
"On met "+M(B+"^{"+n+"}")+" en évidence : "+M("\\frac{"+B+"^{"+n+"}("+B+"^{"+a+"} "+(b<0?"-":"+")+" 1)}{"+B+"^{"+(n-c)+"}} = "+B+"^{"+c+"} \\cdot "+(B**a+b)+" = "+v)+".",
{ctx:"mise-en-evidence",guide:[GS("Mets "+M(B+"^{"+n+"}")+" en évidence : "+M(B+"^{"+a+"} "+(b<0?"-":"+")+" 1")+" = ?",B**a+b,M(B**a+b)+"."),GS(M("\\frac{"+B+"^{"+n+"}}{"+B+"^{"+(n-c)+"}}")+" = ?",B**c,M(B+"^{"+c+"} = "+B**c)+"."),GS("Résultat ?",v,M(v)+".")],
traps:[TR(B**(a+c),"Tu as oublié un terme : le numérateur en a deux, et chacun se divise par "+M(B+"^{"+(n-c)+"}")+" (ou mets d'abord "+M(B+"^{"+n+"}")+" en évidence)."),TR(B**a+b,"Il reste "+M(B+"^{"+n+"} : "+B+"^{"+(n-c)+"} = "+B**c)+".")]});};
const inverseSomme=()=>{for(let t=0;t<30;t++){const a=ri(2,5),b=ri(2,6),e=pk([-1,-2]);if(a===b)continue;const s=fa(F(1,a),F(1,b)),v=fp(s,e);if(v[0]>400||v[1]>400)continue;
return Qv("Calcule "+M("\\left("+a+"^{-1} + "+b+"^{-1}\\right)^{"+e+"}")+" et donne une fraction irréductible.",fv(v),M(a+"^{-1} + "+b+"^{-1} = \\frac{1}{"+a+"} + \\frac{1}{"+b+"} = "+fT(s))+" ; "+M("\\left("+fT(s)+"\\right)^{"+e+"} = "+(e===-1?fT(F(s[1],s[0])):"\\left(\\frac{"+s[1]+"}{"+s[0]+"}\\right)^{2} = "+fT(v)))+".",
{ctx:"inverse-somme",canon:fC(v),guide:[GS("Somme "+M(a+"^{-1} + "+b+"^{-1}")+" ?",fv(s),M(fT(s))+"."),GS("Résultat ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fp(F(a+b,1),-e)),M("("+a+"^{-1} + "+b+"^{-1})^{-1} \\ne "+a+" + "+b)+" : calcule d'abord la somme."),TR(fv(fp(s,-e)),"Exposant négatif : on prend l'INVERSE.")]});}return null;};
add("puiss",1,[old("puiss",2,["dix","quotneg"]),old("puiss",2,["negexp"]),old("puiss",2,["astuce"]),old("puiss",2,["erreur"])]);
add("puiss",2,[old("puiss",3,["mix"]),baseCommune(false),old("puiss",3,["sommeneg","fracneg"]),old("puiss",3,["decomp"]),sommeEgale,lettres(false)]);
add("puiss",3,[baseCommune(true),lettres(true),miseEnEvidence,inverseSomme]);
T12.puiss=[["Propriétés : produit, quotient, puissance d'une puissance, même base",["dix","quotneg","erreur","mix","base-commune","base-commune3"]],["Exposants négatifs",["negexp","sommeneg","fracneg","inverse-somme"]],["Calculer astucieusement (décomposer, mettre en évidence)",["astuce","decomp","somme-egale","mise-en-evidence"]],["Puissances littérales",["lettres","lettres-quot"]]];
C12L.puiss=["Propriétés, exposants négatifs, calcul astucieux","Changer de base, sommes de puissances, lettres","Bases 0,5 et 1/4, quotients littéraux, mise en évidence"];


const sciT=(v)=>{const e=Math.floor(Math.log10(Math.abs(v))+1e-9),m=r6(v/ 10**e);return D(m)+" \\cdot 10^{"+e+"}";};
const sciC=(v)=>{const e=Math.floor(Math.log10(Math.abs(v))+1e-9),m=r6(v/ 10**e);return String(m).replace(".",",")+"*10^"+e;};
const produitSci=()=>{for(let t=0;t<30;t++){const a=pk([1.5,2,2.5,3,4,5,6,7.5,8]),b=pk([2,3,4,5,6,8,1.2]),m=R.nz(-9,9),n=R.nz(-9,9),v=a*b*10**(m+n);if(a*b===10||Math.abs(m+n)<2)continue;
return Qv("Calcule et donne le résultat en notation scientifique : "+M("("+D(a)+" \\cdot 10^{"+m+"}) \\cdot ("+D(b)+" \\cdot 10^{"+n+"})"),v,M(D(a)+" \\cdot "+D(b)+" = "+D(a*b))+" et "+M("10^{"+m+"} \\cdot 10^{"+n+"} = 10^{"+(m+n)+"}")+" : "+M(D(a*b)+" \\cdot 10^{"+(m+n)+"}"+(a*b>=10?" = "+sciT(v):""))+".",
{ctx:"produit",canon:sciC(v),guide:[GS("Produit des mantisses "+M(D(a)+" \\cdot "+D(b))+" ?",a*b,M(D(a*b))+"."),GS("Exposant de 10 du résultat final (notation scientifique) ?",Math.floor(Math.log10(v)+1e-9),M(sciT(v))+"."),GS("Résultat ?",v,M(sciT(v))+".")]});}return null;};
const quotSci=(hard)=>()=>{for(let t=0;t<40;t++){
if(!hard){const a=pk([3,4,6,8,9,12]),b=pk([2,5,1.5,4]),c=pk([2,3,4,6]),m=R.nz(-8,6),n=R.nz(-5,9),p=R.nz(-6,6),v=(a*b/ c)*10**(m+n-p);if(!Number.isInteger(a*b/ c*100)||Math.abs(m+n-p)<2)continue;
return Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : "+M("\\frac{("+D(a)+" \\cdot 10^{"+m+"}) \\cdot ("+D(b)+" \\cdot 10^{"+n+"})}{"+c+" \\cdot 10^{"+p+"}}"),v,
M("\\frac{"+D(a)+" \\cdot "+D(b)+"}{"+c+"} = "+D(a*b/ c))+" et "+M("10^{"+m+" + "+par(n)+" - "+par(p)+"} = 10^{"+(m+n-p)+"}")+" : "+M(sciT(v))+".",
{ctx:"quotient",canon:sciC(v),guide:[GS("Mantisses : "+M("\\frac{"+D(a)+" \\cdot "+D(b)+"}{"+c+"}")+" ?",a*b/ c,M(D(a*b/ c))+"."),GS("Exposant de 10 avant de rectifier ?",m+n-p,M(m+n-p)+"."),GS("Exposant final ?",Math.floor(Math.log10(v)+1e-9),M(sciT(v))+"."),GS("Résultat ?",v,M(sciT(v))+".")]});}
const a=pk([2,3,4,5,6]),m=R.nz(-5,4),b=pk([2,3,4,5,6]),n=R.nz(-6,6),c=pk([2,3,4,8]),p=R.nz(-8,5),mm=(a*a*b)/ c,v=mm*10**(2*m+n-p);if(!Number.isInteger(mm*100)||Math.abs(2*m+n-p)<2)continue;
return Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : "+M("\\frac{("+a+" \\cdot 10^{"+m+"})^{2} \\cdot "+b+" \\cdot 10^{"+n+"}}{"+c+" \\cdot 10^{"+p+"}}"),v,
M("("+a+" \\cdot 10^{"+m+"})^{2} = "+a*a+" \\cdot 10^{"+2*m+"}")+" ; mantisses "+M("\\frac{"+a*a+" \\cdot "+b+"}{"+c+"} = "+D(mm))+" ; exposant "+M(2*m+" + "+par(n)+" - "+par(p)+" = "+(2*m+n-p))+" : "+M(D(mm)+" \\cdot 10^{"+(2*m+n-p)+"} = "+sciT(v))+".",
{ctx:"calc-carre",canon:sciC(v),guide:[GS(M("("+a+" \\cdot 10^{"+m+"})^{2}")+" : exposant de 10 ?",2*m,M(2*m)+" (on multiplie les exposants)."),GS("Mantisse "+M("\\frac{"+a*a+" \\cdot "+b+"}{"+c+"}")+" ?",mm,M(D(mm))+"."),GS("Exposant final (notation scientifique) ?",Math.floor(Math.log10(v)+1e-9),M(sciT(v))+"."),GS("Résultat ?",v,M(sciT(v))+".")],
traps:[TR(a*b/ c*10**(2*m+n-p),"Le carré porte aussi sur "+a+" : "+M(a+"^2 = "+a*a)+".")]});}return null;};
const FOIS=[["Un globule rouge a un diamètre d'environ",7e-6,"m","un virus de la grippe, environ",1e-7,"m"],["La masse de la Terre vaut environ",5.97e24,"kg","celle de la Lune environ",7.35e22,"kg"],["Un cheveu a une épaisseur d'environ",8e-5,"m","une bactérie, environ",2e-6,"m"],["Le Soleil a un diamètre d'environ",1.39e9,"m","la Terre environ",1.27e7,"m"],["Un grain de sable fin mesure environ",2.5e-4,"m","un grain d'argile environ",2e-6,"m"],["La distance Terre–Soleil vaut environ",1.5e8,"km","la distance Terre–Lune environ",3.84e5,"km"]];
const foisPlus=()=>{const[a,x,u,b,y]=pk(FOIS),v=Math.round(x/ y);
return Qv(a+" "+M(sciT(x))+" "+u+", "+b+" "+M(sciT(y))+" "+u+". Combien de fois plus grand est le premier ? Arrondis à l'unité.",v,M("\\frac{"+sciT(x)+"}{"+sciT(y)+"} \\approx "+v)+" : environ "+M(D(v))+" fois.",
{ctx:"fois-plus",round:1,guide:[GS("Quotient des mantisses ?",r6(x/ 10**Math.floor(Math.log10(x)+1e-9)/(y/ 10**Math.floor(Math.log10(y)+1e-9))),"On divise les mantisses."),GS("Résultat arrondi à l'unité ?",v,M(v)+".",1)],traps:[TR(Math.round(y/ x*1e6)/ 1e6,"On divise le PLUS GRAND par le plus petit.")]});};
const lumiere=()=>{const[nom,d]=pk([["le Soleil",1.5e8],["Mars (au plus proche)",5.4e7],["Jupiter (au plus proche)",6.3e8],["la Lune",3.84e5],["Vénus (au plus proche)",4.2e7]]),c=3e5,v=d/ c,rd=v<10?0.1:1,vv=v<10?Math.round(v*10)/ 10:Math.round(v);
return Qv("La lumière parcourt environ "+M("3 \\cdot 10^{5}")+" km par seconde. La distance de la Terre "+aArt(nom)+" vaut environ "+M(sciT(d))+" km. Combien de secondes la lumière met-elle pour parcourir cette distance ? "+(v<10?"Arrondis au dixième.":"Arrondis à l'unité."),vv,
M("t = \\frac{d}{v} = \\frac{"+sciT(d)+"}{3 \\cdot 10^{5}} \\approx "+D(vv))+" s.",{ctx:"lumiere",round:rd,guide:[GS("Durée = distance ÷ vitesse, en secondes ?",vv,M(D(vv))+" s.",rd)],traps:[TR(Math.round(d/ 3e8*1000)/ 1000,"Distance en km et vitesse en km/s : pas de conversion en mètres.")]});};
const convVitesse=()=>{const[nom,x]=pk([["La lumière se déplace à environ",3e8],["Le son se propage dans l'air à environ",3.4e2],["La Terre tourne autour du Soleil à environ",3e4],["Un signal nerveux se propage à environ",1.2e2]]),v=x*3.6;
return Qv(nom+" "+M(sciT(x))+" m/s. Exprime cette vitesse en km/h, en notation scientifique.",v,M("1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}")+" : "+M(sciT(x)+" \\cdot 3{,}6 = "+sciT(v))+" km/h.",{ctx:"conv-vitesse",canon:sciC(v),guide:[GS("Combien de km/h pour 1 m/s ?",3.6,M("\\frac{3600}{1000} = 3{,}6")+"."),GS("Mantisse du résultat ?",r6(v/ 10**Math.floor(Math.log10(v)+1e-9)),M(sciT(v))+"."),GS("Résultat (km/h) ?",v,M(sciT(v))+" km/h.")],traps:[TR(x/ 3.6,"Des m/s aux km/h, on MULTIPLIE par 3,6.")]});};
add("sci",1,[old("sci",2,["renorm"]),old("sci",2,["comparer"]),old("sci",2,["mg","um","nm"]),produitSci]);
add("sci",2,[old("sci",3,["renorm-petit"]),old("sci",3,["somme"]),quotSci(false),old("sci",3,["km3","cm3","mm2"]),foisPlus]);
add("sci",3,[quotSci(true),lumiere,convVitesse,foisPlus]);
T12.sci=[["Écrire en notation scientifique",["renorm","renorm-petit"]],["Convertir des unités (longueurs, aires, volumes, vitesses)",["mg","um","nm","km3","cm3","mm2","conv-vitesse"]],["Calculer sans calculatrice (produit, quotient, somme, carré)",["produit","somme","quotient","calc-carre"]],["Comparer, combien de fois plus",["comparer","fois-plus"]],["Problèmes (vitesse de la lumière)",["lumiere"]]];
C12L.sci=["Écrire, comparer, convertir, produit","Quotients, sommes, volumes, rapports","Carrés, vitesse de la lumière, km/h"];


const devCarre=(hard)=>()=>{for(let t=0;t<40;t++){
if(!hard){const a=ri(2,6),b=pk([2,3,5,6,7]),s=pk([1,-1]),p=a*a+b,q=2*a*s;
return Qv("Développe et réduis "+M("("+a+(s>0?" + ":" - ")+"\\sqrt{"+b+"})^2")+" (valeur exacte).",p+q*Math.sqrt(b),M(a+"^2 "+(s>0?"+":"-")+" 2 \\cdot "+a+" \\cdot \\sqrt{"+b+"} + (\\sqrt{"+b+"})^2 = "+radT(p,q,b,1))+".",
{ctx:"dev-carre",radical:true,canon:radC(p,q,b,1),guide:[GS("Partie sans racine "+M(a+"^2 + (\\sqrt{"+b+"})^2")+" ?",p,M(a*a+" + "+b+" = "+p)+"."),GSR("Résultat ?",p+q*Math.sqrt(b),M(radT(p,q,b,1))+".")],
traps:[TR(a*a+b,"Identité remarquable : il manque le double produit "+M("2 \\cdot "+a+" \\cdot \\sqrt{"+b+"}")+"."),TR(a*a+q*Math.sqrt(b)+b*b,M("(\\sqrt{"+b+"})^2 = "+b)+".")]});}
const a=ri(2,4),b=pk([2,3,5]),c=ri(1,3),d=pk([2,3,6,10]),s=pk([1,-1]);if(b===d)continue;const[k,r]=sqf(b*d);if(r===1)continue;const p=a*a*b+c*c*d,q=2*a*c*k*s;
return Qv("Développe et réduis "+M("("+a+"\\sqrt{"+b+"}"+(s>0?" + ":" - ")+(c===1?"":c)+"\\sqrt{"+d+"})^2")+" (valeur exacte, racine simplifiée).",p+q*Math.sqrt(r),
M("("+a+"\\sqrt{"+b+"})^2 = "+a*a*b)+", "+M("("+(c===1?"":c)+"\\sqrt{"+d+"})^2 = "+c*c*d)+", double produit "+M((s>0?"":"-")+"2 \\cdot "+a+" \\cdot "+c+" \\sqrt{"+b*d+"} = "+rT(q,r))+" : "+M(radT(p,q,r,1))+".",
{ctx:"dev-carre2",radical:true,canon:radC(p,q,r,1),guide:[GS("Somme des deux carrés ?",p,M(a*a*b+" + "+c*c*d+" = "+p)+"."),GSR("Double produit (racine simplifiée) ?",q*Math.sqrt(r),M(rT(q,r))+"."),GSR("Résultat ?",p+q*Math.sqrt(r),M(radT(p,q,r,1))+".")],
traps:[TR(p,"Il manque le double produit."),TR(a*a*b+c*c*d+2*a*c*Math.sqrt(b*d)*-s,"Attention au signe du double produit.")]});}return null;};
const produitSomme=()=>{for(let t=0;t<30;t++){const a=ri(1,5),b=R.nz(-3,3),c=pk([2,3,5,7]),d=ri(1,5),e=R.nz(-3,3);const p=a*d+b*e*c,q=a*e+b*d;if(q===0||p===0||Math.abs(b)===1&&Math.abs(e)===1&&a===d)continue;
const tx=(x,y)=>"("+x+(y<0?" - ":" + ")+(Math.abs(y)===1?"":Math.abs(y))+"\\sqrt{"+c+"})";
return Qv("Développe et réduis "+M(tx(a,b)+tx(d,e))+" (valeur exacte).",p+q*Math.sqrt(c),M(a*d+(b*d<0?" - ":" + ")+rT(Math.abs(b*d),c)+(a*e<0?" - ":" + ")+rT(Math.abs(a*e),c)+(b*e*c<0?" - ":" + ")+Math.abs(b*e*c)+" = "+radT(p,q,c,1))+".",
{ctx:"produit-somme",radical:true,canon:radC(p,q,c,1),guide:[GS("Produit des deux racines "+M(rT(b,c)+" \\cdot "+rT(e,c))+" ?",b*e*c,M(b*e*c)+" (car "+M("\\sqrt{"+c+"}^2 = "+c)+")."),GS("Partie sans racine ?",p,M(a*d+" + "+par(b*e*c)+" = "+p)+"."),GSR("Résultat ?",p+q*Math.sqrt(c),M(radT(p,q,c,1))+".")],
traps:[TR(a*d+b*e*c,"Il manque les termes avec "+M("\\sqrt{"+c+"}")+"."),TR(a*d+b*e+q*Math.sqrt(c),M("\\sqrt{"+c+"} \\cdot \\sqrt{"+c+"} = "+c)+".")]});}return null;};
const hypExacte=()=>{for(let t=0;t<40;t++){const a=ri(1,4),b=pk([2,3,5,6]),c=ri(1,4),d=pk([2,3,5,7,10]);if(b===d)continue;const S=a*a*b+c*c*d,[k,r]=sqf(S);if(k===1||r===1)continue;
return Qv("Un triangle rectangle a des côtés de l'angle droit de "+M(rT(a,b))+" cm et "+M(rT(c,d))+" cm. Calcule l'hypoténuse, en valeur exacte simplifiée.",k*Math.sqrt(r),
M("h^2 = ("+rT(a,b)+")^2 + ("+rT(c,d)+")^2 = "+a*a*b+" + "+c*c*d+" = "+S)+", "+M("h = \\sqrt{"+S+"} = "+rT(k,r))+" cm.",{ctx:"hyp-exacte",radical:true,canon:k+"√"+r,
guide:[GS(M("("+rT(a,b)+")^2")+" = ?",a*a*b,M(a*a*b)+"."),GS(M("h^2")+" = ?",S,M(S)+"."),GSR("h (simplifiée) ?",k*Math.sqrt(r),M(rT(k,r))+" cm.")],traps:[TR(a*Math.sqrt(b)+c*Math.sqrt(d),"On n'additionne pas les longueurs : Pythagore additionne les CARRÉS."),TR(Math.sqrt(a*b+c*d),"Le coefficient devant la racine est aussi élevé au carré.")]});}return null;};
const aireConj=()=>{for(let t=0;t<30;t++){const a=ri(3,9),b=pk([2,3,5,6,7]);if(a*a<=b)continue;const A=a*a-b;
return Qv("Un rectangle mesure "+M("("+a+" + \\sqrt{"+b+"})")+" cm sur "+M("("+a+" - \\sqrt{"+b+"})")+" cm. Calcule son aire exacte (en cm²).",A,M("("+a+" + \\sqrt{"+b+"})("+a+" - \\sqrt{"+b+"}) = "+a+"^2 - (\\sqrt{"+b+"})^2 = "+a*a+" - "+b+" = "+A)+" cm².",
{ctx:"aire-conj",guide:[GS("Identité "+M("(x + y)(x - y) = x^2 - y^2")+" : "+M("(\\sqrt{"+b+"})^2")+" = ?",b,M(b)+"."),GS("Aire ?",A,M(A)+" cm².")],traps:[TR(a*a+b,"C'est une DIFFÉRENCE de carrés."),TR(a*a-b*b,M("(\\sqrt{"+b+"})^2 = "+b)+", pas "+b*b+".")]});}return null;};
const somme4=()=>{for(let t=0;t<40;t++){const b=pk([2,3,5]),ks=[ri(2,5),ri(2,5),ri(2,6),ri(1,4)],cs=[R.nz(-3,3),R.nz(-3,3),R.nz(-2,2),R.nz(-3,3)];const tot=ks.reduce((s,k,i)=>s+k*cs[i],0);if(tot===0||Math.abs(tot)===1||new Set(ks).size<4)continue;
const tx=ks.map((k,i)=>(i===0?(cs[i]<0?"-":""):cs[i]<0?" - ":" + ")+(Math.abs(cs[i])===1?"":Math.abs(cs[i]))+"\\sqrt{"+k*k*b+"}").join("");
return Qv("Écris "+M(tx)+" sous la forme "+M("a\\sqrt{b}")+", avec "+M("b")+" le plus petit possible.",tot*Math.sqrt(b),ks.map((k,i)=>M("\\sqrt{"+k*k*b+"} = "+rT(k,b))).join(", ")+" : "+M(ks.map((k,i)=>(i?(cs[i]*k<0?" - ":" + "):cs[i]*k<0?"-":"")+Math.abs(cs[i]*k)+"\\sqrt{"+b+"}").join("")+" = "+rT(tot,b))+".",
{ctx:"somme4",radical:true,canon:tot+"√"+b,guide:[GS("Extrais "+M("\\sqrt{"+ks[0]*ks[0]*b+"}")+" = "+M("a\\sqrt{"+b+"}")+" : a ?",ks[0],M(rT(ks[0],b))+"."),GS("Coefficient total devant "+M("\\sqrt{"+b+"}")+" ?",tot,M(tot)+"."),GSR("Résultat ?",tot*Math.sqrt(b),M(rT(tot,b))+".")],
traps:[TR(cs.reduce((s,c)=>s+c,0)*Math.sqrt(b),"Extrais d'abord chaque racine : les coefficients changent."),TR(Math.sqrt(ks.reduce((s,k,i)=>s+cs[i]*k*k*b,0)>0?ks.reduce((s,k,i)=>s+cs[i]*k*k*b,0):2),"On ne peut pas additionner sous la racine.")]});}return null;};
add("racprop",1,[old("racprop",2,["simplifier","extraire-grand"]),old("racprop",2,["quotient"]),old("racprop",3,["somme"]),old("racprop",2,["extraire-cubique","extraire-cubique-neg"]),old("racprop",2,["encadrer-cubique"])]);
add("racprop",2,[old("racprop",3,["somme-coef"]),old("racprop",3,["produit-radicaux","quotient-radicaux"]),devCarre(false),old("racprop",3,["hauteur","diag-carre"]),old("racprop",3,["carree-cubique","produit-cubique"])]);
add("racprop",3,[devCarre(true),produitSomme,hypExacte,aireConj,somme4]);
T12.racprop=[["Extraire et simplifier une racine, un quotient de racines",["simplifier","extraire-grand","quotient"]],["Sommes de radicaux",["somme","somme-coef","somme4"]],["Produits de radicaux, développer (identités, conjugués)",["produit-radicaux","quotient-radicaux","dev-carre","dev-carre2","produit-somme","aire-conj"]],["Racines cubiques",["extraire-cubique","extraire-cubique-neg","encadrer-cubique","carree-cubique","produit-cubique"]],["Longueurs exactes (Pythagore, figures)",["hauteur","diag-carre","hyp-exacte"]]];
C12L.racprop=["Extraire, quotients, sommes simples, racines cubiques","Sommes avec coefficients, produits, (a + √b)², longueurs","(a√b ± c√d)², produits de sommes, hypoténuse exacte"];


const rf=(lo,hi)=>{for(;;){const d=ri(2,hi),n=R.nz(lo,d*2);const x=F(n,d);if(x[1]>1)return x;}};
const etageeSimple=()=>{for(let t=0;t<30;t++){const a=F(ri(1,5),ri(2,7)),b=F(ri(1,5),ri(2,7));if(a[1]===1||b[1]===1||fv(a)>=1)continue;const N=fs([1,1],a),Dn=fa([1,1],b),v=fd(N,Dn);if(v[1]===1||v[1]>50)continue;
return Qv("Calcule et simplifie : "+M("\\dfrac{1 - "+fT(a)+"}{1 + "+fT(b)+"}")+" (fraction irréductible).",fv(v),M("1 - "+fT(a)+" = "+fT(N))+", "+M("1 + "+fT(b)+" = "+fT(Dn))+" : "+M(fT(N)+" : "+fT(Dn)+" = "+fT(N)+" \\cdot "+fT(F(Dn[1],Dn[0]))+" = "+fT(v))+".",
{ctx:"etagee-simple",canon:fC(v),guide:[GS("Numérateur "+M("1 - "+fT(a))+" ?",fv(N),M(fT(N))+"."),GS("Dénominateur "+M("1 + "+fT(b))+" ?",fv(Dn),M(fT(Dn))+"."),GS("Quotient ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fm(N,Dn)),"Diviser par une fraction : multiplier par son INVERSE.")]});}return null;};
const e11=()=>{for(let t=0;t<40;t++){const a=rf(1,6),b=rf(1,6),c=F(ri(1,5),pk([2,3,4,5,6,8]));if(c[1]===1)continue;const P=fs(a,b),Q=fa([1,1],c);if(P[0]===0||fv(P)>0&&R.rand()<0.6)continue;const v=fd(P,Q);if(v[1]>40||Math.abs(v[0])>40)continue;
return Qv("Calcule sans calculatrice et donne une fraction irréductible : "+M("\\left("+fT(a)+" - "+fP(b)+"\\right) : \\left(1 + "+fT(c)+"\\right)"),fv(v),
M(fT(a)+" - "+fP(b)+" = "+fT(P))+" ; "+M("1 + "+fT(c)+" = "+fT(Q))+" ; "+M(fP(P)+" : "+fT(Q)+" = "+fP(P)+" \\cdot "+fT(F(Q[1],Q[0]))+" = "+fT(v))+".",
{ctx:"quotient-parentheses",canon:fC(v),guide:[GS("Première parenthèse ?",fv(P),M(fT(P))+"."),GS("Deuxième parenthèse ?",fv(Q),M(fT(Q))+"."),GS("Quotient ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fm(P,Q)),"Diviser par "+M(fT(Q))+" : multiplier par "+M(fT(F(Q[1],Q[0])))+"."),TR(fv(fd(fa(a,b),Q)),"Attention au signe : "+M("- "+fP(b))+".")]});}return null;};
const puissFrac=(hard)=>()=>{for(let t=0;t<40;t++){const x=F(R.nz(-4,4),ri(2,5)),y=F(ri(1,4),ri(2,5)),z=F(ri(1,9),ri(2,9));if(x[1]===1||y[1]===1||z[1]===1||Math.abs(x[0])===x[1])continue;
const e=hard?-2:pk([-1,-2]),A=fp(x,e),B=fm(fp(y,2),z),v=hard?fd(fs(A,B),fa([1,1],F(1,ri(2,5)))):fs(A,B);if(Math.abs(v[0])>99||v[1]>60||v[0]===0)continue;
if(!hard)return Qv("Calcule et donne une fraction irréductible : "+M("\\left("+fT(x)+"\\right)^{"+e+"} - \\left("+fT(y)+"\\right)^{2} \\cdot "+fT(z)),fv(v),
M("\\left("+fT(x)+"\\right)^{"+e+"} = "+fT(A))+" (inverse"+(e===-2?" au carré":"")+") ; "+M("\\left("+fT(y)+"\\right)^{2} \\cdot "+fT(z)+" = "+fT(B))+" ; "+M(fT(A)+" - "+fP(B)+" = "+fT(v))+".",
{ctx:"puiss-frac",canon:fC(v),guide:[GS(M("\\left("+fT(x)+"\\right)^{"+e+"}")+" = ?",fv(A),M(fT(A))+"."),GS("Produit ?",fv(B),M(fT(B))+"."),GS("Différence ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fs(fp(x,-e),B)),"Exposant négatif : on prend l'INVERSE de la fraction."),TR(fv(fs(fm(x,F(e,1)),B)),"Une puissance n'est pas un produit par l'exposant.")]});
const dd=fa([1,1],F(1,3)),vv=fd(fs(A,B),dd);if(Math.abs(vv[0])>99||vv[1]>60)continue;
return Qv("Calcule et donne une fraction irréductible : "+M("\\left[\\left("+fT(x)+"\\right)^{-2} - \\left("+fT(y)+"\\right)^{2} \\cdot "+fT(z)+"\\right] : \\left(1 + \\frac{1}{3}\\right)"),fv(vv),
M("\\left("+fT(x)+"\\right)^{-2} = "+fT(A))+" ; "+M("\\left("+fT(y)+"\\right)^{2} \\cdot "+fT(z)+" = "+fT(B))+" ; crochet "+M("= "+fT(fs(A,B)))+" ; "+M(fP(fs(A,B))+" : \\frac{4}{3} = "+fT(vv))+".",
{ctx:"puiss-frac3",canon:fC(vv),guide:[GS(M("\\left("+fT(x)+"\\right)^{-2}")+" = ?",fv(A),M(fT(A))+"."),GS("Crochet ?",fv(fs(A,B)),M(fT(fs(A,B)))+"."),GS("Résultat ?",fv(vv),M(fT(vv))+".")],traps:[TR(fv(fd(fs(fp(x,2),B),dd)),"Exposant −2 : l'INVERSE au carré."),TR(fv(fm(fs(A,B),dd)),"Diviser par 4/3 : multiplier par 3/4.")]});}return null;};
const etageeDouble=()=>{for(let t=0;t<30;t++){const a=ri(2,5),b=ri(2,6),c=ri(1,4);const in1=fa([1,1],F(1,b)),in2=fs([a,1],fd([1,1],in1)),v=fd([c,1],in2);if(in2[0]===0||v[1]===1||v[1]>60||Math.abs(v[0])>99)continue;
return Qv("Calcule et donne une fraction irréductible : "+M("\\dfrac{"+c+"}{"+a+" - \\dfrac{1}{1 + \\frac{1}{"+b+"}}}"),fv(v),
M("1 + \\frac{1}{"+b+"} = "+fT(in1))+" ; "+M("\\frac{1}{"+fT(in1)+"} = "+fT(F(in1[1],in1[0])))+" ; "+M(a+" - "+fT(F(in1[1],in1[0]))+" = "+fT(in2))+" ; "+M(c+" : "+fP(in2)+" = "+fT(v))+".",
{ctx:"etagee-double",canon:fC(v),guide:[GS("Étage le plus bas "+M("1 + \\frac{1}{"+b+"}")+" ?",fv(in1),M(fT(in1))+"."),GS("Son inverse ?",in1[1]/ in1[0],M(fT(F(in1[1],in1[0])))+"."),GS("Dénominateur "+M(a+" - \\ldots")+" ?",fv(in2),M(fT(in2))+"."),GS("Résultat ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fd([c,1],fs([a,1],in1))),"Il faut l'INVERSE de "+M(fT(in1))+".")]});}return null;};
const longue=()=>{for(let t=0;t<40;t++){const x=F(-ri(1,4),ri(2,5)),y=F(ri(1,7),ri(2,8)),u=F(ri(1,4),ri(2,5)),w=F(ri(1,5),ri(2,6));if([x,y,u,w].some((f)=>f[1]===1))continue;
const A=fs(fp(x,2),y),Bq=fs([1,1],fm(u,w));if(A[0]===0||Bq[0]===0)continue;const v=fd(A,Bq);if(v[1]>60||Math.abs(v[0])>99||v[1]===1)continue;
return Qv("Calcule sans calculatrice et donne une fraction irréductible : "+M("\\left[\\left("+fT(x)+"\\right)^{2} - "+fT(y)+"\\right] : \\left(1 - "+fT(u)+" \\cdot "+fT(w)+"\\right)"),fv(v),
M("\\left("+fT(x)+"\\right)^{2} = "+fT(fp(x,2)))+" ; crochet "+M("= "+fT(A))+" ; parenthèse "+M("1 - "+fT(fm(u,w))+" = "+fT(Bq))+" ; "+M(fP(A)+" : "+fP(Bq)+" = "+fT(v))+".",
{ctx:"longue",canon:fC(v),guide:[GS("Crochet ?",fv(A),M(fT(fp(x,2))+" - "+fT(y)+" = "+fT(A))+"."),GS("Parenthèse (priorité : le produit d'abord) ?",fv(Bq),M(fT(Bq))+"."),GS("Quotient ?",fv(v),M(fT(v))+".")],traps:[TR(fv(fd(fs(fm(x,[-1,1]),y),Bq)),M("\\left("+fT(x)+"\\right)^{2}")+" est positif."),TR(fv(fd(A,fm(fs([1,1],u),w))),"Priorité : la multiplication avant la soustraction.")]});}return null;};
const heritage=()=>{for(let t=0;t<40;t++){const a=F(1,ri(3,5)),b=F(ri(1,2),ri(3,5));if(b[1]===1||fv(b)>=1)continue;const rest=fm(fs([1,1],a),fs([1,1],b)),X=ri(4,30)*1000;const T=X/ fv(rest);if(!Number.isInteger(T)||T>300000)continue;
return Qv("Un héritage est partagé entre trois personnes. La première reçoit "+M(fT(a))+" de l'héritage, la deuxième "+M(fT(b))+" de ce qui reste, la troisième le reste, soit "+M(D(X))+" CHF. Quel est le montant de l'héritage (en CHF) ?",T,
"Après la première : "+M("1 - "+fT(a)+" = "+fT(fs([1,1],a)))+" ; la troisième reçoit "+M(fT(fs([1,1],b))+" \\cdot "+fT(fs([1,1],a))+" = "+fT(rest))+" de l'héritage. Héritage : "+M(D(X)+" : "+fT(rest)+" = "+D(T))+" CHF.",
{ctx:"heritage",guide:[GS("Fraction de l'héritage qui reste après la première ?",fv(fs([1,1],a)),M(fT(fs([1,1],a)))+"."),GS("Fraction de l'héritage reçue par la troisième ?",fv(rest),M(fT(rest))+"."),GS("Héritage (CHF) ?",T,M(D(T))+" CHF.")],traps:[TR(Math.round(X/ fv(fs(fs([1,1],a),b))),"La deuxième reçoit "+fT(b)+" du RESTE, pas de l'héritage.")]});}return null;};
add("fracops",1,[old("fracops",2,["priorite"]),old("fracops",2,["parenthese"]),old("fracops",3,["carre"]),etageeSimple]);
add("fracops",2,[e11,old("fracops",3,["fraction-etagee"]),puissFrac(false),old("fracops",3,["reservoir"]),old("fracops",2,["div-entier"])]);
add("fracops",3,[longue,etageeDouble,puissFrac(true),heritage]);
T12.fracops=[["Priorités et parenthèses avec des fractions",["priorite","parenthese","div-entier","quotient-parentheses","longue"]],["Fractions étagées",["etagee-simple","fraction-etagee","etagee-double"]],["Puissances de fractions (exposants négatifs)",["carre","puiss-frac","puiss-frac3"]],["Problèmes (fraction d'un reste)",["reservoir","heritage"]]];
C12L.fracops=["Priorités, parenthèses, carrés, fraction étagée simple","Quotients de parenthèses, exposants négatifs, problèmes","Longs calculs, fractions à deux étages, héritage"];


const coefDen=(ctx)=>()=>{for(let t=0;t<30;t++){const b=ri(2,6),c=pk([2,3,5,6,7]),a=ri(2,30);const g=g2(a,b*c);if(g===a||a%c===0&&a/ c%b===0)continue;const p=a/ g,d=b*c/ g;
const tx=(d===1?rT(p,c):"\\frac{"+rT(p,c)+"}{"+d+"}"),val=a/(b*Math.sqrt(c));
if(ctx==="coef-den")return Qv("Rends rationnel le dénominateur : "+M("\\frac{"+a+"}{"+b+"\\sqrt{"+c+"}}")+" (valeur exacte simplifiée).",val,M("\\frac{"+a+"}{"+b+"\\sqrt{"+c+"}} \\cdot \\frac{\\sqrt{"+c+"}}{\\sqrt{"+c+"}} = \\frac{"+a+"\\sqrt{"+c+"}}{"+b*c+"} = "+tx)+".",
{ctx,radical:true,canon:(d===1?p+"√"+c:p+"√"+c+"/"+d),guide:[GS("Dénominateur après multiplication par "+M("\\sqrt{"+c+"}")+" ?",b*c,M(b+" \\cdot "+c+" = "+b*c)+"."),GSR("Résultat simplifié ?",val,M(tx)+".")],traps:[TR(a*Math.sqrt(c)/ b,M("\\sqrt{"+c+"} \\cdot \\sqrt{"+c+"} = "+c)+" : le dénominateur devient "+b*c+".")]});
const A=a*pk([2,3]);const g3=g2(A,b*c),p3=A/ g3,d3=b*c/ g3,val3=A/(b*Math.sqrt(c)),tx3=d3===1?rT(p3,c):"\\frac{"+rT(p3,c)+"}{"+d3+"}";
return Qv("Un rectangle a une aire de "+M(A)+" cm² et une longueur de "+M(b+"\\sqrt{"+c+"}")+" cm. Calcule sa largeur, en valeur exacte, sans racine au dénominateur.",val3,M("\\ell = \\frac{"+A+"}{"+b+"\\sqrt{"+c+"}} = \\frac{"+A+"\\sqrt{"+c+"}}{"+b*c+"} = "+tx3)+" cm.",
{ctx,radical:true,canon:(d3===1?p3+"√"+c:p3+"√"+c+"/"+d3),guide:[GS("Largeur = aire ÷ longueur ; dénominateur après multiplication par "+M("\\sqrt{"+c+"}")+" ?",b*c,M(b*c)+"."),GSR("Largeur ?",val3,M(tx3)+" cm.")],traps:[TR(A*b*Math.sqrt(c),"Largeur = aire DIVISÉE par la longueur.")]});}return null;};
const conjSimple=()=>{for(let t=0;t<30;t++){const b=ri(1,4),a=b*b+1,s=pk([1,-1]);const val=1/(Math.sqrt(a)-s*b),res=Math.sqrt(a)+s*b;
return Qv("Rends rationnel le dénominateur de "+M("\\frac{1}{\\sqrt{"+a+"} "+(s>0?"-":"+")+" "+b+"}")+" (valeur exacte).",val,"On multiplie par le conjugué "+M("\\sqrt{"+a+"} "+(s>0?"+":"-")+" "+b)+" : dénominateur "+M("(\\sqrt{"+a+"})^2 - "+b+"^2 = "+a+" - "+b*b+" = 1")+", donc "+M("\\sqrt{"+a+"} "+(s>0?"+":"-")+" "+b)+".",
{ctx:"conj-simple",radical:true,canon:"√"+a+(s>0?"+":"-")+b,guide:[GS("Dénominateur après multiplication par le conjugué ?",1,M(a+" - "+b*b+" = 1")+"."),GSR("Résultat ?",res,M("\\sqrt{"+a+"} "+(s>0?"+":"-")+" "+b)+".")],traps:[TR(Math.sqrt(a)-s*b,"On multiplie par le CONJUGUÉ : le signe change.")]});}return null;};
const conjCoef=()=>{for(let t=0;t<40;t++){const a=ri(2,6),b=pk([2,3,5,6,7,10,11]),d=a*a-b;if(d===0||Math.abs(d)>12)continue;const k=Math.abs(d)*ri(1,3),s=pk([1,-1]);const val=k/(a-s*Math.sqrt(b)),p=k*a,q=k*s;
return Qv("Rends rationnel le dénominateur et simplifie : "+M("\\frac{"+k+"}{"+a+(s>0?" - ":" + ")+"\\sqrt{"+b+"}}")+" (valeur exacte).",val,
"Conjugué "+M(a+(s>0?" + ":" - ")+"\\sqrt{"+b+"}")+" : "+M("\\frac{"+k+"("+a+(s>0?" + ":" - ")+"\\sqrt{"+b+"})}{"+a*a+" - "+b+"} = \\frac{"+k+"("+a+(s>0?" + ":" - ")+"\\sqrt{"+b+"})}{"+d+"} = "+radT(p,q,b,d))+".",
{ctx:"conj-coef",radical:true,canon:radC(p,q,b,d),guide:[GS("Dénominateur "+M("("+a+")^2 - (\\sqrt{"+b+"})^2")+" ?",d,M(a*a+" - "+b+" = "+d)+"."),GSR("Résultat simplifié ?",val,M(radT(p,q,b,d))+".")],traps:[TR(k*(a+s*Math.sqrt(b))/(a*a+b),M("(x - y)(x + y) = x^2 - y^2")+" : on SOUSTRAIT."),TR(k*(a-s*Math.sqrt(b))/ d,"On multiplie par le CONJUGUÉ (signe opposé).")]});}return null;};
const inverseSommeRad=()=>{for(let t=0;t<30;t++){const a=pk([3,5,6,7,10,11]),b=pk([2,3,5,6]);if(a<=b)continue;const d=a-b,val=1/(Math.sqrt(a)+Math.sqrt(b))+1/(Math.sqrt(a)-Math.sqrt(b));
return Qv("Calcule et simplifie "+M("\\frac{1}{\\sqrt{"+a+"} + \\sqrt{"+b+"}} + \\frac{1}{\\sqrt{"+a+"} - \\sqrt{"+b+"}}")+" (valeur exacte, sans racine au dénominateur).",val,
"Dénominateur commun "+M("(\\sqrt{"+a+"})^2 - (\\sqrt{"+b+"})^2 = "+d)+" ; numérateur "+M("(\\sqrt{"+a+"} - \\sqrt{"+b+"}) + (\\sqrt{"+a+"} + \\sqrt{"+b+"}) = 2\\sqrt{"+a+"}")+" : "+M(radT(0,2,a,d))+".",
{ctx:"inverse-somme-rad",radical:true,canon:radC(0,2,a,d),guide:[GS("Dénominateur commun ?",d,M(a+" - "+b+" = "+d)+"."),GSR("Numérateur ?",2*Math.sqrt(a),M("2\\sqrt{"+a+"}")+" (les "+M("\\sqrt{"+b+"}")+" s'annulent)."),GSR("Résultat ?",val,M(radT(0,2,a,d))+".")],traps:[TR(2*Math.sqrt(b)/ d,"Ce sont les "+M("\\sqrt{"+b+"}")+" qui s'annulent.")]});}return null;};
const conjRacines=()=>{for(let t=0;t<30;t++){const a=pk([3,5,6,7,10]),b=pk([2,3,5]);if(a<=b)continue;const[k,r]=sqf(a*b);if(r===1)continue;const d=a-b,val=(Math.sqrt(a)+Math.sqrt(b))/(Math.sqrt(a)-Math.sqrt(b)),p=a+b,q=2*k;
return Qv("Rends rationnel le dénominateur de "+M("\\frac{\\sqrt{"+a+"} + \\sqrt{"+b+"}}{\\sqrt{"+a+"} - \\sqrt{"+b+"}}")+" et simplifie (valeur exacte).",val,
"On multiplie par "+M("\\sqrt{"+a+"} + \\sqrt{"+b+"}")+" : numérateur "+M("(\\sqrt{"+a+"} + \\sqrt{"+b+"})^2 = "+a+" + "+b+" + 2\\sqrt{"+a*b+"} = "+radT(p,q,r,1))+", dénominateur "+M(a+" - "+b+" = "+d)+" : "+M(radT(p,q,r,d))+".",
{ctx:"conj-racines",radical:true,canon:radC(p,q,r,d),guide:[GS("Dénominateur ?",d,M(d)+"."),GSR("Numérateur développé ?",p+q*Math.sqrt(r),M(radT(p,q,r,1))+"."),GSR("Résultat ?",val,M(radT(p,q,r,d))+".")],traps:[TR((a+b)/ d,"Le carré d'une somme a un double produit "+M("2\\sqrt{"+a*b+"}")+".")]});}return null;};
add("ratden",1,[old("ratden",1,["simple","fraction"]),coefDen("coef-den"),old("ratden",1,["carre"]),conjSimple]);
add("ratden",2,[old("ratden",2,["rectangle"]),old("ratden",2,["conjugue"]),conjCoef,old("ratden",2,["somme"])]);
add("ratden",3,[old("ratden",3,["simplifier"]),old("ratden",3,["somme-conj"]),inverseSommeRad,conjRacines,coefDen("largeur-exacte")]);
T12.ratden=[["Dénominateur a√b (multiplier par √b)",["simple","fraction","coef-den","rectangle","largeur-exacte"]],["Dénominateur a ± √b (multiplier par le conjugué)",["conj-simple","conjugue","conj-coef","conj-racines","somme-conj"]],["Calculer avec des quotients de radicaux (carrés, sommes)",["carre","somme","simplifier","inverse-somme-rad"]]];
C12L.ratden=["Dénominateur √m ou a√m, conjugué simple","Conjugué avec coefficient, longueurs, sommes","Sommes de conjugués, (√a + √b)/(√a − √b), largeur exacte"];


globalThis.NO12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>NO12(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};


const getter=(O,id,v12)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C12L[id]);}
})();

