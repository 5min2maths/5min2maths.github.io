



(function(){
if(typeof VARX==="undefined"||typeof solsetSpec==="undefined"||typeof signSet==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],ri=(a,b)=>R.int(a,b),nz=(a,b)=>R.nz(a,b);
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const r9=(v)=>Math.round(v*1e9)/ 1e9,rT=(v)=>ratT(v),sg=(b)=>(b>0?" + "+b:b<0?" - "+-b:"");
const Cn=(n,k)=>{let r=1;for(let i=0;i<k;i++)r=(r*(n-i))/(i+1);return Math.round(r);};
const TR=(v,m)=>({v,m}),TP=(vals,m)=>({spec:{kind:"pair",values:vals.map(r9)},m});
const Qv=(q,value,sol,o)=>({q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:(o.traps||[]).filter((t)=>isFinite(t.v)&&Math.abs(t.v-value)>(o.round||1e-9)),ctx:o.ctx});
const QPv=(q,vals,sol,o)=>({q,spec:{kind:"pair",values:vals.map(r9)},sol,guide:o.guide,canon:vals.map(rT).join(" ; ").replace(/\\frac\{(\d+)\}\{(\d+)\}/g,"$1/$2"),traps:(o.traps||[]).filter((t)=>t.spec.values.some((x,i)=>Math.abs(x-r9(vals[i]))>1e-9)),ctx:o.ctx});
const GS=(ask,v,sol,round)=>({ask,spec:Object.assign({kind:"value",value:v},round?{round}:{}),sol});
const GP=(ask,vals,sol)=>({ask,spec:{kind:"pair",values:vals.map(r9)},sol});


const reg=(G,MA2)=>{for(const[id,lvs]of Object.entries(MA2))for(const[lv,fns]of Object.entries(lvs)){
VARX[id]=VARX[id]||{};const base=(VARX[id][lv]||[]).find((f)=>f.co&&f.co.includes(G)&&f.only);
const f=()=>{if(base&&R.rand()<0.5)return base();for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q)return Object.assign(q,{co:[G],ma2:true});}return base?base():GEN[id](+lv);};
f.co=[G];f.ma2=true;if(base)f.only=true;VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
globalThis.MA2_FORMES=Object.assign(globalThis.MA2_FORMES||{},{[G]:Object.keys(MA2)});};
const pT=(cs)=>{const d=cs.length-1;let s="";cs.forEach((c,i)=>{const e=d-i;if(!c)return;const a=Math.abs(c),co=a===1&&e?"":String(a);s+=(s?(c<0?" - ":" + "):c<0?"-":"")+co+(e?"x"+(e>1?"^"+e:""):"");});return s||"0";};
const OPT={"<":"<","<=":"\\le",">":">",">=":"\\ge"};

const ineqDegre3=()=>{for(let t=0;t<60;t++){const r1=nz(-3,3),r2=nz(-4,4),r3=nz(-7,7)/ 2;if(Number.isInteger(r3)||r1===r2)continue;
const s1=r1+r2+r3,s2=r1*r2+r1*r3+r2*r3,s3=r1*r2*r3,cs=[2,-2*s1,2*s2,-2*s3].map(r9);if(cs.some((c)=>!Number.isInteger(c))||!cs[1]||!cs[3])continue;
const op=pk(Object.keys(OPT)),f=(x)=>2*(x-r1)*(x-r2)*(x-r3),ivs=signSet(f,[r1,r2,r3],[],op),fx=(r)=>(r>0?"x - "+rT(r):"x + "+rT(-r));
return{q:"Résous "+M(pT(cs)+" "+OPT[op]+" 0")+" (sans calculatrice : une racine est un entier entre −3 et 3).",spec:solsetSpec(ivs),canon:SolSet.show(ivs,false),ctx:"racine-evidente",
sol:M("P("+r1+") = 0")+" : on divise par "+M("("+fx(r1)+")")+" (Horner), puis le trinôme : "+M("P(x) = 2("+fx(r1)+")("+fx(r2)+")("+fx(r3)+")")+". Tableau des signes : "+M("S = "+SolSet.show(ivs))+".",
guide:[GS("Racine entière (essaie les diviseurs du terme constant) ?",r1,M("P("+r1+") = 0")+"."),{ask:"Les trois racines ?",spec:{kind:"set",values:[r1,r2,r3]},sol:M(r1)+", "+M(rT(r2))+" et "+M(rT(r3))+"."},{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet((x)=>-f(x),[r1,r2,r3],[],op)),m:"Coefficient dominant positif : le signe est celui de "+M("x^3")+" à droite de la plus grande racine."}]};}return null;};

const conjZero=()=>{const a=pk([1,2,3]),k=ri(1,5),plus=R.rand()<0.5,v=k/(2*a),sq="\\sqrt{"+a*a+(plus?" + ":" - ")+(k===1?"":k)+"x^2}";
return Qv("Calcule "+M("\\lim_{x \\to 0} \\frac{"+(plus?sq+" - "+a:a+" - "+sq)+"}{x^2}")+" (valeur exacte).",v,
"Forme "+M("\\frac{0}{0}")+" : on multiplie par la conjuguée "+M(sq+" + "+a)+". Numérateur "+M((k===1?"":k)+"x^2")+", donc "+M("\\frac{"+k+"}{"+sq+" + "+a+"} \\to \\frac{"+k+"}{"+2*a+"} = "+rT(v))+".",
{ctx:"conjuguee",guide:[GS("Après multiplication par la conjuguée, le numérateur vaut "+M("c \\cdot x^2")+" : que vaut "+M("c")+" ?",k,M("("+a*a+(plus?" + ":" - ")+k+"x^2) - "+a*a)+(plus?"":" au signe près")+" : "+M(k)+"."),GS("Limite en 0 du dénominateur restant "+M(sq+" + "+a)+" ?",2*a,M(2*a)+"."),GS("Limite ?",v,M(rT(v))+".")],
traps:[TR(k/ a,"La conjuguée donne "+M(sq+" + "+a)+", qui tend vers "+M(2*a)+", pas "+M(a)+"."),TR(-v,"Vérifie le signe : "+(plus?M(sq+" - "+a)+" est positif près de 0.":M(a+" - "+sq)+" est positif près de 0.")),TR(0,"Ce n'est pas 0 : la forme 0/0 se lève avec la conjuguée.")]});};

const conjInfini=()=>{const a=pk([1,2,3]),b=nz(-9,9),c=R.rand()<0.5?ri(1,9):nz(-9,9),inv=R.rand()<0.5,v=(inv?-b:b)/(2*a);if(b*b===4*a*a*c)return null;
const sqx="\\sqrt{"+(a*a===1?"":a*a)+"x^2 "+(b>0?"+ ":"- ")+(Math.abs(b)===1?"":Math.abs(b))+"x"+sg(c)+"}",ax=(a===1?"":a)+"x";
return Qv("Calcule "+M("\\lim_{x \\to +\\infty} \\left("+(inv?ax+" - "+sqx:sqx+" - "+ax)+"\\right)")+" (valeur exacte).",v,
"Forme "+M("\\infty - \\infty")+" : conjuguée. "+M("\\frac{"+(inv?"-":"")+"("+(Math.abs(b)===1?(b<0?"-":""):b)+"x"+sg(c)+")}{"+sqx+" + "+ax+"}")+" ; on divise par "+M("x")+" : "+M("\\frac{"+(inv?-b:b)+"}{"+a+" + "+a+"} = "+rT(v))+".",
{ctx:"conjuguee-infini",guide:[GS("Après la conjuguée, le numérateur est "+M("bx + c")+" (au signe près) : que vaut le coefficient de "+M("x")+" du numérateur ?",inv?-b:b,M(inv?-b:b)+"."),GS("Le dénominateur divisé par "+M("x")+" tend vers ?",2*a,M(a+" + "+a+" = "+2*a)+"."),GS("Limite ?",v,M(rT(v))+".")],
traps:[TR(0,M("\\infty - \\infty")+" n'est pas 0 : multiplie par la conjuguée."),TR((inv?-b:b)/ a,"Le dénominateur "+M(sqx+" + "+ax)+" se comporte comme "+M(2*a+"x")+"."),TR(-v,"Vérifie le signe du numérateur.")]});};

const prodComp=()=>{for(let t=0;t<40;t++){const a=ri(1,4),b=pk([1,2,3]),c=nz(-2,2),n=pk([2,3,4]),w=b+c;if(w<1||w>3||(w===3&&n===4))continue;
const v=2*w**n+(1+a)*n*w**(n-1)*2*b,f="(x^2 + "+a+")("+(b===1?"":b)+"x^2"+sg(c)+")^"+n;
return Qv("Pour "+M("f(x) = "+f)+", calcule "+M("f'(1)")+".",v,
M("f'(x) = 2x("+(b===1?"":b)+"x^2"+sg(c)+")^"+n+" + (x^2 + "+a+") \\cdot "+n+"("+(b===1?"":b)+"x^2"+sg(c)+")^{"+(n-1)+"} \\cdot "+2*b+"x")+" ; "+M("f'(1) = 2 \\cdot "+w+"^"+n+" + "+(1+a)+" \\cdot "+n+" \\cdot "+w+"^{"+(n-1)+"} \\cdot "+2*b+" = "+v)+".",
{ctx:"produit-composee",guide:[GS("Dérivée du premier facteur en 1, multipliée par le second en 1 : "+M("2 \\cdot "+w+"^"+n)+" = ?",2*w**n,M(2*w**n)+"."),GS("Premier facteur en 1, multiplié par la dérivée du second en 1 (n'oublie pas la dérivée intérieure "+M(2*b+"x")+") ?",(1+a)*n*w**(n-1)*2*b,M((1+a)+" \\cdot "+n+" \\cdot "+w+"^{"+(n-1)+"} \\cdot "+2*b+" = "+(1+a)*n*w**(n-1)*2*b)+"."),GS(M("f'(1)")+" ?",v,M(v)+".")],
traps:[TR(2*w**n+(1+a)*n*w**(n-1),"Composée : multiplie aussi par la dérivée intérieure "+M(2*b+"x")+"."),TR(2*n*w**(n-1)*2*b,"La dérivée d'un produit n'est pas le produit des dérivées : "+M("\\((uv)' = u'v + uv'\\)")+".")]});}return null;};

const raccord=()=>{const k=nz(-4,4),x0=pk([1,2]),kf=(c,d)=>(c<0?"-":"")+"\\frac{"+Math.abs(c)+"}{"+d+"}",a=-k/(2*x0**3),b=(3*k)/(2*x0),kx=k===1?"":k===-1?"-":k;
return QPv("On pose "+M("f(x) = ax^2 + b")+" si "+M("x \\le "+x0)+" et "+M("f(x) = "+kf(k,"x"))+" si "+M("x \\gt "+x0)+". Trouve "+M("a")+" et "+M("b")+" pour que "+M("f")+" soit dérivable en "+M(x0)+" (réponds « a ; b »).",[a,b],
"Dérivabilité (pentes égales) : "+M("2a \\cdot "+x0+" = "+kf(-k,x0*x0))+", "+M("a = "+rT(a))+". Continuité : "+M("a \\cdot "+x0*x0+" + b = "+kf(k,x0))+", "+M("b = "+rT(b))+".",
{ctx:"raccord-derivable",guide:[GS("Pente à droite en "+M(x0)+" (dérivée de "+M(kf(k,"x"))+") ?",-k/ x0**2,M(rT(-k/ x0**2))+"."),GS(M("a")+" (pente à gauche "+M("2a \\cdot "+x0)+") ?",a,M(rT(a))+"."),GS(M("b")+" (continuité) ?",b,M(rT(b))+".")],
traps:[TP([-a,k/ x0-(-a)*x0*x0],"La dérivée de "+M(kf(k,"x"))+" est "+M(kf(-k,"x^2"))+" : attention au signe."),TP([a,k/ x0],"Continuité : "+M("a \\cdot "+x0*x0+" + b = "+kf(k,x0))+", il faut retrancher "+M("a \\cdot "+x0*x0)+".")]});void kx;};

const machines=()=>{for(let t=0;t<40;t++){const n=pk([8,10,12]),d=pk([2,3]),k=pk([2,3]),v=1-Cn(n-d,k)/ Cn(n,k);
return Qv("Une salle compte "+M(n)+" machines à café, dont "+M(d)+" sont défectueuses. "+M(k)+" amis choisissent chacun une machine différente, au hasard. Probabilité qu'au moins un ami tombe sur une machine défectueuse (valeur exacte) ?",v,
"Contraire : aucun sur une défectueuse, "+M("\\frac{C("+(n-d)+" ; "+k+")}{C("+n+" ; "+k+")} = \\frac{"+Cn(n-d,k)+"}{"+Cn(n,k)+"}")+". "+M("P = 1 - \\frac{"+Cn(n-d,k)+"}{"+Cn(n,k)+"} = "+rT(v))+".",
{ctx:"au-moins-un-as",guide:[GS("Nombre de façons de choisir les "+M(k)+" machines ("+M("C("+n+" ; "+k+")")+") ?",Cn(n,k),M(Cn(n,k))+"."),GS("Dont aucune défectueuse ("+M("C("+(n-d)+" ; "+k+")")+") ?",Cn(n-d,k),M(Cn(n-d,k))+"."),GS("Probabilité cherchée ?",v,M(rT(v))+".")],
traps:[TR(1-((n-d)/ n)**k,"Les amis prennent des machines DIFFÉRENTES : tirage sans remise, pas "+M("(\\frac{"+(n-d)+"}{"+n+"})^"+k)+"."),TR(Cn(n-d,k)/ Cn(n,k),"C'est la probabilité du contraire (aucune défectueuse)."),TR((k*d)/ n,"On n'additionne pas les probabilités (les événements ne sont pas incompatibles).")]});}return null;};

const projPlan=()=>{for(let t=0;t<40;t++){const n=pk([[1,2,2],[2,-1,2],[1,-2,2],[2,1,-2],[1,1,1],[1,-1,2],[2,1,1]]),H=[nz(-3,3),ri(-3,3),nz(-3,3)],k=nz(-2,2),A=H.map((h,i)=>h+k*n[i]),d=n.reduce((s,x,i)=>s+x*H[i],0);
if(A.some((x)=>Math.abs(x)>9))continue;const nn=n.reduce((s,x)=>s+x*x,0);
const pl=M("\\pi : "+pT3(n)+" = "+d),Ap=M("A("+A.join(" \\,;\\, ")+")");
return QPv("Donne les coordonnées du projeté orthogonal "+M("H")+" du point "+Ap+" sur le plan "+pl+" (« x ; y ; z »).",H,
"Droite par "+M("A")+" de direction "+M("\\vec n = ("+n.join(" \\,;\\, ")+")")+" : "+M("A + t\\vec n")+". Dans "+M("\\pi")+" : "+M(n.reduce((s,x,i)=>s+x*A[i],0)+" + "+nn+"t = "+d)+", "+M("t = "+-k)+", "+M("H("+H.join(" \\,;\\, ")+")")+".",
{ctx:"point-plan",guide:[GS("Vecteur normal au carré : "+M("\\|\\vec n\\|^2")+" ?",nn,M(nn)+"."),GS("Paramètre "+M("t")+" du point "+M("A + t\\vec n")+" qui est dans "+M("\\pi")+" ?",-k,M("t = "+-k)+"."),GP(M("H")+" ?",H,M("("+H.join(" \\,;\\, ")+")")+".")],
traps:[TP(H.map((h,i)=>h-k*n[i]),"C'est le symétrique de "+M("A")+" par rapport au plan : H est au milieu."),TP(A.map((x,i)=>x+k*n[i]),"Le signe de "+M("t")+" : remplace dans l'équation du plan pour vérifier."),TP(A,"C'est le point A lui-même.")]});}return null;};
const pT3=(n)=>n.map((c,i)=>(c===0?"":(c<0?" - ":i?" + ":"")+(Math.abs(c)===1?"":Math.abs(c))+"xyz"[i])).join("").trim();


const shfA=(a)=>a.map((v)=>[R.rand(),v]).sort((p,q)=>p[0]-q[0]).map((p)=>p[1]);
const parA=(v)=>(v<0?"("+v+")":String(v)),D2=(v)=>String(Math.round(v*100)/ 100).replace(".","{,}");
const axA=(a,b)=>(a===1?"":a===-1?"-":a)+"x"+sg(b);
const arcRef=()=>{const k=pk(["arcsin","arccos","arctan"]),S="\\frac{1}{\\sqrt{1 - x^2}}",T="\\frac{1}{1 + x^2}";
const good=k==="arcsin"?S:k==="arccos"?"-"+S:T,all=[[S,"C'est la dérivée de "+M("\\arcsin x")+"."],["-"+S,"C'est la dérivée de "+M("\\arccos x")+"."],[T,"C'est la dérivée de "+M("\\arctan x")+"."],["-"+T,"Aucune des trois fonctions n'a cette dérivée."]];
const opts=shfA(all.map(([e,m])=>[M(e),e===good,m])),kk=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv("Quelle est la dérivée de "+M("f(x) = \\"+k+" x")+" ?"+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",kk,
"Réciproque de "+M(k==="arctan"?"\\tan":k==="arcsin"?"\\sin":"\\cos")+", donc "+M("f'(x) = "+good)+(k==="arccos"?" ("+M("\\arccos")+" est décroissante)":"")+". C'est la proposition "+kk+".",
{ctx:"arc-reference",guide:[GS(M("\\"+k)+" est-elle croissante (1) ou décroissante (−1) ?",k==="arccos"?-1:1,k==="arccos"?"Décroissante : sa dérivée est négative.":"Croissante : sa dérivée est positive."),GS("Numéro de la bonne proposition ?",kk,"La proposition "+kk+".")],traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]))).filter(Boolean)}),{choix:4,shownOk:true});};
const arcCompose=()=>{const k=pk(["arctan","arctan","arcsin","arccos"]);
if(k==="arctan"){const a=nz(-4,4),b=nz(-3,3),x0=ri(-2,2),u=a*x0+b,v=a/(1+u*u);
return Qv("Pour "+M("f(x) = \\arctan("+axA(a,b)+")")+", calcule "+M("f'("+x0+")")+" (valeur exacte).",v,
M("f'(x) = \\frac{"+a+"}{1 + ("+axA(a,b)+")^2}")+" (dérivée intérieure "+M(a)+"). En "+M("x = "+x0)+", "+M(axA(a,b))+" vaut "+M(u)+", donc "+M("f'("+x0+") = \\frac{"+a+"}{1 + "+parA(u)+"^2} = "+rT(v))+".",
{ctx:"arctan-compose",guide:[GS("Valeur de "+M(axA(a,b))+" en "+M("x = "+x0)+" ?",u,M(u)+"."),GS("Dérivée intérieure ?",a,M(a)+"."),GS(M("f'("+x0+")")+" ?",v,M(rT(v))+".")],
traps:[TR(1/(1+u*u),"Composée : multiplie par la dérivée intérieure "+M(a)+"."),TR(a/(1+a*a*x0*x0),"Mets au carré toute l'expression "+M(axA(a,b))+", constante comprise.")]});}
const[p,q]=pk([[3,5],[4,5],[5,13],[12,13]]),a=pk([1,2,3]),x0=p/(q*a),w=Math.sqrt(1-(p/ q)**2),v=(k==="arccos"?-a:a)/ w;
return Qv("Pour "+M("f(x) = \\"+k+"("+(a===1?"":a)+"x)")+", calcule "+M("f'\\left("+rT(x0)+"\\right)")+" (valeur exacte).",v,
M("f'(x) = "+(k==="arccos"?"-":"")+"\\frac{"+a+"}{\\sqrt{1 - "+(a===1?"x^2":"("+a+"x)^2")+"}}")+". En "+M("x = "+rT(x0))+", "+(a===1?"":M(a+"x = "+rT(p/ q))+" et ")+M("\\sqrt{1 - \\frac{"+p*p+"}{"+q*q+"}} = "+rT(w))+", donc "+M("f'\\left("+rT(x0)+"\\right) = "+rT(v))+".",
{ctx:k+"-compose",guide:[GS("Valeur de "+M(a===1?"x":a+"x")+" en "+M(rT(x0))+" ?",p/ q,M(rT(p/ q))+"."),GS(M("\\sqrt{1 - \\left("+rT(p/ q)+"\\right)^2}")+" ?",w,M(rT(w))+"."),GS(M("f'")+" en ce point ?",v,M(rT(v))+".")],
traps:[TR(-v,k==="arccos"?M("\\arccos")+" est décroissante, sa dérivée est négative.":M("\\arcsin")+" est croissante, sa dérivée est positive."),TR(v/ a,"Composée : multiplie par la dérivée intérieure "+M(a)+"."),TR((k==="arccos"?-a:a)/(1-(p/ q)**2),"N'oublie pas la racine carrée au dénominateur.")]});};
const arcProduit=()=>{const x0=pk([1,-1,2,3]),at=Math.atan(x0),q=x0/(1+x0*x0),v=at+q,c=(t)=>Math.round(t*100)/ 100;
return Qv("Pour "+M("f(x) = x \\arctan x")+", calcule "+M("f'("+x0+")")+" (arrondi au centième, calculatrice en radians).",c(v),
M("f'(x) = \\arctan x + \\frac{x}{1 + x^2}")+" (dérivée d'un produit). "+M("f'("+x0+") = \\arctan("+x0+") + \\frac{"+x0+"}{"+(1+x0*x0)+"} \\approx "+D2(at)+(q<0?" - "+D2(-q):" + "+D2(q))+" \\approx "+D2(v))+".",
{ctx:"arctan-produit",round:0.011,guide:[GS(M("\\arctan("+x0+")")+" (en radians, au centième) ?",c(at),M("\\approx "+D2(at))+".",0.011),GS(M("\\frac{"+x0+"}{1 + "+parA(x0)+"^2}")+" ?",q,M(rT(q))+"."),GS(M("f'("+x0+")")+" (au centième) ?",c(v),M("\\approx "+D2(v))+".",0.011)],
traps:[TR(c(1/(1+x0*x0)),"Dérivée d'un produit : "+M("\\((uv)' = u'v + uv'\\)")+", pas "+M("u'v'")+"."),TR(c((at*180)/ Math.PI+q),"Calculatrice en RADIANS."),TR(c(at),"Il manque le terme "+M("x \\cdot \\frac{1}{1 + x^2}")+".")]});};
reg(14,{ineqpoly:{3:[ineqDegre3]},limites:{3:[conjZero]},limitinf:{3:[conjInfini]},derivcomp:{2:[arcRef,arcCompose],3:[prodComp,arcCompose,arcProduit]},derivth:{3:[raccord]},probaxiomes:{3:[machines]},distances:{3:[projPlan]}});
})();


