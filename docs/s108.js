

(function(){
const{r6,N,Nk,A,T,u,Q,chf,pk,sh,g2,lcm,fr,fadd,fsub,fmul,fdiv,fv,ft,X,ul,who,tab,VF,hm,dur,fmt,svg,tx,ln,pg,grid,bars}=RICHU;






const EXL9=[

()=>{const k=pk([3,4,6]),c=pk([4,7,9]),I=sh([3,5,7,10,12]).slice(0,4).sort((x,y)=>x-y),x1=pk([2.5,1.5,3.5]),m=pk([2,5]),n4=pk([4,6,8]);
const T=(f)=>tab(["nombre choisi","résultat affiché"],I.map((v)=>[String(v),N(f(v))]));
return X({id:"litelab",lv:1,titre:"Les machines à calculer",
q:"Trois machines transforment le nombre qu'on leur donne. Voici des essais.<br><b>Machine A</b>"+T((v)=>k*v)+"<b>Machine B</b>"+T((v)=>v+c)+"<b>Machine C</b>"+T((v)=>v*v),
parts:[{label:"Avec "+M("n")+" le nombre choisi, écris la formule de chaque machine.",pts:3},{label:"Que donne chaque machine pour "+M("n = "+N(x1))+" ?",pts:2},
{label:"Une machine D multiplie le nombre par "+m+", puis ajoute "+c+". Écris sa formule et calcule son résultat pour "+M("n = "+n4)+".",pts:2}],
sol:ul(["A : "+M(k+" \\cdot n = "+k+"n")+" ; B : "+M("n + "+c)+" ; C : "+M("n \\cdot n = n^2")+".","A : "+M(k+" \\cdot "+N(x1)+" = "+N(k*x1))+" ; B : "+M(N(x1)+" + "+c+" = "+N(x1+c))+" ; C : "+M(N(x1)+"^2 = "+N(r6(x1*x1)))+".",M(m+"n + "+c)+" ; pour "+M("n = "+n4)+" : "+M(m+" \\cdot "+n4+" + "+c+" = "+(m*n4+c))+"."]),
chk:[[I.length===4,"4 essais"]],vals:[k*x1,x1+c,r6(x1*x1),m*n4+c]});},

()=>{let p,q;do{p=R.int(2,5);q=R.int(3,9);}while(p===q);
const a0=r6(q+pk([1.5,2,4,2.5])),E=[["je le multiplie par "+p+", puis j'ajoute "+q+" au résultat",p+" \\cdot a + "+q,p*a0+q],["je lui ajoute "+q+", puis je multiplie le résultat par "+p,p+" \\cdot (a + "+q+")",p*(a0+q)],["je lui ajoute le produit de "+p+" par "+q,"a + "+p+" \\cdot "+q,a0+p*q],["je lui enlève "+q+", puis je multiplie le résultat par "+p,p+" \\cdot (a - "+q+")",p*(a0-q)],["je l'élève au carré, puis j'ajoute "+q+" au résultat","a^2 + "+q,a0*a0+q]];
const ex=sh(E.map((e,i)=>[e[1],i]).concat([["(a + "+q+")^2",-1]])),lab=(i)=>String.fromCharCode(97+ex.findIndex((e)=>e[1]===i)),w=who();
return X({id:"litelab",lv:1,titre:"Phrases et expressions",
q:"Je choisis un nombre "+M("a")+", puis : "+E.map((e,i)=>"("+(i+1)+") "+e[0]).join(" ; ")+".<br>Expressions : "+ex.map((e,j)=>String.fromCharCode(97+j)+") "+M(e[0])).join(" ; ")+".",
parts:[{label:"Associe chaque phrase à son expression (une expression est en trop).",pts:2},{label:"Calcule les cinq résultats pour "+M("a = "+N(a0))+".",pts:3},
{label:w.n+" affirme que les phrases (1) et (2) donnent toujours le même résultat. Montre par un exemple qu'"+w.il+" a tort.",pts:1}],
sol:ul([E.map((e,i)=>"("+(i+1)+") → "+lab(i)).join(", ")+".",E.map((e,i)=>"("+(i+1)+") "+M(e[1].replace(/a/g,N(a0))+" = "+N(r6(e[2])))).join(" ; ")+".","Pour "+M("a = "+N(a0))+" : "+M(N(r6(E[0][2])))+" et "+M(N(r6(E[1][2])))+". Dans (2), on multiplie aussi le "+q+" par "+p+"."]),
chk:[[a0>q,"positif"],[E[0][2]!==E[1][2],"différents"]],vals:E.map((e)=>r6(e[2]))});},

()=>{const k=pk([2,3,4]),x1=pk([1.5,2.5,3.5]),x2=pk([4,5,6]),w=who();
const fig=svg(250,110,pg([[30,15],[30+50*k,15],[30+50*k,65],[30,65]],"f-shape2")+tx(30+25*k,85,k+"x","f-txt","middle",13)+tx(18,45,"x","f-txt","middle",13),"rectangle de largeur x et de longueur "+k+"x");
return X({id:"litelab",lv:2,titre:"Le rectangle",
q:"La longueur d'un rectangle vaut "+(k===2?"le double":k===3?"le triple":"le quadruple")+" de sa largeur "+M("x")+" (en cm)."+fig,
parts:[{label:"Écris le périmètre du rectangle en fonction de "+M("x")+".",pts:1},{label:"Écris son aire en fonction de "+M("x")+".",pts:1},
{label:"Calcule le périmètre et l'aire pour "+M("x = "+N(x1))+" cm, puis pour "+M("x = "+x2)+" cm.",pts:2},
{label:w.n+" affirme : « Si la largeur double, l'aire double aussi. » Vérifie avec "+M("x = 2")+" et "+M("x = 4")+".",pts:1}],
sol:ul([M("x + "+k+"x + x + "+k+"x")+", qu'on peut écrire "+M(2*(k+1)+"x")+" (cm).",M(k+"x \\cdot x = "+k+"x^2")+" (cm²).",
M("x = "+N(x1))+" : périmètre "+Q(2*(k+1)*x1,"cm")+", aire "+M(k+" \\cdot "+N(x1)+"^2 = "+N(r6(k*x1*x1)))+" cm² ; "+M("x = "+x2)+" : "+Q(2*(k+1)*x2,"cm")+" et "+Q(k*x2*x2,"cm^2")+".",
"Pour "+M("x = 2")+" : aire "+Q(4*k,"cm^2")+" ; pour "+M("x = 4")+" : "+Q(16*k,"cm^2")+", 4 fois plus. "+w.n+" a tort (c'est le périmètre qui double)."]),
chk:[[k*16===4*(4*k),"×4"]],vals:[2*(k+1)*x1,r6(k*x1*x1),2*(k+1)*x2,k*x2*x2]});},

()=>{const a=pk([2.5,1.5,3.5,4.5]),b=R.int(3,8),c=pk([1.2,0.8,2,0.5]),k=pk([2,3,5]),m=pk([3,4]),x1=pk([2.5,1.5,4]);
const V=r6(a*b*c),A2=r6(2*(a*b+b*c+a*c)),Vx=r6(m*x1*(x1+k));
return X({id:"valnum",lv:2,titre:"Le pavé droit",
q:"Pour un pavé droit de dimensions "+M("a")+", "+M("b")+" et "+M("c")+", le volume vaut "+M("V = a \\cdot b \\cdot c")+" et l'aire totale "+M("A = 2(ab + bc + ac)")+".",
parts:[{label:"Calcule le volume d'un pavé de "+Q(a,"cm")+" sur "+Q(b,"cm")+" sur "+Q(c,"cm")+".",pts:1},{label:"Calcule son aire totale.",pts:2},
{label:"Un autre pavé mesure "+M("x")+", "+M("x + "+k)+" et "+M(m)+" (en cm). Écris son volume en fonction de "+M("x")+".",pts:1},
{label:"Calcule ce volume pour "+M("x = "+N(x1))+".",pts:1}],
sol:ul([M(N(a)+" \\cdot "+b+" \\cdot "+N(c)+" = "+N(V))+" cm³.",M("A = 2("+N(r6(a*b))+" + "+N(r6(b*c))+" + "+N(r6(a*c))+") = 2 \\cdot "+N(r6(a*b+b*c+a*c))+" = "+N(A2))+" cm² (on calcule d'abord la parenthèse).",
M("V = x \\cdot (x + "+k+") \\cdot "+m)+", qu'on écrit "+M(m+"x(x + "+k+")")+" (cm³) : la parenthèse est indispensable.",
M(m+" \\cdot "+N(x1)+" \\cdot ("+N(x1)+" + "+k+") = "+m+" \\cdot "+N(x1)+" \\cdot "+N(x1+k)+" = "+N(Vx))+" cm³."]),
chk:[[V>0&&A2>0,"positifs"]],vals:[V,A2,Vx]});},

()=>{const C1=sh([15,25,35,10]).slice(0,2),Cs=pk([30,40,45]),ok=R.rand()<0.5,Fs=(9*Cs)/ 5+32,claim=ok?Cs:Cs+5,w=who(),F=(t)=>(9*t)/ 5+32;
return X({id:"valnum",lv:3,titre:"Degrés Fahrenheit",
q:"Aux États-Unis, on mesure la température en degrés Fahrenheit (°F). Pour passer des degrés Celsius aux degrés Fahrenheit, on utilise la formule "+M("F = \\frac{9 \\cdot C}{5} + 32")+". Daniel Gabriel Fahrenheit a créé son échelle en 1724.",
parts:[{label:"Calcule "+M("F")+" pour "+M("C = "+C1[0])+", "+M("C = "+C1[1])+" et "+M("C = 37")+" (température du corps).",pts:3},
{label:"Il fait "+Fs+" °F à Phoenix. "+w.n+" dit qu'il fait "+claim+" °C. Vérifie avec la formule.",pts:1},
{label:"Pour "+M("C = 20")+", Noé calcule d'abord "+M("20 : 5 = 4")+", puis "+M("9 \\cdot 4 + 32")+". Trouve-t-il le bon résultat ? Et Léa, qui calcule "+M("9 \\cdot (20 + 32) : 5")+" ?",pts:2},
{label:"Quelle donnée de l'énoncé ne sert à rien ?",pts:1}],
sol:ul([C1.map((t)=>M("\\frac{9 \\cdot "+t+"}{5} + 32 = "+N(F(t)))).join(" ; ")+" ; "+M("\\frac{9 \\cdot 37}{5} + 32 = "+N(F(37)))+" °F.",
M("\\frac{9 \\cdot "+claim+"}{5} + 32 = "+N(F(claim)))+(ok?" : "+w.n+" a raison.":" et non "+Fs+" : "+w.n+" se trompe (il fait "+Cs+" °C)."),
"Noé : "+M("9 \\cdot 4 + 32 = 68")+", juste ("+M("\\frac{9 \\cdot 20}{5} = 9 \\cdot \\frac{20}{5}")+"). Léa : "+M("9 \\cdot 52 : 5 = "+N((9*52)/ 5))+", faux : elle ajoute 32 avant de diviser.",
"L'année 1724."]),
chk:[[F(Cs)===Fs&&Number.isInteger(Fs),"Phoenix"],[F(20)===68,"Noé"]],vals:[F(C1[0]),F(C1[1]),F(37),Fs]});},

()=>{const k=pk([6,10,12,15]),n0=pk([8,9,14,25]),w=who();
return X({id:"litelab",lv:2,titre:"Les boîtes",
q:"Denis range des objets dans trois boîtes. La première contient "+M("n")+" objets, la deuxième en contient "+k+" de plus que la première, et la troisième contient le double de la première.",
parts:[{label:"Écris, en fonction de "+M("n")+", le nombre d'objets de chaque boîte.",pts:2},{label:"Écris le nombre total d'objets en fonction de "+M("n")+".",pts:1},
{label:"La première boîte contient "+n0+" objets. Combien y a-t-il d'objets en tout ?",pts:1},
{label:w.n+" a écrit le total ainsi : "+M("n + "+k+" \\cdot 2n")+". Explique son erreur.",pts:1}],
sol:ul([M("n")+" ; "+M("n + "+k)+" ; "+M("2 \\cdot n = 2n")+".",M("n + (n + "+k+") + 2n")+", qu'on peut écrire "+M("4n + "+k)+".",M(n0+" + "+(n0+k)+" + "+2*n0+" = "+(4*n0+k))+" objets.",
w.n+" a oublié la deuxième boîte ("+M("n + "+k)+") et a multiplié "+k+" par "+M("2n")+" : il faut additionner les trois boîtes."]),
chk:[[4*n0+k===n0+n0+k+2*n0,"total"]],vals:[4*n0+k,n0+k,2*n0]});},
];
const RAISONL9=[

()=>{const pool=[
()=>{const k=pk([3,5,7]),v=pk([2.5,1.5]);return[M(k+"x")+" pour "+M("x = "+N(v)),M(k+N(v)),"On a collé "+k+" et "+N(v)+" : "+M(k+"x")+" veut dire "+M(k+" \\cdot x")+".",M(k+" \\cdot "+N(v)+" = "+N(k*v))];},
()=>{const k=pk([2,3,5]),v=pk([3,4,6]);return[M(k+"x^2")+" pour "+M("x = "+v),M("("+k+" \\cdot "+v+")^2 = "+(k*v)**2),"Le carré ne porte que sur "+M("x")+".",M(k+" \\cdot "+v+"^2 = "+k+" \\cdot "+v*v+" = "+k*v*v)];},
()=>{const a=pk([2,4,6]),k=pk([3,5]),v=pk([3,7]);return[M(a+" + "+k+"x")+" pour "+M("x = "+v),M("("+a+" + "+k+") \\cdot "+v+" = "+(a+k)*v),"La multiplication passe avant l'addition.",M(a+" + "+k+" \\cdot "+v+" = "+(a+k*v))];},
()=>{const v=pk([28,35,56]);return[M("x : 7 + 3")+" pour "+M("x = "+v),M(v+" : (7 + 3) = "+N(v/ 10)),"La division passe avant l'addition.",M(v+" : 7 + 3 = "+(v/ 7+3))];},
()=>{const a=pk([3,4,6]),b=pk([5,7,8]);return[M("ab")+" pour "+M("a = "+a)+" et "+M("b = "+b),M(String(a)+String(b)),M("ab")+" est un produit, pas un nombre à deux chiffres.",M(a+" \\cdot "+b+" = "+a*b)];},
];const L=sh(pool).slice(0,3).map((f)=>f()),w=who();
return X({id:"valnum",lv:1,titre:"Trouve l'erreur",
q:w.n+" a calculé la valeur de trois expressions. Chaque calcul est faux."+tab(["","expression","calcul de "+w.n],L.map((l,i)=>[String.fromCharCode(65+i),l[0],l[1]])),
parts:[{label:"Explique l'erreur de chaque calcul.",pts:2},{label:"Fais les trois calculs correctement.",pts:2}],
sol:ul([L.map((l,i)=>String.fromCharCode(65+i)+" : "+l[2]).join(" "),L.map((l,i)=>String.fromCharCode(65+i)+" : "+l[3]).join(" ; ")+"."]),
chk:[[L.length===3,"3"]],vals:[]});},

()=>VF({id:"litelab",titre:"Vrai ou faux ? Justifie"},[
()=>[M("a + a + a = a^3")+"",false,M("a + a + a = 3 \\cdot a = 3a")+" ; "+M("a^3 = a \\cdot a \\cdot a")+". Pour "+M("a = 2")+" : 6 et 8."],
()=>[M("3 + x \\cdot 2")+" peut s'écrire "+M("3 + 2x")+"",true,"On peut changer l'ordre d'un produit et supprimer le signe « · » devant une lettre."],
()=>[M("x \\cdot x = 2x")+"",false,M("x \\cdot x = x^2")+" ; pour "+M("x = 3")+" : 9 et 6."],
()=>{const q=pk([3,4,5]);return[M("(n + "+q+") \\cdot 2")+" et "+M("n + "+q+" \\cdot 2")+" donnent toujours le même résultat »",false,"Pour "+M("n = 1")+" : "+M(2*(1+q))+" et "+M(1+2*q)+". Dans la première, on ajoute d'abord "+q+"."];},
()=>["Le nombre entier qui suit "+M("n")+" s'écrit "+M("n + 1"),true,"On ajoute 1 : après 7 vient 8."],
()=>[M("x^2")+" est toujours plus grand que "+M("x")+"",false,"Pour "+M("x = 0{,}5")+" : "+M("0{,}5^2 = 0{,}25")+", plus petit que "+M("0{,}5")+"."],
()=>[M("5 \\cdot a \\cdot 2")+" peut s'écrire "+M("10a")+"",true,M("5 \\cdot 2 = 10")+" : on peut changer l'ordre des facteurs."],
]),

()=>{const xs=[pk([1.5,2.5]),2,pk([3,5])],E=[["2x",(v)=>2*v],["x^2",(v)=>v*v],["x + x",(v)=>v+v],["x \\cdot x",(v)=>v*v]];
return X({id:"valnum",lv:2,titre:"Égales ?",
q:"On remplace "+M("x")+" par "+xs.map((v)=>M(N(v))).join(", ")+" dans les expressions "+E.map((e)=>M(e[0])).join(", ")+".",
parts:[{label:"Complète un tableau avec les douze résultats.",pts:2},{label:"Quelles expressions donnent toujours le même résultat ? Explique.",pts:2},
{label:"Pour "+M("x = 2")+", "+M("2x")+" et "+M("x^2")+" valent tous deux 4. Sont-elles pour autant égales pour tous les nombres ?",pts:1}],
sol:ul([E.map((e)=>M(e[0])+" : "+xs.map((v)=>M(N(r6(e[1](v))))).join(" ; ")).join(". ")+".",M("2x")+" et "+M("x + x")+" (deux fois le même nombre) ; "+M("x^2")+" et "+M("x \\cdot x")+" (le nombre multiplié par lui-même).","Non : pour "+M("x = "+xs[2])+", "+M("2x = "+2*xs[2])+" mais "+M("x^2 = "+xs[2]*xs[2])+". Un seul contre-exemple suffit."]),
chk:[[xs[2]*xs[2]!==2*xs[2],"contre-exemple"]],vals:[2*xs[0],4,2*xs[2],xs[2]*xs[2]]});},

()=>{const a=pk([2.5,1.5,0.5]),b=pk([4,6,8]),E=[["a \\cdot (b + 3)","produit",a*(b+3)],["a \\cdot b + 3","somme",a*b+3],["(a + b) \\cdot (a + 3)","produit",(a+b)*(a+3)],["a + b \\cdot 3","somme",a+b*3]],L=sh(E);
return X({id:"valnum",lv:1,titre:"Somme ou produit ?",
q:"On considère les expressions "+L.map((e,i)=>"("+(i+1)+") "+M(e[0])).join(" ; ")+".",
parts:[{label:"Pour chacune, dis si c'est une somme ou un produit (la dernière opération effectuée).",pts:2},{label:"Calcule chacune pour "+M("a = "+N(a))+" et "+M("b = "+b)+".",pts:2}],
sol:ul([L.map((e,i)=>"("+(i+1)+") "+e[1]).join(", ")+".",L.map((e,i)=>"("+(i+1)+") "+M(N(r6(e[2])))).join(" ; ")+"."]),
chk:[[L.length===4,"4"]],vals:E.map((e)=>r6(e[2]))});},
];

RICH.litt9={ids:["litelab","valnum"],label:"Calcul littéral (9e)",ex:EXL9,raison:RAISONL9,minutes:45,grades:[9]};

})();







(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=5)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const Dt=(v)=>D(v).replace(/\{,\}/g,",").replace(/\\text\{'\}/g,"'");
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>Object.assign({q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[9]},o.fig?{fig:o.fig}:{},o.shownOk?{shownOk:true}:{});
const shf=(a)=>a.map((v)=>[R.rand(),v]).sort((p,q)=>p[0]-q[0]).map((p)=>p[1]);

const QC=(q,opts,sol,ctx,fixed)=>{const ord=fixed?opts.map((_,i)=>i):shf(opts.map((_,i)=>i)),k=ord.indexOf(0)+1;
const x=TRX.QN(q+ord.map((i,j)=>"<br><b>"+(j+1)+")</b>&nbsp; "+opts[i][0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",
{ctx,guide:[TRX.GR("Numéro de la bonne proposition ?",k,"La proposition "+k+" : "+opts[0][0]+".")],traps:ord.map((i,j)=>(i?TR(j+1,opts[i][1]):null)).filter(Boolean)});
x.choix=opts.length;x.shownOk=true;x.co=[9];return x;};

const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co||(f.co.includes(9)&&!f.d9)),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>(!f.co||f.co.includes(9))&&!f.d9));
const old=(id,lv,ctxs,tag,ok)=>()=>{const fs=pool(id,lv);
for(let t=0;t<40;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx)&&(!ok||ok(q)))return Object.assign(q,{co:[9]},tag?{ctx:q.ctx+"-"+tag}:{});}return null;};

const B=(id,lv,re,ctx)=>()=>{const fs=pool(id,lv);for(let t=0;t<60;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&re.test(String(q.q)))return Object.assign(q,{ctx,co:[9]});}return null;};
const sansNeg=(q)=>!/-\s*\d|−/.test(String(q.q).replace(/\\\(|\\\)/g,""));
const L9={},T9={},C9={};
const add=(id,lv,fns)=>{(L9[id]=L9[id]||{})[lv]=()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q){q.co=[9];return q;}}return GEN[id](lv);};};



const gaucheDroite=()=>{const k=pk([1,2,3]);
if(k===1){const c=R.int(2,4),b=R.int(2,5),q=R.int(2,9),a=q*b*c;return Qv("Calcule : "+M(a+" : "+b+" : "+c),q,"Divisions enchaînées : de gauche à droite. "+M(a+" : "+b+" = "+a/ b)+", puis "+M(a/ b+" : "+c+" = "+q)+".",
{ctx:"gauche-droite",guide:[GS(M(a+" : "+b)+" = ?",a/ b,"On commence à gauche : "+M(a/ b)+"."),GS(M(a/ b+" : "+c)+" = ?",q,M(q)+".")],traps:[TR(r6(a/(b/ c)),"On calcule de gauche à droite : d'abord "+M(a+" : "+b)+".")]});}
if(k===2){const b=R.int(2,6),c=R.int(2,5),q=R.int(2,12),a=q*b;return Qv("Calcule : "+M(a+" : "+b+" \\cdot "+c),q*c,"Division et multiplication ont la même priorité : de gauche à droite. "+M(a+" : "+b+" = "+q)+", puis "+M(q+" \\cdot "+c+" = "+q*c)+".",
{ctx:"gauche-droite",guide:[GS(M(a+" : "+b)+" = ?",q,M(q)+"."),GS(M(q+" \\cdot "+c)+" = ?",q*c,M(q*c)+".")],traps:[TR(r6(a/(b*c)),"Pas de parenthèses : de gauche à droite, la division d'abord.")]});}
const a=R.int(5,20),c=R.int(2,5),m=c*R.int(2,9),b2=R.int(2,5);return Qv("Calcule : "+M(a+" + "+m+" : "+c+" \\cdot "+b2),r6(a+(m/ c)*b2),"La division et la multiplication d'abord, de gauche à droite : "+M(m+" : "+c+" = "+m/ c)+", "+M(m/ c+" \\cdot "+b2+" = "+(m/ c)*b2)+", puis "+M(a+" + "+(m/ c)*b2+" = "+(a+(m/ c)*b2))+".",
{ctx:"gauche-droite",guide:[GS(M(m+" : "+c)+" = ?",m/ c,M(m/ c)+"."),GS(M(m/ c+" \\cdot "+b2)+" = ?",(m/ c)*b2,M((m/ c)*b2)+"."),GS("Résultat ?",a+(m/ c)*b2,M(a+(m/ c)*b2)+".")],traps:[TR(r6((a+m)/ c*b2),"L'addition vient en dernier."),TR(r6(a+m/(c*b2)),"De gauche à droite : la division d'abord, puis la multiplication.")]});};
const calculatrice=()=>{const k=pk([1,2]);
if(k===1){const a=R.int(3,19),b=R.int(2,9),c=R.int(2,9);return Qv("Sur sa calculatrice, Léa tape "+M(a+" + "+b+" \\cdot "+c)+" puis « = ». Quel nombre s'affiche ?",a+b*c,"La calculatrice respecte les priorités : "+M(b+" \\cdot "+c+" = "+b*c)+", puis "+M(a+" + "+b*c+" = "+(a+b*c))+".",
{ctx:"calculatrice",guide:[GS("La calculatrice fait d'abord la multiplication : "+M(b+" \\cdot "+c)+" = ?",b*c,M(b*c)+"."),GS("Nombre affiché ?",a+b*c,M(a+b*c)+".")],traps:[TR((a+b)*c,"La calculatrice respecte les priorités : la multiplication avant l'addition.")]});}
const c=R.int(2,6),q=R.int(3,12),a=R.int(2,9),b=q*c-a;if(b<2)return null;
return Qv("Pour calculer "+M("\\frac{"+a+" + "+b+"}{"+c+"}")+", Tom tape "+M(a+" + "+b+" \\div "+c)+" puis « = » sur sa calculatrice. Quel résultat aurait-il dû obtenir ?",q,"La barre de fraction groupe le numérateur : il fallait taper "+M("("+a+" + "+b+") \\div "+c)+" = "+M(q)+". Sans parenthèses, la calculatrice calcule "+M(a+" + "+D(r6(b/ c)))+".",
{ctx:"calculatrice",guide:[GS("Numérateur "+M(a+" + "+b)+" = ?",a+b,M(a+b)+"."),GS("Divisé par "+M(c)+" ?",q,M(q)+".")],traps:[TR(r6(a+b/ c),"C'est ce que la calculatrice affiche sans parenthèses : il faut des parenthèses autour du numérateur.")]});};
const longue=()=>{const a=R.int(2,9),b=R.int(2,5),c=R.int(2,6),d=R.int(1,5),e=R.int(1,6),f=R.int(2,5),h=pk([2,3]),g=h*R.int(1,4),w=a+b*(c+d)-e+f*g/ h;
if(w<=0)return null;
return Qv("Calcule en écrivant les étapes : "+M(a+" + "+b+" \\cdot ("+c+" + "+d+") - "+e+" + "+f+" \\cdot "+g+" : "+h),w,"Parenthèse : "+M(c+" + "+d+" = "+(c+d))+" ; produits et quotient : "+M(b+" \\cdot "+(c+d)+" = "+b*(c+d))+", "+M(f+" \\cdot "+g+" : "+h+" = "+f*g/ h)+" ; enfin "+M(a+" + "+b*(c+d)+" - "+e+" + "+f*g/ h+" = "+w)+".",
{ctx:"longue",guide:[GS(M(b+" \\cdot ("+c+" + "+d+")")+" = ?",b*(c+d),M(b*(c+d))+"."),GS(M(f+" \\cdot "+g+" : "+h)+" = ?",f*g/ h,M(f*g/ h)+" (de gauche à droite)."),GS("Résultat ?",w,M(w)+".")],
traps:[TR((a+b)*(c+d)-e+f*g/ h,"La multiplication passe avant l'addition : on ne calcule pas "+M(a+" + "+b)+" d'abord."),TR(a+b*(c+d)-(e+f*g/ h),"Sans parenthèses, « − "+e+" + … » : on soustrait "+e+" seulement.")]});};
const puissEpreuve=()=>{const k=pk([1,2,3,4]);
if(k===1){const a=pk([2,3,4]),c=pk([2,4]),b=c*R.int(2,8),s=a**3+b/ c,d=pk([2,3,4,5,6,8]);if(s%d)return null;
return Qv("Calcule : "+M("("+a+"^3 + "+b+" : "+c+") : "+d),s/ d,"Dans la parenthèse : "+M(a+"^3 = "+a**3)+" et "+M(b+" : "+c+" = "+b/ c)+", donc "+M(a**3+b/ c)+" ; puis "+M(s+" : "+d+" = "+s/ d)+".",
{ctx:"puiss-epreuve",guide:[GS(M(a+"^3")+" = ?",a**3,M(a+" \\cdot "+a+" \\cdot "+a+" = "+a**3)+"."),GS("La parenthèse vaut ?",s,M(s)+"."),GS("Résultat ?",s/ d,M(s/ d)+".")],traps:[TR((3*a+b/ c)/ d,M(a+"^3")+" n'est pas "+M("3 \\cdot "+a)+"."),TR((a**3+b)/ c/ d,"Dans la parenthèse, la division passe avant l'addition.")]});}
if(k===2){const c=2,b=R.int(2,3),r=R.int(2,5),a=b*c**3+r,d=pk([2,3,4]),e=pk([4,5,6]),v=r*r*d-2**e;if(v<=0)return null;
return Qv("Calcule : "+M("("+a+" - "+b+" \\cdot "+c+"^3)^2 \\cdot "+d+" - 2^"+e),v,"Dans la parenthèse : "+M(c+"^3 = "+c**3)+", "+M(b+" \\cdot "+c**3+" = "+b*c**3)+", "+M(a+" - "+b*c**3+" = "+r)+" ; puis "+M(r+"^2 \\cdot "+d+" = "+r*r*d)+" et "+M("2^"+e+" = "+2**e)+" : "+M(r*r*d+" - "+2**e+" = "+v)+".",
{ctx:"puiss-epreuve",guide:[GS("La parenthèse vaut ?",r,M(r)+"."),GS(M(r+"^2 \\cdot "+d)+" = ?",r*r*d,M(r*r*d)+"."),GS(M("2^"+e)+" = ?",2**e,M(2**e)+"."),GS("Résultat ?",v,M(v)+".")],traps:[TR((a-b*c*3)**2*d-2*e,"Une puissance n'est pas un produit par l'exposant : "+M(c+"^3 = "+c**3)+"."),TR(r*2*d-2**e,M(r+"^2 = "+r*r)+".")]});}
if(k===3){const a=R.int(2,6),b=pk([2,3]),s=a+b**3;if(s>15)return null;
return Qv("Calcule : "+M("("+a+" + "+b+"^3)^2"),s*s,"D'abord la parenthèse : "+M(b+"^3 = "+b**3)+", "+M(a+" + "+b**3+" = "+s)+" ; puis "+M(s+"^2 = "+s*s)+".",
{ctx:"puiss-epreuve",guide:[GS("La parenthèse vaut ?",s,M(s)+"."),GS(M(s+"^2")+" = ?",s*s,M(s*s)+".")],traps:[TR(a*a+b**6,"Le carré d'une somme n'est pas la somme des carrés : on calcule la parenthèse d'abord."),TR(2*s,M(s+"^2 = "+s+" \\cdot "+s)+", pas "+M("2 \\cdot "+s)+".")]});}
const a=pk([24,32,48,64,72,96]),b=2,c=pk([2,4]),e=R.int(2,3),f=R.int(2,6),q=a/ b/ c;if(!Number.isInteger(q))return null;const v=q+e**2*f;
return Qv("Calcule : "+M(a+" : "+b+" : "+c+" + "+e+"^2 \\cdot "+f),v,M(a+" : "+b+" : "+c+" = "+q)+" (de gauche à droite) ; "+M(e+"^2 \\cdot "+f+" = "+e*e*f)+" ; "+M(q+" + "+e*e*f+" = "+v)+".",
{ctx:"puiss-epreuve",guide:[GS(M(a+" : "+b+" : "+c)+" = ?",q,"De gauche à droite : "+M(q)+"."),GS(M(e+"^2 \\cdot "+f)+" = ?",e*e*f,M(e*e*f)+"."),GS("Résultat ?",v,M(v)+".")],traps:[TR(a/(b/ c)+e*e*f,"Divisions enchaînées : de gauche à droite."),TR(q+(e*f)**2,"Le carré porte sur "+M(e)+" seulement.")]});};
add("prio",1,[old("prio",1,["div","pm"]),old("prio",1,["2prod"]),old("prio",1,["achat","piscine","taxi"]),gaucheDroite,calculatrice,old("prio",2,["paren"])]);
add("prio",2,[old("prio",2,["paren","crochet"]),old("prio",2,["barre"]),old("prio",2,["erreur"]),longue,gaucheDroite]);
add("prio",3,[old("prio",3,["carre-pos","quotient-carre"]),old("prio",3,["puiss-dec"]),old("prio",3,["crochet3"]),puissEpreuve,calculatrice,longue]);
T9.prio=[["× et : avant + et −, de gauche à droite",["div","pm","2prod","gauche-droite","longue"]],["Parenthèses, crochets, barre de fraction",["paren","crochet","barre","crochet3"]],["Puissances dans un calcul",["carre-pos","quotient-carre","puiss-dec","puiss-epreuve"]],["Traduire une situation, trouver l'erreur, calculatrice",["achat","piscine","taxi","erreur","calculatrice"]]];
C9.prio=["× et : avant + et −, de gauche à droite, calculatrice","Parenthèses, crochets, barre, longues expressions","Puissances et crochets (niveau de l'épreuve)"];


const RANGS=[[2,"centaines"],[1,"dizaines"],[0,"unités"],[-1,"dixièmes"],[-2,"centièmes"],[-3,"millièmes"]];
const virgule=()=>{let ds;do{ds=shf([1,2,3,4,5,6,7,8,9]).slice(0,6);}while(!ds[0]);const n=+ds.join(""),i=R.int(0,5),[r,nm]=pk(RANGS),k=5-i-r;if(k<1||k>3)return null;
const v=r6(n/ 10**k);
return Qv("Dans le nombre "+M(n)+", place la virgule pour que "+M(ds[i])+" soit le chiffre des "+nm+". Écris le nombre obtenu.",v,"Le chiffre des unités se trouve juste avant la virgule. Pour que "+M(ds[i])+" soit le chiffre des "+nm+", on écrit "+M(D(v))+".",
{ctx:"virgule",guide:[GS("Combien de chiffres après la virgule ?",k,M(k)+" chiffre"+(k>1?"s":"")+" : "+M(D(v))+"."),GS("Le nombre ?",v,M(D(v))+".")],traps:[TR(r6(n/ 10**(k+1)),"Vérifie : le chiffre des unités est juste avant la virgule."),TR(r6(n/ 10**(k-1)),"Vérifie le rang : "+nm+".")]});};
const decompProd=()=>{const rk=[[1000,"1000"],[100,"100"],[10,"10"],[1,""],[0.1,"0{,}1"],[0.01,"0{,}01"],[0.001,"0{,}001"]];let t=rk.map(([p,s])=>[p,s,R.rand()<0.6?R.int(1,9):0]);t[0][2]=R.rand()<0.5?R.int(1,9):0;
const nz=t.filter((x)=>x[2]);if(nz.length<3||!nz.some((x)=>x[0]<1)||!nz.some((x)=>x[0]>=1)||nz.length===7)return null;const v=r6(nz.reduce((a,x)=>a+x[0]*x[2],0));
const E=shf(nz).map((x)=>(x[1]?x[2]+" \\cdot "+x[1]:String(x[2]))).join(" + ");
return Qv("Écris en nombre décimal : "+M(E),v,"On place chaque chiffre à son rang (0 aux rangs vides) : "+M(D(v))+".",
{ctx:"decomp-produits",guide:[GS("Combien de chiffres après la virgule (jusqu'au dernier rang présent) ?",String(D(v)).split("{,}")[1].length,"Le plus petit rang présent."),GS("Le nombre ?",v,M(D(v))+".")],traps:[TR(+nz.map((x)=>x[2]).join("")/ 10**nz.filter((x)=>x[0]<1).length,"Les rangs vides s'écrivent 0."),TR(r6(v*10),"Vérifie le rang des unités.")]});};
const decFrac=()=>{const k=pk([10,100,1000]),n=R.int(k===10?11:101,k===1000?9999:999);if(n%10===0)return null;const v=r6(n/ k);
return Qv("Complète : "+M(D(v)+" = \\frac{\\ ?\\ }{"+k+"}"),n,M(D(v)+" = \\frac{"+n+"}{"+k+"}")+" : il y a "+M(n)+" "+({10:"dixièmes",100:"centièmes",1000:"millièmes"})[k]+" en tout.",
{ctx:"dec-frac",guide:[GS("Multiplie "+M(D(v))+" par "+M(k)+" : ?",n,M(n)+".")],traps:[TR(n%10,"On veut le nombre total de "+({10:"dixièmes",100:"centièmes",1000:"millièmes"})[k]+", pas un seul chiffre."),TR(Math.round(v*k/ 10),"Multiplier par "+k+" : la virgule avance "+(String(k).length-1===1?"d'un rang":"de "+(String(k).length-1)+" rangs")+".")]});};
const milliemes=()=>{const u=R.int(11,29),m=R.int(101,999);if(m%10===0)return null;const v=r6(u+m/ 1000);
if(R.rand()<0.5)return Qv("Écris en nombre décimal : "+M(D(u*1000+m))+" millièmes.",v,"Mille millièmes font une unité : "+M(D(u*1000+m)+" : 1000 = "+D(v))+".",{ctx:"milliemes",guide:[GS("Combien d'unités entières (1 unité = 1000 millièmes) ?",u,M(u)+"."),GS("Le nombre ?",v,M(D(v))+".")],traps:[TR(r6((u*1000+m)/ 100),"Mille millièmes font une unité : on divise par 1000."),TR(r6(v*10),"Divise par 1000 : la virgule recule de trois rangs.")]});
return Qv("Écris en nombre décimal : "+M(u)+" unités et "+M(m)+" millièmes.",v,M(m)+" millièmes "+M("= 0{,}"+String(m).padStart(3,"0"))+" : "+M(D(v))+".",{ctx:"milliemes",guide:[GS(M(m)+" millièmes en nombre décimal ?",r6(m/ 1000),M(D(r6(m/ 1000)))+"."),GS("Le nombre ?",v,M(D(v))+".")],traps:[TR(r6(u+m/ 100),"Des millièmes : trois chiffres après la virgule."),TR(r6(u+m/ 10000),"Des millièmes : trois chiffres après la virgule, pas quatre.")]});};
add("decread",1,[B("decread",1,/quel est le chiffre des/,"rang"),B("decread",2,/unités, .*dixièmes et/,"decomp-mots"),B("decread",2,/\\frac\{\d+\}\{10\}/,"decomp-frac"),B("decread",2,/en ajoutant/,"ajout"),virgule,decFrac]);
add("decread",2,[B("decread",2,/dizaines?, /,"decomp-dizaines"),decompProd,B("decread",3,/Écris \\\(\\frac/,"frac-dec"),decFrac,virgule]);
add("decread",3,[B("decread",3,/Combien y a-t-il de/,"nb-parts"),milliemes,decompProd,decFrac,virgule]);
T9.decread=[["Rang d'un chiffre, placer la virgule",["rang","virgule"]],["Écrire un nombre à partir de sa décomposition",["decomp-mots","decomp-frac","decomp-dizaines","decomp-produits","ajout","milliemes"]],["Écriture fractionnaire décimale ↔ écriture décimale",["frac-dec","dec-frac","nb-parts"]]];
C9.decread=["Rang d'un chiffre, décomposition, ajouter des centièmes","Décompositions, fraction décimale, placer la virgule","Combien de centièmes, millièmes, décompositions (épreuve)"];


const droite=(fin)=>()=>{const st=fin?0.01:0.1,a=fin?r6(R.int(101,989)/ 10):R.int(2,28),k=R.int(2,9),v=r6(a+k*st),b=r6(a+10*st);
const W=320,X=(j)=>20+j*28;let s='<line x1="10" y1="40" x2="310" y2="40" class="f-line"/>';
for(let j=0;j<=10;j++)s+='<line x1="'+X(j)+'" y1="'+(j%10?34:30)+'" x2="'+X(j)+'" y2="'+(j%10?46:50)+'" class="f-line"/>';
s+='<text x="'+X(0)+'" y="70" class="f-txt" text-anchor="middle" font-size="13">'+Dt(a)+'</text><text x="'+X(10)+'" y="70" class="f-txt" text-anchor="middle" font-size="13">'+Dt(b)+"</text>";
s+='<circle cx="'+X(k)+'" cy="40" r="5" class="f-accent"/><text x="'+X(k)+'" y="22" class="f-txt f-accent" text-anchor="middle" font-size="14">A</text>';
const fig='<svg class="fig" viewBox="0 0 '+W+' 80" role="img" aria-label="droite graduée" xmlns="http://www.w3.org/2000/svg">'+s+"</svg>";
return Qv("Sur cette droite graduée, l'intervalle de "+M(D(a))+" à "+M(D(b))+" est partagé en 10 parts égales. Quel nombre correspond au point A ?",v,"Chaque graduation vaut "+M(D(st))+" ; A est à "+M(k)+" graduations de "+M(D(a))+" : "+M(D(a)+" + "+k+" \\cdot "+D(st)+" = "+D(v))+".",
{ctx:"droite",fig,guide:[GS("Que vaut une graduation ?",st,M(D(b)+" - "+D(a)+" = "+D(r6(b-a)))+", partagé en 10 : "+M(D(st))+"."),GS("Nombre au point A ?",v,M(D(v))+".")],traps:[TR(r6(a+k*st*10),"L'écart "+D(r6(b-a))+" est partagé en 10 : une graduation vaut "+Dt(st)+"."),TR(r6(a+(k+1)*st),"Compte les intervalles, pas les traits.")]});};
const ecritures=()=>{const u=R.int(12,19),base=R.int(1,8)*100;let t;do{t=[0,1,2,3].map(()=>base+R.int(0,9)*10+R.int(0,9));}while(new Set(t).size<4||t.some((x)=>x%10===0));
const t4=Math.floor(t[3]/ 10)*10;t[3]=t4;if(new Set(t).size<4)return null;const y=t4/ 100|0,x=(t4%100)/ 10;
const W=[M(D(r6(u+t[0]/ 1000))),M(D(u*1000+t[1]))+" millièmes",M(u)+" unités et "+M(t[2])+" millièmes",M(u+" + 0{,}0"+x+" + 0{,}"+y)],vals=t.map((z)=>r6(u+z/ 1000));
if(!x||!y)return null;const big=R.rand()<0.5,ans=big?Math.max(...vals):Math.min(...vals),s=vals.slice().sort((p,q)=>p-q);
return Qv("Voici quatre nombres écrits de façons différentes : "+shf(W).join(" ; ")+". Quel est le plus "+(big?"grand":"petit")+" ? Écris-le en nombre décimal.",ans,"En nombres décimaux : "+vals.map((v)=>M(D(v))).join(", ")+". Rangés : "+M(s.map(D).join(" < "))+".",
{ctx:"ecritures",guide:[GS(M(D(u*1000+t[1]))+" millièmes en nombre décimal ?",vals[1],M(D(vals[1]))+"."),GS(M(u+" + 0{,}0"+x+" + 0{,}"+y)+" = ?",vals[3],M(D(vals[3]))+" (attention à l'ordre des termes)."),GS("Le plus "+(big?"grand":"petit")+" ?",ans,M(D(ans))+".")],traps:[TR(big?s[0]:s[3],"C'est le plus "+(big?"petit":"grand")+"."),TR(r6(u+(x*100+y*10)/ 1000),"Dans "+M(u+" + 0{,}0"+x+" + 0{,}"+y)+", "+M("0{,}"+y)+" donne les dixièmes.")]});};
const sommeCompare=()=>{const a=r6(R.int(101,989)/ 100),k=R.int(2,9),s=r6(a+k*0.01),w=pk([r6(a+k*0.001),r6(s-0.005),r6(s+0.004),r6(s+0.001)]);
return Qv("Calcule "+M(D(a)+" + "+k+" \\cdot 0{,}01")+", puis compare avec "+M(D(w))+". Donne le plus grand des deux nombres.",Math.max(s,w),M(k+" \\cdot 0{,}01 = 0{,}0"+k)+" ; "+M(D(a)+" + 0{,}0"+k+" = "+D(s))+". "+M(D(Math.min(s,w))+" < "+D(Math.max(s,w)))+".",
{ctx:"somme-compare",guide:[GS(M(k+" \\cdot 0{,}01")+" = ?",r6(k*0.01),M("0{,}0"+k)+"."),GS(M(D(a)+" + 0{,}0"+k)+" = ?",s,M(D(s))+"."),GS("Le plus grand ?",Math.max(s,w),M(D(Math.max(s,w)))+".")],traps:[TR(w,"Compare rang par rang : "+M(D(s))+" et "+M(D(w))+".")]});};

const graduation=()=>{const p=pk([0.1,0.01]),n=pk(p===0.1?[4,5,10]:[5,10]),a=r6(R.int(11,89)*p*(p===0.1?1:10)),b=r6(a+p),k=R.int(2,n-1),s=r6((b-a)/ n),v=r6(a+k*s);
return Qv("Sur une droite graduée, le point "+M("A")+" correspond à "+M(D(a))+" et le point "+M("B")+" à "+M(D(b))+". Le segment "+M("[AB]")+" est partagé en "+M(n)+" parts égales. Quel nombre correspond à la "+k+"e graduation après "+M("A")+" ?",v,
"Écart "+M(D(b)+" - "+D(a)+" = "+D(r6(b-a)))+", partagé en "+M(n)+" : chaque part vaut "+M(D(s))+". "+M(D(a)+" + "+k+" \\cdot "+D(s)+" = "+D(v))+".",
{ctx:"graduation-pas",guide:[GS("Valeur d'une part ?",s,M(D(r6(b-a))+" : "+n+" = "+D(s))+"."),GS("Nombre cherché ?",v,M(D(v))+".")],traps:[TR(r6(a+k*p),"Une part ne vaut pas "+Dt(p)+" : l'écart "+Dt(r6(b-a))+" est partagé en "+n+"."),TR(r6(a+k/ 10),"Compte la valeur d'une graduation : "+Dt(s)+"."),TR(r6(b-k*s),"On compte à partir de A, pas de B.")]});};
add("deccomp",1,[B("deccomp",1,/plus (grand|petit) de ces deux/,"deux"),B("deccomp",2,/plus (grand|petit) de ces nombres/,"plusgrand"),B("deccomp",2,/ordre croissant/,"ranger"),droite(false),sommeCompare]);
add("deccomp",2,[graduation,B("deccomp",2,/plus (grand|petit) de ces nombres/,"plusgrand"),B("deccomp",2,/ordre croissant/,"ranger"),droite(true),sommeCompare,B("deccomp",3,/au milieu/,"milieu")]);
add("deccomp",3,[sommeCompare,ecritures,B("deccomp",3,/plus petit nombre à deux chiffres/,"suivant"),B("deccomp",3,/strictement compris/,"entre"),B("deccomp",3,/au milieu/,"milieu"),droite(true)]);
T9.deccomp=[["Comparer des nombres décimaux",["deux","plusgrand","somme-compare"]],["Ranger, écritures différentes",["ranger","ecritures"]],["Droite graduée, intercaler",["droite","milieu","suivant","entre","graduation-pas"]]];
C9.deccomp=["Comparer, ranger, droite graduée au dixième","Ranger, droite au centième, milieu de deux nombres","Écritures différentes, intercaler (épreuve)"];


const defautExces=(fin)=>()=>{const p=fin?pk([2,3]):pk([0,1]),e=10**p,ex=R.rand()<0.5;let x;do{x=r6((R.int(10*e,99*e)+R.int(1,9)/ 10+R.int(0,9)/ 100)/ e);}while(Math.abs(Math.round(x*e)-x*e)<1e-6);
const lo=r6(Math.floor(x*e+1e-9)/ e),hi=r6(lo+1/ e),v=ex?hi:lo,lab=["à l'unité","au dixième","au centième","au millième"][p],rv=r6(Math.round(x*e)/ e);
if(rv===v&&!fin&&R.rand()<0.6)return null;
return Qv("Donne la valeur approchée "+(ex?"par excès":"par défaut")+" "+lab+" de "+M(D(x))+".",v,"Encadrement "+lab+" : "+M(D(lo)+" < "+D(x)+" < "+D(hi))+". "+(ex?"Par excès : la borne supérieure, ":"Par défaut : la borne inférieure, ")+M(D(v))+".",
{ctx:"defaut-exces",guide:[GS("Borne inférieure de l'encadrement "+lab+" ?",lo,M(D(lo))+"."),GS("Valeur "+(ex?"par excès":"par défaut")+" ?",v,M(D(v))+".")],traps:[TR(ex?lo:hi,ex?"Par excès : la valeur juste au-dessus.":"Par défaut : la valeur juste en dessous (on coupe)."),TR(rv,"Ce n'est pas l'arrondi : "+(ex?"par excès, on prend toujours la valeur au-dessus.":"par défaut, on coupe sans regarder le chiffre suivant."))]});};
const encadrerDiz=()=>{const x=r6(R.int(11,98)*1+R.int(1,9)/ 10+R.int(1,9)/ 100),lo=Math.floor(x/ 10)*10,up=R.rand()<0.5;if(lo===0)return null;
return Qv("On encadre "+M(D(x))+" entre deux dizaines consécutives. Quelle est la plus "+(up?"grande":"petite")+" des deux ?",up?lo+10:lo,M(lo+" < "+D(x)+" < "+(lo+10))+".",
{ctx:"encadrer-dizaine",guide:[GS("Chiffre des dizaines de "+M(D(x))+" ?",Math.floor(x/ 10)%10,"Les dizaines : "+M(lo)+"."),GS("Dizaine "+(up?"supérieure":"inférieure")+" ?",up?lo+10:lo,M(lo+" < "+D(x)+" < "+(lo+10))+".")],traps:[TR(up?lo:lo+10,up?"C'est la plus petite.":"C'est la plus grande."),TR(up?Math.ceil(x):Math.floor(x),"Des dizaines, pas des unités.")]});};
const piegeArr=()=>{const k=pk([1,2,3,4]);let x,p,lab;
if(k===1){x=r6(R.int(1,9)+0.5+R.int(1,9)/ 1000);p=0;lab="à l'unité";}
else if(k===2){x=r6(R.int(1,9)+pk([0.06,0.07,0.08,0.96,0.97])+R.int(0,9)/ 1000);p=1;lab="au dixième";}
else if(k===3){x=r6(R.int(10,99)*10+5+R.int(1,9)/ 10+R.int(1,9)/ 100);p=-1;lab="à la dizaine";}
else{x=r6(R.int(2,9)+0.95+R.int(1,4)/ 1000);p=1;lab="au dixième";}
const e=10**p,v=r6(Math.round(x*e)/ e),vt=p>0?v.toFixed(p).replace(".","{,}"):D(v);
return Qv("Arrondis "+M(D(x))+" "+lab+".",v,"On regarde le chiffre juste après le rang demandé : 5 ou plus, on augmente de 1 (avec la retenue). "+M(D(x)+" \\approx "+vt)+".",
{ctx:"arr-piege",guide:[GS("Troncature "+lab+" (on coupe) ?",r6(Math.floor(x*e)/ e),M(D(r6(Math.floor(x*e)/ e)))+"."),GS("Arrondi ?",v,M(vt)+".")],traps:[TR(r6(Math.floor(x*e)/ e),"Le chiffre suivant est 5 ou plus : on arrondit au-dessus."),TR(r6(Math.round(x*e*10)/(e*10)),"Vérifie le rang demandé : "+lab+".")]});};
add("decarr",1,[B("decarr",1,/au dixième\./,"arr-dixieme"),B("decarr",1,/à l'unité\./,"arr-unite"),B("decarr",1,/au centième\./,"arr-centieme"),B("decarr",2,/On encadre/,"encadrer"),defautExces(false),piegeArr]);
add("decarr",2,[B("decarr",3,/au centième\./,"retenue"),B("decarr",2,/plus grand nombre à deux chiffres/,"plusgrand-arr"),B("decarr",2,/On encadre/,"encadrer"),encadrerDiz,defautExces(false),piegeArr]);
add("decarr",3,[B("decarr",3,/au centième\./,"retenue"),B("decarr",3,/à la (dizaine|centaine)\./,"dizaine-centaine"),defautExces(true),piegeArr,B("decarr",2,/plus grand nombre à deux chiffres/,"plusgrand-arr")]);
T9.decarr=[["Arrondir à l'unité, au dixième, au centième (avec retenue)",["arr-dixieme","arr-unite","arr-centieme","retenue"]],["Encadrer, valeur approchée par défaut ou par excès",["encadrer","encadrer-dizaine","defaut-exces","plusgrand-arr"]],["Arrondir à la dizaine, à la centaine, cas pièges",["arr-piege","dizaine-centaine"]]];
C9.decarr=["Arrondir, encadrer, par défaut ou par excès","Encadrer à la dizaine, plus grand nombre qui s'arrondit à…","Retenues, dizaines et centaines, au millième par excès"];


const placerVirgule=(fin)=>()=>{const a=fin?r6(R.int(11,99)/ 10):R.int(11,99),b=r6(R.int(101,999)/ 10),p=r6(a*b),dig=String(p).replace(".","");
if(Number.isInteger(p)||a%10===0||(fin&&Number.isInteger(a)))return null;
const A=Math.round(a/(a>=10?10:1))*(a>=10?10:1),Bb=Math.round(b/ 10)*10;
return Qv("La calculatrice de Noé n'affiche plus la virgule : pour "+M(D(a)+" \\cdot "+D(b))+", elle montre les chiffres "+M(dig)+". Grâce à un ordre de grandeur, écris le bon résultat.",p,"Ordre de grandeur : "+M(D(a)+" \\cdot "+D(b)+" \\approx "+A+" \\cdot "+Bb+" = "+D(A*Bb))+". Le résultat est donc "+M(D(p))+".",
{ctx:"placer-virgule",guide:[GS("Ordre de grandeur "+M(A+" \\cdot "+Bb)+" ?",A*Bb,M(D(A*Bb))+"."),GS("Le résultat (proche de cet ordre de grandeur) ?",p,M(D(p))+".")],traps:[TR(r6(p*10),"Compare avec l'ordre de grandeur "+D(A*Bb)+" : dix fois trop grand."),TR(r6(p/ 10),"Compare avec l'ordre de grandeur "+D(A*Bb)+" : dix fois trop petit.")]});};
add("ordgr",1,[old("ordgr",1,["arrondir"]),old("ordgr",1,["somme","difference"]),old("ordgr",1,["achats"]),old("ordgr",2,["produit"]),old("ordgr",2,["verifier"])]);
add("ordgr",2,[old("ordgr",2,["verifier"]),old("ordgr",2,["produit"]),old("ordgr",2,["essence"]),placerVirgule(false),old("ordgr",1,["difference","somme"])]);
add("ordgr",3,[old("ordgr",3,["fois-decimal"]),old("ordgr",3,["partage","quotient"]),placerVirgule(true),old("ordgr",2,["verifier"]),old("ordgr",1,["achats"])]);
T9.ordgr=[["Arrondir, estimer une somme ou une différence",["arrondir","somme","difference","achats"]],["Estimer un produit ou un quotient",["produit","essence","fois-decimal","partage","quotient"]],["Vérifier un calcul, placer la virgule",["verifier","placer-virgule"]]];
C9.ordgr=["Arrondir, estimer une somme, un produit","Vérifier un calcul, placer la virgule","Estimer un quotient, × un décimal, placer la virgule"];


const regrouper=(n4)=>()=>{const x1=r6(R.int(11,89)/ 10+R.int(1,9)/ 100),i1=Math.ceil(x1)+R.int(0,3),x2=r6(i1-x1),y1=r6(R.int(11,59)/ 10),i2=Math.ceil(y1)+R.int(0,4),y2=r6(i2-y1);
if([x1,x2,y1,y2].some((v)=>Number.isInteger(v)||v<0.3))return null;const L=n4?[x1,y1,x2,y2]:[x1,y1,x2],s=r6(L.reduce((a,b)=>a+b,0));
return Qv("Calcule astucieusement (regroupe les termes qui donnent un nombre entier) : "+M(L.map(D).join(" + ")),s,"On regroupe : "+M("("+D(x1)+" + "+D(x2)+") = "+i1)+(n4?" et "+M("("+D(y1)+" + "+D(y2)+") = "+i2):"")+" ; total "+M(D(s))+".",
{ctx:"regrouper",guide:[GS(M(D(x1)+" + "+D(x2))+" = ?",i1,M(i1)+"."),GS("Total ?",s,M(D(s))+".")],traps:[TR(r6(s-1),"Vérifie les retenues."),TR(r6(s+0.1),"Aligne les virgules.")]});};
const ecartsTab=()=>{const[obj,unit]=pk([["bonhomme de neige","m"],["bougie","cm"]]),n=4,dep=[],fin=[];
for(let i=0;i<n;i++){const d0=unit==="m"?r6(R.int(140,240)/ 100):r6(R.int(150,250)/ 10),dd=unit==="m"?r6(R.int(12,68)/ 100+(R.rand()<0.5?0.005:0)):r6(R.int(12,95)/ 10);dep.push(d0);fin.push(r6(d0-dd));}
const diff=dep.map((d,i)=>r6(d-fin[i])),mx=Math.max(...diff);if(diff.filter((x)=>x===mx).length>1||new Set(diff).size<4)return null;const im=diff.indexOf(mx);
const tab="<table class='tab'><tr><th></th><th>au départ</th><th>2 jours après</th></tr>"+dep.map((d,i)=>"<tr><td>"+obj.replace(/^./,(c)=>c.toUpperCase())+" "+(i+1)+"</td><td>"+Dt(d)+" "+unit+"</td><td>"+Dt(fin[i])+" "+unit+"</td></tr>").join("")+"</table>";
return Qv("On mesure la hauteur de quatre objets ("+obj+"s) au départ, puis deux jours après :"+tab+"De combien (en "+unit+") a diminué celui qui a le plus diminué ?",mx,"Diminutions : "+diff.map((x,i)=>"n° "+(i+1)+" : "+M(D(x))).join(" ; ")+". La plus grande : "+M(D(mx))+" "+unit+" (n° "+(im+1)+").",
{ctx:"ecarts-tableau",guide:[GS("Diminution du n° 1 (départ − après) ?",diff[0],M(D(dep[0])+" - "+D(fin[0])+" = "+D(diff[0]))+"."),GS("La plus grande diminution ?",mx,M(D(mx))+" (n° "+(im+1)+").")],traps:[TR(Math.min(...diff),"C'est la plus petite diminution."),TR(r6(Math.max(...dep)-Math.min(...fin)),"Calcule la diminution de chaque objet séparément.")]});};
const okPos=(q)=>sansNeg(q);
add("decadd",1,[old("decadd",1,["calcul"]),old("decadd",1,["complete"]),old("decadd",1,["monnaie"]),regrouper(false),old("decadd",2,["ecart-lancer","ecart-course","ecart-saut"])]);
add("decadd",2,[old("decadd",2,["calcul"]),old("decadd",2,["colis","ruban","bouteille"]),old("decadd",2,["ecart-lancer","ecart-course","ecart-saut"]),old("decadd",3,["parenthese"]),regrouper(true)]);
add("decadd",3,[old("decadd",3,["budget"]),old("decadd",3,["enchainement"]),old("decadd",3,["temperature"],null,okPos),old("decadd",3,["parenthese"]),ecartsTab,regrouper(true)]);
T9.decadd=[["Additionner, soustraire (aligner les virgules)",["calcul","complete","enchainement"]],["Parenthèses, regrouper astucieusement",["parenthese","regrouper"]],["Problèmes (monnaie, écarts, budget, tableaux)",["monnaie","colis","ruban","bouteille","ecart-lancer","ecart-course","ecart-saut","temperature","budget","ecarts-tableau"]]];
C9.decadd=["Calculer, compléter, rendre la monnaie, regrouper","Soustractions, écarts, parenthèses","Budget, températures, tableau d'écarts (épreuve)"];


const signe=()=>{const n=R.int(101,9999);if(n%10===0)return null;const x=r6(n/ pk([10,100])),k=pk([10,100,1000,0.1,0.01]),mul=R.rand()<0.5,y=r6(mul?x*k:x/ k);
if(y>=1e5||y<0.001)return null;
return QC("Complète par le bon signe : "+M(D(x)+" \\ \\ldots\\ \\ "+D(k)+" = "+D(y)),[[M("\\cdot")+" (multiplier)","Avec "+M("\\cdot "+D(k))+" on obtiendrait "+M(D(r6(x*k)))+"."],[M(":")+" (diviser)","Avec "+M(": "+D(k))+" on obtiendrait "+M(D(r6(x/ k)))+"."]].map((o,i,a)=>(mul?a[i]:a[1-i])),
(mul?"Multiplier":"Diviser")+" par "+M(D(k))+" : "+M(D(x)+(mul?" \\cdot ":" : ")+D(k)+" = "+D(y))+".","signe");};
add("dec10",1,[B("dec10",1,/Calcule : .*\\cdot (10|100|1000)\\\)/,"fois-10"),B("dec10",1,/Par quel nombre/,"par-quel"),B("dec10",1,/Complète : .*\\cdot/,"complete-fois"),B("dec10",2,/Calcule : .*: (10|100|1000)\\\)/,"div-10"),B("dec10",3,/Calcule : .*0\{,\}1\\\)/,"fois-01")]);
add("dec10",2,[B("dec10",2,/Un paquet de/,"paquet"),old("dec10",2,["erreur"]),B("dec10",2,/Complète : /,"complete-div"),B("dec10",2,/Calcule : /,"div-10"),B("dec10",3,/Calcule : .*0\{,\}1\\\)/,"fois-01")]);
add("dec10",3,[B("dec10",3,/Calcule : /,"fois-01"),B("dec10",3,/Par quel nombre/,"par-quel-01"),signe,old("dec10",2,["erreur"]),B("dec10",2,/Complète : /,"complete-div")]);
T9.dec10=[["Multiplier par 10, 100, 1000",["fois-10"]],["Diviser par 10, 100, 1000",["div-10","paquet","erreur"]],["Multiplier ou diviser par 0,1 ; 0,01 ; 0,001",["fois-01"]],["Retrouver le facteur, le nombre ou le signe",["par-quel","par-quel-01","complete-fois","complete-div","signe"]]];
C9.dec10=["× 10, 100, 1000, retrouver le facteur, : 10","÷ 10, 100, 1000, compléter, paquet de feuilles","× et : par 0,1 ; 0,01, retrouver le signe (épreuve)"];


const produitConnu=()=>{const a=R.int(12,89),b=R.int(11,99)*pk([1,10]);if(a%10===0||b%100===0)return null;const p=a*b,ka=pk([0,1,2]),kb=pk([0,1,2,3]);if(ka+kb===0)return null;const x=r6(a/ 10**ka),y=r6(b/ 10**kb),v=r6(x*y);
return Qv("Sachant que "+M(a+" \\cdot "+D(b)+" = "+D(p))+", combien vaut "+M(D(x)+" \\cdot "+D(y))+" ?",v,"Les mêmes chiffres ; "+[[x,ka],[y,kb]].filter((z)=>z[1]).map((z)=>M(D(z[0]))+" est "+M(D(10**z[1]))+" fois plus petit").join(", ")+" : on divise "+M(D(p))+" par "+M(D(10**(ka+kb)))+". "+M(D(x)+" \\cdot "+D(y)+" = "+D(v))+".",
{ctx:"produit-connu",guide:[GS("Par combien le produit est-il divisé ?",10**(ka+kb),M(D(10**ka)+" \\cdot "+D(10**kb)+" = "+D(10**(ka+kb)))+"."),GS("Résultat ?",v,M(D(v))+".")],traps:[TR(r6(v*10),"Compte les rangs : le produit est divisé par "+D(10**(ka+kb))+"."),TR(r6(v/ 10),"Compte les rangs : le produit est divisé par "+D(10**(ka+kb))+".")]});};
const divPosee=()=>{const[d,q]=pk([[3.5,1.7],[0.35,2.1],[2.3,7.4],[1.5,3.8],[0.25,6.4],[4.5,2.6],[0.12,3.5],[2.4,3.6],[0.45,1.8],[1.6,4.5]]),qq=r6(q+pk([0,0,0.1,-0.1,0.2])),a=r6(d*qq);if(String(a).split(".")[1]&&String(a).split(".")[1].length>3)return null;
const k=(String(d).split(".")[1]||"").length,e=10**k;
return Qv("Calcule sans calculatrice (pose la division) : "+M(D(a)+" : "+D(d)),qq,"On rend le diviseur entier : "+M(D(a)+" : "+D(d)+" = "+D(r6(a*e))+" : "+D(r6(d*e)))+" = "+M(D(qq))+".",
{ctx:"pose",guide:[GS("Par combien multiplie-t-on les deux nombres pour que le diviseur soit entier ?",e,M(e)+"."),GS(M(D(r6(a*e))+" : "+D(r6(d*e)))+" = ?",qq,M(D(qq))+".")],traps:[TR(r6(qq*10),"Vérifie avec un ordre de grandeur : "+M(D(d)+" \\cdot "+D(qq*10))+" est trop grand."),TR(r6(qq/ 10),"Vérifie : "+M(D(d)+" \\cdot "+D(r6(qq/ 10)))+" est trop petit.")]});};
const quotientConnu=()=>{const d=R.int(12,48),q=R.int(13,89),a=d*q,k=pk([1,2]);const x=r6(a/ 10**k),y=r6(d/ 10**k);
return Qv("Sachant que "+M(D(a)+" : "+d+" = "+q)+", combien vaut "+M(D(x)+" : "+D(y))+" ?",q,"On a divisé les deux nombres par "+M(D(10**k))+" : le quotient ne change pas, "+M(q)+".",
{ctx:"quotient-connu",shownOk:true,guide:[GS("Par combien a-t-on divisé le dividende et le diviseur ?",10**k,M(D(10**k))+"."),GS("Le quotient ?",q,"Il ne change pas : "+M(q)+".")],traps:[TR(r6(q/ 10**k),"Dividende et diviseur sont divisés par le même nombre : le quotient ne change pas."),TR(r6(q/ 10**(2*k)),"Le quotient ne change pas.")]});};
add("decmul",1,[old("decmul",1,["calcul"]),old("decmul",1,["puissance10"]),old("decmul",1,["achat"]),old("decmul",2,["aire"])]);
add("decmul",2,[old("decmul",2,["calcul"]),old("decmul",2,["erreur"]),old("decmul",2,["fromage","tissu"]),old("decmul",2,["tapis"]),produitConnu]);
add("decmul",3,[old("decmul",3,["petit"]),old("decmul",3,["grammes"]),old("decmul",3,["carre"]),produitConnu]);
T9.decmul=[["Multiplier des décimaux (placer la virgule)",["calcul","puissance10","petit","erreur","produit-connu"]],["Aires (rectangle, carré)",["aire","tapis","carre"]],["Prix (quantité · prix unitaire)",["achat","fromage","tissu","grammes"]]];
C9.decmul=["Produits, × 100, prix, aires","Placer la virgule, produit connu, prix","Petits décimaux, grammes, carrés (épreuve)"];
add("decdiv",1,[old("decdiv",1,["calcul"]),old("decdiv",1,["puissance10"]),old("decdiv",1,["facture","dépense","cadeau"]),quotientConnu]);
add("decdiv",2,[old("decdiv",2,["calcul"]),old("decdiv",2,["complete"]),old("decdiv",2,["sachets","barre","verres"]),quotientConnu,divPosee]);
add("decdiv",3,[old("decdiv",3,["calcul"]),old("decdiv",3,["prixkilo"]),old("decdiv",3,["inverse"]),divPosee]);
T9.decdiv=[["Diviser par un entier, par 10, 100, 0,01…",["puissance10","inverse","quotient-connu"]],["Diviser par un décimal (rendre le diviseur entier)",["calcul","complete","pose"]],["Problèmes (partage, contenants, prix au kilo)",["facture","dépense","cadeau","sachets","barre","verres","prixkilo"]]];
C9.decdiv=["÷ un entier, ÷ 100, partages, quotient connu","÷ un décimal, compléter, contenants, division posée","÷ 0,05, ÷ 0,01, prix au kilo, division posée (épreuve)"];


const courses=()=>{const m1=pk([0.65,0.45,0.35,0.85]),p1=pk([15.2,18.4,22,16.8]),m2=pk([0.25,0.5]),p2=pk([3.2,4.8,6.4]),n=R.int(4,8),b=pk([0.35,0.4,0.45,0.55,0.6]),tot=r6(m1*p1+m2*p2+n*b);
if(String(tot).split(".")[1]&&String(tot).split(".")[1].length>2)return null;
return Qv("Liste de courses : "+M(D(m1))+" kg de gruyère à "+M(D(p1))+" CHF le kg, "+M(D(m2))+" kg de beurre à "+M(D(p2))+" CHF le kg et "+M(n)+" bananes. On paie en tout "+M(D(tot))+" CHF. Quel est le prix d'une banane (en CHF) ?",b,
"Gruyère : "+M(D(m1)+" \\cdot "+D(p1)+" = "+D(r6(m1*p1)))+" ; beurre : "+M(D(m2)+" \\cdot "+D(p2)+" = "+D(r6(m2*p2)))+" ; bananes : "+M(D(tot)+" - "+D(r6(m1*p1))+" - "+D(r6(m2*p2))+" = "+D(r6(n*b)))+" ; une banane : "+M(D(r6(n*b))+" : "+n+" = "+D(b))+" CHF.",
{ctx:"courses",guide:[GS("Prix du gruyère (CHF) ?",r6(m1*p1),M(D(r6(m1*p1)))+"."),GS("Prix du beurre (CHF) ?",r6(m2*p2),M(D(r6(m2*p2)))+"."),GS("Prix des "+n+" bananes (CHF) ?",r6(n*b),M(D(r6(n*b)))+"."),GS("Une banane (CHF) ?",b,M(D(b))+".")],traps:[TR(r6(n*b),"C'est le prix des "+n+" bananes : divise par "+n+"."),TR(r6(tot/ n),"Retire d'abord le gruyère et le beurre.")]});};
const bateau=()=>{const m=r6(R.int(20000,45000)/ 1000),n=R.int(120,300),c=pk([0.65,0.45,0.8,0.35,1.25]),v=r6(m+n*c);
return Qv("Un bateau vide pèse "+M(D(m))+" tonnes. On le charge de "+M(n)+" caisses de "+M(D(c))+" tonne chacune. Quelle est la masse du bateau chargé (en t) ?",v,"Caisses : "+M(n+" \\cdot "+D(c)+" = "+D(r6(n*c)))+" t ; bateau chargé : "+M(D(m)+" + "+D(r6(n*c))+" = "+D(v))+" t.",
{ctx:"bateau",guide:[GS("Masse des caisses (t) ?",r6(n*c),M(D(r6(n*c)))+"."),GS("Bateau chargé (t) ?",v,M(D(v))+".")],traps:[TR(r6(n*c),"Ajoute la masse du bateau vide."),TR(r6(m+c),"Il y a "+n+" caisses.")]});};
const bd=()=>{const n=pk([32,24,16,12]),u=pk([9.5,8.5,12.5,7.5,11.5]),p=r6(n*u),k=R.int(5,19);if(k===n)return null;
return Qv("Lisa a acheté "+M(n)+" bandes dessinées pour "+M(D(p))+" CHF. Toutes coûtent le même prix. Combien Jack paiera-t-il pour "+M(k)+" bandes dessinées (en CHF) ?",r6(k*u),"Prix d'une bande dessinée : "+M(D(p)+" : "+n+" = "+D(u))+" CHF ; "+M(k+" \\cdot "+D(u)+" = "+D(r6(k*u)))+" CHF.",
{ctx:"bd",guide:[GS("Prix d'une bande dessinée (CHF) ?",u,M(D(u))+"."),GS("Prix de "+k+" bandes dessinées (CHF) ?",r6(k*u),M(D(r6(k*u)))+".")],traps:[TR(u,"C'est le prix d'une seule bande dessinée."),TR(r6(p*k/ 10),"Calcule d'abord le prix d'une bande dessinée (divise par "+n+").")]});};
const stade=()=>{const t=pk([400,450,650,800]),a=R.int(5,9),b=R.int(2,4),f=r6(R.int(12,45)/ 10),tot=r6((a+b)*t/ 1000+f);
return Qv("Elena court deux fois par semaine. Le mercredi, elle fait "+M(a)+" tours de stade ; le samedi, "+M(b)+" tours de stade, puis "+M(D(f))+" km en forêt. Un tour de stade mesure "+M(t)+" m. Combien de kilomètres court-elle par semaine ?",tot,
"Tours : "+M((a+b)+" \\cdot "+t+" = "+D((a+b)*t))+" m "+M("= "+D(r6((a+b)*t/ 1000)))+" km ; avec la forêt : "+M(D(r6((a+b)*t/ 1000))+" + "+D(f)+" = "+D(tot))+" km.",
{ctx:"stade",guide:[GS("Distance des tours de stade (en m) ?",(a+b)*t,M(D((a+b)*t))+" m."),GS("En km ?",r6((a+b)*t/ 1000),M(D(r6((a+b)*t/ 1000)))+" km."),GS("Total de la semaine (km) ?",tot,M(D(tot))+" km.")],traps:[TR(r6((a+b)*t+f),"Convertis les mètres en kilomètres avant d'ajouter."),TR(r6(a*t/ 1000),"Compte aussi le samedi.")]});};
add("decprob",1,[B("decprob",1,/sac de farine/,"farine"),B("decprob",1,/cahier coûte/,"cahier"),B("decprob",1,/verre contient/,"verre"),bateau,bd]);
add("decprob",2,[B("decprob",2,/taxi/,"taxi"),B("decprob",2,/Tu achètes/,"rendu"),B("decprob",2,/Tu as/,"cinema"),stade,bd]);
add("decprob",3,[B("decprob",3,/corde/,"corde"),B("decprob",3,/offrent un cadeau/,"cadeau"),B("decprob",3,/addition/,"addition"),courses,stade,B("decprob",2,/Tu as/,"cinema")]);
T9.decprob=[["Une opération (prix, masse, contenance)",["farine","cahier","verre"]],["Plusieurs étapes (achats, rendu de monnaie)",["bateau","taxi","rendu","cinema"]],["Changer d'unité en cours de route",["stade"]],["Partager, retrouver une valeur inconnue",["corde","cadeau","addition","courses","bd"]]];
C9.decprob=["Prix, masses et contenances, bateau chargé","Rendu de monnaie, taxi, tours de stade, bandes dessinées","Partages, liste de courses (épreuve)"];


const p10=()=>{const k=pk([1,2,3]);if(k===1){const a=R.int(2,9),e=R.int(3,5),b=R.int(1,9),f=R.int(1,e-1),v=a*10**e+b*10**f;return Qv("Calcule : "+M(a+" \\cdot 10^"+e+" + "+b+" \\cdot 10^"+f),v,M("10^"+e+" = "+D(10**e))+" et "+M("10^"+f+" = "+D(10**f))+" : "+M(D(a*10**e)+" + "+D(b*10**f)+" = "+D(v))+".",{ctx:"puiss10",guide:[GS(M(a+" \\cdot 10^"+e)+" = ?",a*10**e,M(D(a*10**e))+"."),GS(M(b+" \\cdot 10^"+f)+" = ?",b*10**f,M(D(b*10**f))+"."),GS("Somme ?",v,M(D(v))+".")],traps:[TR(a*10*e+b*10*f,"Une puissance de 10 n'est pas un produit par l'exposant."),TR((a+b)*10**e,"Les deux puissances de 10 sont différentes.")]});}
if(k===2){const e=R.int(2,4),v=r6(0.1**e);return Qv("Calcule : "+M("0{,}1^"+e),v,M("0{,}1^"+e+" = "+Array(e).fill("0{,}1").join(" \\cdot ")+" = "+D(v))+" : "+M(e)+" chiffres après la virgule.",{ctx:"puiss10",guide:[GS("Combien de chiffres après la virgule ?",e,M(e)+" (autant que l'exposant)."),GS("Résultat ?",v,M(D(v))+".")],traps:[TR(r6(0.1*e),"Une puissance n'est pas un produit par l'exposant."),TR(r6(v*10),"Il faut "+e+" chiffres après la virgule.")]});}
const b=pk([2,3,5]),e=b===2?R.int(5,7):b===3?R.int(3,4):3,v=b**e;return Qv("Complète : "+M(b+"^{\\,?} = "+v),e,M(v+" = "+Array(e).fill(b).join(" \\cdot ")+" = "+b+"^"+e)+".",{ctx:"exposant",guide:[GS("Combien de fois "+b+" comme facteur ?",e,M(e)+".")],traps:[TR(v/ b,"L'exposant compte les facteurs."),TR(e+1,"Compte les facteurs "+b+".")]});};
const compPow=()=>{const[a,b]=pk([[2,5],[3,4],[2,6],[4,3],[5,3],[2,7],[3,5]]),x=a**b,y=b**a;if(x===y)return null;
return Qv("Lequel est le plus grand : "+M(a+"^"+b)+" ou "+M(b+"^"+a)+" ? Donne sa valeur.",Math.max(x,y),M(a+"^"+b+" = "+x)+" et "+M(b+"^"+a+" = "+y)+" : le plus grand vaut "+M(Math.max(x,y))+".",
{ctx:"comparer",guide:[GS(M(a+"^"+b)+" = ?",x,M(Array(b).fill(a).join(" \\cdot ")+" = "+x)+"."),GS(M(b+"^"+a)+" = ?",y,M(Array(a).fill(b).join(" \\cdot ")+" = "+y)+"."),GS("Le plus grand ?",Math.max(x,y),M(Math.max(x,y))+".")],traps:[TR(Math.min(x,y),"C'est le plus petit."),TR(a*b,"Une puissance n'est pas un produit.")]});};
const cubeDec=()=>{const k=pk([1,2]);if(k===1){const c=pk([1.2,1.5,0.5,2.5,0.3]),v=r6(c**3);return Qv("Un cube a des arêtes de "+M(D(c))+" cm. Calcule son volume "+M("c^3")+" (en cm³).",v,M(D(c)+"^3 = "+D(c)+" \\cdot "+D(c)+" \\cdot "+D(c)+" = "+D(v))+" cm³.",{ctx:"cube-dec",guide:[GS(M(D(c)+"^2")+" = ?",r6(c*c),M(D(r6(c*c)))+"."),GS(M(D(c)+"^3")+" = ?",v,M(D(v))+".")],traps:[TR(r6(3*c),"Le cube n'est pas le triple."),TR(r6(c*c),"C'est le carré ; il faut encore multiplier par "+D(c)+".")]});}
const a=pk([1.5,0.5,1.2,2.5]),b=pk([0.2,0.3,0.5]),v=r6(a*a+b**3);return Qv("Calcule : "+M(D(a)+"^2 + "+D(b)+"^3"),v,M(D(a)+"^2 = "+D(r6(a*a)))+" ; "+M(D(b)+"^3 = "+D(r6(b**3)))+" ; somme "+M(D(v))+".",{ctx:"cube-dec",guide:[GS(M(D(a)+"^2")+" = ?",r6(a*a),M(D(r6(a*a)))+"."),GS(M(D(b)+"^3")+" = ?",r6(b**3),M(D(r6(b**3)))+"."),GS("Somme ?",v,M(D(v))+".")],traps:[TR(r6(2*a+3*b),"Une puissance n'est pas un produit par l'exposant."),TR(r6(a*a+b*b),"L'exposant de "+D(b)+" est 3.")]});};
add("pow9",1,[B("pow9",1,/élevé au carré/,"racine"),B("pow9",1,/Calcule : /,"puiss-ent"),B("pow9",1,/le (carré|cube) de/,"carre-cube"),compPow,p10,B("pow9",2,/Calcule : /,"puiss-dec")]);
add("pow9",2,[B("pow9",2,/puissance de 10/,"puiss10-exp"),B("pow9",2,/Calcule : /,"puiss-dec"),old("pow9",2,["erreur"]),p10,compPow]);
add("pow9",3,[B("pow9",3,/Calcule : /,"enchainer"),cubeDec,p10,old("pow9",2,["erreur"])]);
T9.pow9=[["Carrés et cubes (et retrouver la base)",["racine","puiss-ent","carre-cube","comparer"]],["Puissances de 10, exposant manquant",["puiss10","puiss10-exp","exposant"]],["Puissances de décimaux",["puiss-dec","cube-dec"]],["Enchaîner des puissances (priorités)",["enchainer","erreur"]]];
C9.pow9=["Carrés, cubes, comparer, puissances de 10","Puissances de décimaux, de 10, erreurs","Enchaînements, cubes de décimaux, exposant manquant"];


const vocab=()=>{if(R.rand()<0.5){const a=R.int(3,9),b=R.int(3,9),p=a*b;const[w,ok]=pk([["quotient",p+" : "+a+" = "+b],["produit",a+" \\cdot "+b+" = "+p],["différence",(p+b)+" - "+b+" = "+p],["somme",a+" + "+p+" = "+(a+p)]]);
const all=[["quotient","le résultat d'une division"],["produit","le résultat d'une multiplication"],["différence","le résultat d'une soustraction"],["somme","le résultat d'une addition"]];
return QC("Dans "+M(ok)+", comment s'appelle le résultat ?",[[w,""]].concat(all.filter((x)=>x[0]!==w).map((x)=>[x[0],(x[0]==="somme"||x[0]==="différence"?"La ":"Le ")+x[0]+" est "+x[1]+"."])),"C'est "+all.find((x)=>x[0]===w)[1]+" : "+(w==="somme"||w==="différence"?"la ":"le ")+w+".","vocabulaire");}
const s=R.int(14,40),d=2*R.int(1,6)+(s%2),a=(s+d)/ 2;if(a-d<1)return null;
return Qv("La somme de deux nombres est "+M(s)+" et leur différence est "+M(d)+". Quel est le plus grand des deux ?",a,"Le plus grand dépasse l'autre de "+M(d)+" : "+M("("+s+" + "+d+") : 2 = "+a)+". Contrôle : "+M(a+" + "+(a-d)+" = "+s)+".",{ctx:"vocabulaire",guide:[GS("Si on enlève l'écart, il reste deux fois le petit : "+M(s+" - "+d)+" = ?",s-d,M(s-d)+"."),GS("Le petit ?",(s-d)/ 2,M((s-d)/ 2)+"."),GS("Le grand ?",a,M(a)+".")],traps:[TR(a-d,"C'est le plus petit."),TR(s-d,"Divise encore par 2.")]});};
const choisirExpr=(dur)=>()=>{const n=R.int(2,5),p=pk([2.5,1.5,3.2,1.8]),b=pk([10,20,50]),c=pk([1.5,2.4,0.8]);
if(!dur){if(n*p>=b)return null;return QC("Léa achète "+M(n)+" cahiers à "+M(D(p))+" CHF et paie avec un billet de "+M(b)+" CHF. Quelle expression donne la monnaie rendue ?",[[M(b+" - "+n+" \\cdot "+D(p)),""],[M("("+b+" - "+n+") \\cdot "+D(p)),"Les parenthèses font soustraire "+n+" de "+b+" : ce n'est pas la situation."],[M(n+" \\cdot "+D(p)+" - "+b),"C'est l'opposé : on enlève le prix des cahiers du billet."],[M(b+" - "+n+" + "+D(p)),"Le prix des cahiers est un produit."]],"Le prix des cahiers est "+M(n+" \\cdot "+D(p))+" ; on l'enlève du billet : "+M(b+" - "+n+" \\cdot "+D(p))+".","choisir-expr");}
if((n*p+c)*2>=b)return null;
return QC("Deux amis achètent chacun "+M(n)+" cahiers à "+M(D(p))+" CHF et un stylo à "+M(D(c))+" CHF. Ils paient ensemble avec un billet de "+M(b)+" CHF. Quelle expression donne la monnaie rendue ?",[[M(b+" - 2 \\cdot ("+n+" \\cdot "+D(p)+" + "+D(c)+")"),""],[M(b+" - 2 \\cdot "+n+" \\cdot "+D(p)+" + "+D(c)),"Le stylo est acheté par chacun : il faut des parenthèses."],[M(b+" - 2 \\cdot "+n+" \\cdot ("+D(p)+" + "+D(c)+")"),"Chacun achète un seul stylo, pas "+n+"."],[M("("+b+" - 2) \\cdot "+n+" \\cdot "+D(p)+" + "+D(c)),"On enlève la dépense du billet."]],"Dépense d'un ami : "+M(n+" \\cdot "+D(p)+" + "+D(c))+" ; des deux : le double ; on l'enlève du billet.","choisir-expr");};
add("tradexpr",1,[old("tradexpr",1,["somme-produit","double-somme"]),old("tradexpr",1,["triple-diff","quotient-somme"]),vocab,old("tradexpr",2,["litteral"]),choisirExpr(false)]);
add("tradexpr",2,[old("tradexpr",2,["prod-somme-diff","diff-prod-quot"]),old("tradexpr",2,["moitie-produit"]),old("tradexpr",2,["litteral"]),choisirExpr(false),old("tradexpr",3,["carre-somme2"])]);
add("tradexpr",3,[old("tradexpr",3,["carre-somme","somme-carres"]),old("tradexpr",3,["carre-diff","diff-carre","moitie-carre"]),choisirExpr(true),vocab]);
T9.tradexpr=[["Traduire puis calculer (somme, produit, double, quotient…)",["somme-produit","triple-diff","double-somme","quotient-somme","prod-somme-diff","diff-prod-quot","moitie-produit"]],["Écrire une expression (avec x)",["litteral","carre-diff","diff-carre","moitie-carre"]],["Carrés dans une phrase",["carre-somme2","carre-somme","somme-carres"]],["Vocabulaire des opérations, choisir l'expression d'un énoncé",["vocabulaire","choisir-expr"]]];
C9.tradexpr=["Somme, produit, double, vocabulaire des opérations","Phrases à deux opérations, expression d'un énoncé","Carrés, expressions avec x, énoncés à parenthèses"];


const LAD={long:[["km",1000],["hm",100],["dam",10],["m",1],["dm",0.1],["cm",0.01],["mm",0.001]],masse:[["t",1e6],["kg",1000],["hg",100],["dag",10],["g",1],["dg",0.1],["cg",0.01],["mg",0.001]],
aire:[["km^2",1e6],["ha",1e4],["a",100],["m^2",1],["dm^2",0.01],["cm^2",1e-4],["mm^2",1e-6]],cap:[["hL",100],["daL",10],["L",1],["dL",0.1],["cL",0.01],["mL",0.001]]};
const U=(u)=>"\\ \\text{"+u.replace(/\^2/,"}^2\\text{")+"}";
const intrus=(kind,ctx)=>()=>{const L=LAD[kind],base=pk(kind==="aire"?[3,4.5,2.7,0.8]:[4.3,3.2,2.75,7.3,0.56,12.5]),u0=pk(L.slice(1,4))[1],v=r6(base*u0);
const us=shf(L.filter((x)=>{const y=r6(v/ x[1]);return y>=0.0001&&y<=1e6&&String(y).replace(".","").replace(/^0+/,"").length<=7;})).slice(0,4);if(us.length<4)return null;
const ok=us.slice(0,3).map((x)=>M(D(r6(v/ x[1]))+U(x[0]))),bad=us[3],bv=r6(v/ bad[1]*pk([10,0.1,kind==="aire"?100:10]));if(bv>1e6||bv<0.0001)return null;
return QC("Parmi ces quatre mesures, laquelle n'est pas égale aux trois autres ?",[[M(D(bv)+U(bad[0])),""]].concat(ok.map((t)=>[t,"Elle vaut "+M(D(v)+U(kind==="long"?"m":kind==="masse"?"g":kind==="aire"?"m^2":"L"))+", comme les autres."])),
"Converties dans la même unité, trois mesures valent "+M(D(v)+U(kind==="long"?"m":kind==="masse"?"g":kind==="aire"?"m^2":"L"))+" ; l'intrus est "+M(D(bv)+U(bad[0]))+" ("+M(D(r6(v/ bad[1]))+U(bad[0]))+" serait juste).",ctx||"intrus");};
const camion=()=>{
const a=pk([1,1.5,2,3.5]),n1=8*R.int(10,30),m1=pk([12.5,25,50]),n2=40*R.int(1,3),m2=pk([250,500,750]),n3=R.int(20,100),m3=pk([0.02,0.05,0.25]),v=r6(a+n1*m1/ 1000+n2*m2/ 1e6+n3*m3);
return Qv("Un camion vide de "+M(D(a))+" t transporte "+M(n1)+" sacs de "+M(D(m1))+" kg, "+M(n2)+" cartons de "+M(m2)+" g et "+M(n3)+" caisses de "+M(D(m3))+" t. Quelle est la masse du camion chargé (en t) ?",v,
"Sacs : "+M(n1+" \\cdot "+D(m1)+" = "+D(n1*m1))+" kg "+M("= "+D(r6(n1*m1/ 1000)))+" t ; cartons : "+M(n2+" \\cdot "+m2+" = "+D(n2*m2))+" g "+M("= "+D(r6(n2*m2/ 1e6)))+" t ; caisses : "+M(D(r6(n3*m3)))+" t ; total "+M(D(v))+" t.",
{ctx:"camion",guide:[GS("Masse des sacs (en t) ?",r6(n1*m1/ 1000),M(D(r6(n1*m1/ 1000)))+" t."),GS("Masse des cartons (en t) ?",r6(n2*m2/ 1e6),M(D(r6(n2*m2/ 1e6)))+" t."),GS("Masse des caisses (en t) ?",r6(n3*m3),M(D(r6(n3*m3)))+" t."),GS("Total (en t) ?",v,M(D(v))+" t.")],traps:[TR(r6(a+n1*m1+n2*m2+n3*m3),"Convertis tout en tonnes avant d'additionner."),TR(r6(n1*m1/ 1000+n2*m2/ 1e6+n3*m3),"N'oublie pas le camion vide.")]});};
const terrain=(ha)=>()=>{const L=ha?R.int(12,48)*10:R.int(12,45),l=ha?R.int(8,30)*10:R.int(8,30),A=L*l,v=r6(A/(ha?1e4:100));
return Qv("Un terrain rectangulaire mesure "+M(L)+" m sur "+M(l)+" m. Quelle est son aire, en "+(ha?"hectares":"ares")+" ?",v,M(L+" \\cdot "+l+" = "+D(A))+" m² ; "+(ha?"1 ha = 10'000 m²":"1 a = 100 m²")+" : "+M(D(v))+(ha?" ha.":" a."),
{ctx:"terrain",guide:[GS("Aire en m² ?",A,M(D(A))+" m²."),GS("En "+(ha?"hectares":"ares")+" ?",v,M(D(v))+".")],traps:[TR(r6(A/(ha?100:10)),(ha?"1 ha = 10'000 m².":"1 a = 100 m² (un carré de 10 m de côté).")),TR(2*(L+l),"C'est le périmètre.")]});};
const carrelage=()=>{const c=pk([20,25,30,40,50]),L=pk([3,4,4.5,5,6]),l=pk([2,3,3.5,4]),A=r6(L*l),n=r6(A*1e4/(c*c));if(!Number.isInteger(n))return null;
return Qv("On carrelle une pièce de "+M(D(L))+" m sur "+M(D(l))+" m avec des carreaux carrés de "+M(c)+" cm de côté. Combien de carreaux faut-il ?",n,"Pièce : "+M(D(A))+" m² "+M("= "+D(r6(A*1e4)))+" cm² ; un carreau : "+M(c*c)+" cm² ; "+M(D(r6(A*1e4))+" : "+c*c+" = "+n)+".",
{ctx:"carrelage",guide:[GS("Aire de la pièce (en cm²) ?",r6(A*1e4),M(D(r6(A*1e4)))+" cm²."),GS("Aire d'un carreau (en cm²) ?",c*c,M(c*c)+" cm²."),GS("Nombre de carreaux ?",n,M(n)+".")],traps:[TR(r6(A*100/(c*c)),"1 m² = 10'000 cm² (et non 100)."),TR(r6(A/(c/ 100)),"Un carreau couvre une aire de "+c+" · "+c+" cm².")]});};
const sommeCap=()=>{const a=pk([1.2,0.75,2.5,1.5]),b=R.int(15,85),c=pk([3,4,6]),v=r6(a*100+b+c*10);
return Qv("Calcule en cL : "+M(D(a)+U("L")+" + "+b+U("cL")+" + "+c+U("dL")),v,M(D(a)+U("L")+" = "+D(r6(a*100))+U("cL"))+", "+M(c+U("dL")+" = "+c*10+U("cL"))+" ; total "+M(D(v))+" cL.",
{ctx:"somme-cap",guide:[GS(M(D(a)+U("L"))+" en cL ?",r6(a*100),M(D(r6(a*100)))+" cL."),GS(M(c+U("dL"))+" en cL ?",c*10,M(c*10)+" cL."),GS("Total (cL) ?",v,M(D(v))+" cL.")],traps:[TR(r6(a+b+c),"Convertis d'abord dans la même unité."),TR(r6(a*10+b+c*10),"1 L = 100 cL.")]});};
const bouteilles=()=>{const V=pk([3.75,2.4,1.8,4.2]),b=pk([7,7.5,5]),k=pk([6,12]),n=Math.floor(V*1e4/ b+1e-9),c=Math.ceil(n/ k);if(n%k===0)return null;
return Qv("Un vigneron transvase "+M(D(V))+" kL de vin dans des bouteilles de "+M(D(b))+" dL, puis range les bouteilles pleines par caisses de "+M(k)+". Combien de caisses lui faut-il (la dernière peut être incomplète) ?",c,
M(D(V)+U("kL")+" = "+D(r6(V*1e4))+U("dL"))+" ; "+M(D(r6(V*1e4))+" : "+D(b)+" \\approx "+D(Math.round(V*1e4/ b*10)/ 10))+" : "+M(n)+" bouteilles pleines ; "+M(n+" : "+k+" \\approx "+D(r6(Math.round(n/ k*100)/ 100)))+" : il faut "+M(c)+" caisses.",
{ctx:"bouteilles",guide:[GS(M(D(V))+" kL en dL ?",r6(V*1e4),M(D(r6(V*1e4)))+" dL."),GS("Nombre de bouteilles pleines ?",n,M(n)+"."),GS("Nombre de caisses ?",c,M(c)+" (on arrondit au-dessus).")],traps:[TR(Math.floor(n/ k),"La dernière caisse, incomplète, compte aussi."),TR(Math.ceil(V*100/ b/ k),"1 kL = 10'000 dL.")]});};
const trajetS=()=>{const t=[[R.int(8,15),R.int(10,59)],[R.int(1,4),R.int(10,59)],[R.int(12,25),R.int(10,59)],[R.int(3,8),R.int(10,59)]],s=t.reduce((a,[m,x])=>a+60*m+x,0),mm=Math.floor(s/ 60);
return Qv("Julien marche "+t[0][0]+" min "+t[0][1]+" s jusqu'au tram, attend "+t[1][0]+" min "+t[1][1]+" s, roule "+t[2][0]+" min "+t[2][1]+" s, puis marche encore "+t[3][0]+" min "+t[3][1]+" s. Combien de secondes dure son trajet en tout ?",s,
"Minutes : "+M(t.reduce((a,x)=>a+x[0],0))+" min ; secondes : "+M(t.reduce((a,x)=>a+x[1],0))+" s ; total "+M(mm)+" min "+M(s%60)+" s "+M("= "+mm+" \\cdot 60 + "+(s%60)+" = "+D(s))+" s.",
{ctx:"trajet-s",guide:[GS("Total des minutes ?",t.reduce((a,x)=>a+x[0],0),M(t.reduce((a,x)=>a+x[0],0))+" min."),GS("Total des secondes ?",t.reduce((a,x)=>a+x[1],0),M(t.reduce((a,x)=>a+x[1],0))+" s."),GS("Durée en secondes ?",s,M(D(s))+" s.")],traps:[TR(t.reduce((a,x)=>a+100*x[0]+x[1],0),"Une minute vaut 60 secondes, pas 100."),TR(t.reduce((a,x)=>a+x[0],0)*60,"Ajoute aussi les secondes.")]});};
const okLong=(q)=>/en (mm|cm|dm|m|km)\.$/.test(String(q.q).trim()),okMasse=(q)=>/en (mg|g|kg|t)\.$/.test(String(q.q).trim());
const Bf=(id,lv,ok,ctx)=>()=>{const fs=pool(id,lv);for(let t=0;t<60;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&ok(q))return Object.assign(q,{ctx,co:[9]});}return null;};
add("ulong",1,[Bf("ulong",1,okLong,"conv-long"),Bf("ulong",1,okMasse,"conv-masse"),B("ulong",3,/Calcule en mètres/,"calc-m"),intrus("long"),B("ulong",3,/piste/,"piste")]);
add("ulong",2,[Bf("ulong",2,okLong,"conv-long"),Bf("ulong",2,okMasse,"conv-masse"),intrus("masse"),B("ulong",3,/colis/,"colis")]);
add("ulong",3,[B("ulong",3,/piste/,"piste"),B("ulong",3,/colis/,"colis"),B("ulong",3,/Calcule en mètres/,"calc-m"),camion]);
T9.ulong=[["Convertir des longueurs, repérer l'intrus",["conv-long","calc-m","intrus"]],["Convertir des masses",["conv-masse"]],["Problèmes de longueurs (tours de piste)",["piste"]],["Problèmes de masses (colis, camion chargé)",["colis","camion"]]];
C9.ulong=["Convertir longueurs et masses, intrus","Conversions vers une unité plus grande, colis","Tours de piste, camion chargé (épreuve)"];
add("uaire",1,[B("uaire",1,/Convertis/,"conv-rang"),B("uaire",2,/Convertis/,"conv-2rangs"),terrain(false),intrus("aire")]);
add("uaire",2,[B("uaire",2,/Convertis/,"conv-2rangs"),old("uaire",2,["erreur"]),B("uaire",3,/Convertis/,"conv-ha"),terrain(false),intrus("aire")]);
add("uaire",3,[B("uaire",3,/Convertis/,"conv-ha"),terrain(true),carrelage,intrus("aire"),old("uaire",2,["erreur"])]);
T9.uaire=[["Convertir m², dm², cm², mm² (× 100 par rang)",["conv-rang","conv-2rangs","erreur"]],["Ares et hectares",["conv-ha","terrain"]],["Comparer des aires, carrelage",["intrus","carrelage"]]];
C9.uaire=["Convertir d'un ou deux rangs, ares, intrus","Deux rangs, erreur, ares et hectares","Hectares, carrelage d'une pièce (épreuve)"];
add("uvol",1,[B("uvol",1,/Convertis/,"cap"),B("uvol",2,/Convertis/,"vol"),sommeCap,B("uvol",3,/Convertis/,"vol-cap")]);
add("uvol",2,[B("uvol",2,/Convertis/,"vol"),B("uvol",3,/Convertis/,"vol-cap"),sommeCap,B("uvol",1,/Convertis/,"cap"),intrus("cap","intrus")]);
add("uvol",3,[bouteilles,B("uvol",3,/Convertis/,"vol-cap"),B("uvol",2,/Convertis/,"vol"),sommeCap,intrus("cap","intrus")]);
T9.uvol=[["Convertir des capacités (L, dL, cL, mL)",["cap","intrus"]],["Convertir des volumes (m³, dm³, cm³)",["vol"]],["Passer d'un volume à une capacité",["vol-cap"]],["Problèmes (bouteilles, sommes de capacités)",["somme-cap","bouteilles"]]];
C9.uvol=["Capacités, volumes, somme en cL","Volumes ↔ capacités, intrus","Bouteilles et caisses (épreuve)"];
add("utemps",1,[old("utemps",1,["car","rando","jeu","film"]),old("utemps",1,["course","musique","video"]),old("utemps",1,["match","train","cuisine"]),old("utemps",2,["conv","batterie","gps","appli"])]);
add("utemps",2,[old("utemps",2,["erreur"]),old("utemps",2,["conv-s","trajet","natation","concert"]),old("utemps",3,["train","car","avion"],"h"),old("utemps",3,["marathon","film","concert"],"s"),old("utemps",1,["match","cuisine"])]);
add("utemps",3,[old("utemps",3,["hms"]),old("utemps",3,["geneve","serie","rando"],"dec"),old("utemps",3,["train","car","avion"],"h"),old("utemps",3,["marathon","film","concert"],"s"),trajetS]);
T9.utemps=[["h, min, s → minutes ou secondes",["car","rando","jeu","film","course","musique","video","marathon-s","film-s","concert-s","hms"]],["Écriture décimale ↔ h et min",["conv","batterie","gps","appli","erreur","conv-s","trajet","natation","concert","geneve-dec","serie-dec","rando-dec"]],["Durées et horaires",["match","train","cuisine","train-h","car-h","avion-h","trajet-s"]]];
C9.utemps=["h min → min, s ; durées ; heures décimales","Décimal ↔ h min, horaires, h min s → s","h min s, arrondis, horaires, trajet en plusieurs étapes"];


const rectAigu=()=>{const a=R.int(21,69);return Qv("Dans un triangle rectangle, un angle aigu mesure "+M(a+"°")+". Que mesure l'autre angle aigu (en degrés) ?",90-a,"Les deux angles aigus d'un triangle rectangle sont complémentaires : "+M("90° - "+a+"° = "+(90-a)+"°")+".",{ctx:"rect-aigu",guide:[GS("Somme des deux angles aigus ?",90,M("180° - 90° = 90°")+"."),GS("L'autre angle ?",90-a,M((90-a)+"°")+".")],traps:[TR(180-a,"Il y a aussi l'angle droit : les deux angles aigus font 90° ensemble.")]});};
const isoEcart=()=>{const bb=R.int(36,58),dd=180-3*bb;if(dd<=0)return null;
return Qv("Dans un triangle isocèle, l'angle au sommet mesure "+M(dd+"°")+" de plus que chaque angle à la base. Que mesure l'angle au sommet (en degrés) ?",bb+dd,
"Base "+M("b")+", sommet "+M("b + "+dd+"°")+" : "+M("3b + "+dd+" = 180")+", "+M("b = "+bb+"°")+" ; sommet "+M((bb+dd)+"°")+".",{ctx:"iso-ecart",guide:[GS("Si on retire l'écart, il reste trois angles égaux : "+M("180 - "+dd)+" = ?",180-dd,M(180-dd)+"°."),GS("Un angle à la base ?",bb,M(bb+"°")+"."),GS("L'angle au sommet ?",bb+dd,M((bb+dd)+"°")+".")],traps:[TR(bb,"C'est un angle à la base."),TR(Math.round((180-dd)/ 2),"Les deux angles à la base sont égaux, et l'angle au sommet a "+dd+"° de plus.")]});};
const typeTri=()=>{const k=pk([1,2,3,4]);let A,ok,opts;
const T=[["rectangle isocèle","deux angles égaux et un angle droit"],["équilatéral","trois angles de 60°"],["isocèle (non rectangle)","deux angles égaux, pas d'angle droit"],["rectangle (non isocèle)","un angle droit, les autres différents"],["quelconque","trois angles différents, aucun droit"]];
if(k===1){A=[45,45,90];ok=0;}else if(k===2){A=[60,60,60];ok=1;}else if(k===3){const b=pk([35,40,50,55,70,75]);A=[b,b,180-2*b];ok=2;}else{const a=pk([25,32,37,58,64]);A=[a,90-a,90];ok=3;}
A=A.slice(0,2);
const c=180-A[0]-A[1];
opts=[T[ok]].concat(T.filter((_,i)=>i!==ok&&i!==4).slice(0,2)).map((t,i)=>[t[0],i?"Calcule le troisième angle ("+c+"°) : le triangle a "+T[ok][1]+".":""]);
return QC("Un triangle a deux angles de "+M(A[0]+"°")+" et "+M(A[1]+"°")+". Quel est ce triangle ?",opts,"Le troisième angle mesure "+M("180° - "+A[0]+"° - "+A[1]+"° = "+c+"°")+" : "+T[ok][1]+", le triangle est "+T[ok][0]+".","type-tri");};
const bissectrice=(dur)=>()=>{if(!dur){const a=2*R.int(23,79);return Qv("La bissectrice d'un angle de "+M(a+"°")+" le partage en deux. Combien mesure l'angle entre la bissectrice et un côté (en degrés) ?",a/ 2,"La bissectrice partage l'angle en deux angles égaux : "+M(a+"° : 2 = "+a/ 2+"°")+".",{ctx:"bissectrice",guide:[GS("Angle entre la bissectrice et un côté ?",a/ 2,M(a/ 2+"°")+".")],traps:[TR(a*2,"La bissectrice partage l'angle en deux."),TR(180-a,"Ce n'est pas le supplémentaire.")]});}
const a=2*R.int(15,50),b=2*R.int(15,50);if(a+b>=180||a===b)return null;const v=(a+b)/ 2;
return Qv("Deux angles adjacents mesurent "+M(a+"°")+" et "+M(b+"°")+". On trace la bissectrice de chacun. Quel angle forment les deux bissectrices (en degrés) ?",v,"Chaque bissectrice prend la moitié de son angle : "+M(a/ 2+"° + "+b/ 2+"° = "+v+"°")+".",{ctx:"bissectrice",guide:[GS("Moitié du premier angle ?",a/ 2,M(a/ 2+"°")+"."),GS("Moitié du second ?",b/ 2,M(b/ 2+"°")+"."),GS("Angle entre les bissectrices ?",v,M(v+"°")+".")],traps:[TR(a+b,"Chaque bissectrice ne garde que la moitié de son angle."),TR(Math.abs(a-b)/ 2,"Les deux moitiés s'additionnent.")]});};
const proprietes=()=>{const P=[["Ses diagonales ont la même longueur et se coupent en leur milieu, sans être perpendiculaires.","un rectangle (non carré)"],["Ses quatre côtés ont la même longueur, mais il n'a pas d'angle droit.","un losange (non carré)"],["Ses diagonales se coupent en leur milieu, sans être de même longueur ni perpendiculaires.","un parallélogramme quelconque"],["Ses diagonales sont perpendiculaires, de même longueur et se coupent en leur milieu.","un carré"]],k=R.int(0,3);
return QC("Un quadrilatère a la propriété suivante : « "+P[k][0]+" » De quel quadrilatère s'agit-il ?",[[P[k][1],""]].concat(P.filter((_,i)=>i!==k).map((p)=>[p[1],"Relis les propriétés des diagonales et des côtés."])),"C'est "+P[k][1]+".","proprietes");};
const paraCote=()=>{const a=R.int(5,19),b=R.int(3,14);if(a===b)return null;return Qv("Dans un parallélogramme "+M("ABCD")+", "+M("AB = "+a)+" cm et le périmètre mesure "+M(2*(a+b))+" cm. Combien mesure "+M("BC")+" (en cm) ?",b,"Les côtés opposés d'un parallélogramme sont égaux : "+M("2 \\cdot "+a+" + 2 \\cdot BC = "+2*(a+b))+", donc "+M("BC = "+b)+" cm.",{ctx:"para-cote",guide:[GS("Somme "+M("AB + CD")+" ?",2*a,M(2*a)+" cm (côtés opposés égaux)."),GS(M("BC + DA")+" ?",2*b,M(2*b)+" cm."),GS(M("BC")+" ?",b,M(b)+" cm.")],traps:[TR(2*(a+b)-a,"Il y a deux côtés de "+a+" cm (côtés opposés égaux)."),TR(2*b,"C'est BC + DA : divise par 2.")]});};
add("angtri",1,[old("angtri",1,["quadrilatere"]),old("angtri",1,["isocele"]),old("angtri",1,["triangle"]),old("angtri",2,["sommet"]),rectAigu]);
add("angtri",2,[old("angtri",2,["sommet"]),old("angtri",2,["parallelogramme"]),old("angtri",2,["exterieur"]),rectAigu,typeTri]);
add("angtri",3,[old("angtri",3,["proportion","ecarts"]),old("angtri",3,["trapeze","trois-egaux"]),isoEcart,typeTri]);
T9.angtri=[["Somme des angles d'un triangle (180°)",["triangle","exterieur","proportion","ecarts","rect-aigu"]],["Triangles particuliers (isocèle, équilatéral, rectangle)",["isocele","sommet","iso-ecart","type-tri"]],["Quadrilatères (somme 360°, parallélogramme, trapèze)",["quadrilatere","parallelogramme","trapeze","trois-egaux"]]];
C9.angtri=["Troisième angle, isocèle, quadrilatère, triangle rectangle","Angle au sommet, angle extérieur, nature d'un triangle","Angles proportionnels, écarts, isocèle (épreuve)"];


const mediatrice=()=>{if(R.rand()<0.5){const m=r6(R.int(31,89)/ 10),ab=r6(R.int(20,60)/ 10);if(ab>=2*m)return null;const v=r6(2*m+ab);
return Qv("Le point "+M("M")+" est sur la médiatrice du segment "+M("[AB]")+". On sait que "+M("MA = "+D(m))+" cm et "+M("AB = "+D(ab))+" cm. Quel est le périmètre du triangle "+M("ABM")+" (en cm) ?",v,
"Un point de la médiatrice est à égale distance de "+M("A")+" et de "+M("B")+" : "+M("MB = MA = "+D(m))+" cm. Périmètre : "+M(D(m)+" + "+D(m)+" + "+D(ab)+" = "+D(v))+" cm.",
{ctx:"mediatrice-perimetre",guide:[GS(M("MB")+" (en cm) ?",m,M("MB = MA = "+D(m))+" cm.")],traps:[TR(r6(m+ab/ 2+ab),"M est à égale distance de A et de B : MB = MA, pas la moitié de AB."),TR(r6(m+ab),"Le triangle a trois côtés : MA, MB et AB.")]});}
const h=R.int(14,82);return Qv("La bissectrice d'un angle le partage en deux angles de "+M(h+"°")+". Combien mesure l'angle de départ (en degrés) ?",2*h,"La bissectrice partage l'angle en deux angles ÉGAUX : l'angle mesure "+M("2 \\cdot "+h+"° = "+2*h+"°")+".",
{ctx:"bissectrice-inverse",guide:[GS("Combien d'angles de "+M(h+"°")+" forment l'angle de départ ?",2,"Deux angles égaux."),GS("Angle de départ ?",2*h,M(2*h+"°")+".")],traps:[TR(h/ 2,"La bissectrice donne la moitié : l'angle entier est le DOUBLE."),TR(180-h,"Ce n'est pas le supplémentaire.")]});};
add("angtype",1,[mediatrice,B("angtype",1,/angle plat est partagé/,"plat"),B("angtype",1,/angle droit est partagé/,"droit"),B("angtype",2,/pizza/,"pizza"),B("angtype",3,/sont aigus/,"aigus"),bissectrice(false)]);
add("angtype",2,[mediatrice,B("angtype",2,/Quatre angles/,"tour-4"),B("angtype",2,/Trois angles/,"tour-3"),B("angtype",3,/sont obtus/,"obtus"),bissectrice(false),B("angtype",1,/angle droit est partagé/,"droit")]);
add("angtype",3,[B("angtype",3,/sont obtus/,"obtus"),B("angtype",3,/droits ou plats/,"droits-plats"),B("angtype",3,/sont aigus/,"aigus"),bissectrice(true),B("angtype",1,/angle plat est partagé/,"plat"),B("angtype",2,/Quatre angles/,"tour-4")]);
T9.angtype=[["Types d'angles (aigu, droit, obtus, plat, rentrant)",["aigus","obtus","droits-plats"]],["Angles complémentaires, supplémentaires, autour d'un point",["plat","droit","tour-4","tour-3","pizza"]],["Bissectrice d'un angle, médiatrice",["bissectrice","bissectrice-inverse","mediatrice-perimetre"]]];
C9.angtype=["Partager un angle droit ou plat, bissectrice, types","Tour complet, angles obtus, bissectrice","Classer des angles, bissectrices de deux angles adjacents"];
add("quadri",1,[B("quadri",2,/un angle est le/,"multiple"),B("quadri",2,/de plus que son voisin/,"plus-de"),proprietes,paraCote,B("quadri",3,/Les diagonales d'un rectangle mesurent/,"diag-long")]);
add("quadri",2,[B("quadri",2,/un angle est le/,"multiple"),B("quadri",2,/de plus que son voisin/,"plus-de"),old("quadri",3,["rect-diag"]),paraCote,proprietes]);
add("quadri",3,[old("quadri",3,["rect-diag"]),old("quadri",3,["losange-diag"]),B("quadri",3,/Les diagonales d'un rectangle mesurent/,"diag-long"),proprietes,B("quadri",2,/de plus que son voisin/,"plus-de")]);
T9.quadri=[["Angles d'un parallélogramme",["multiple","plus-de"]],["Diagonales du rectangle et du losange",["diag-long","rect-diag","losange-diag"]],["Côtés et propriétés des quadrilatères particuliers",["proprietes","para-cote"]]];
C9.quadri=["Angles voisins, côtés opposés, propriétés","Angles, diagonales du rectangle, propriétés","Diagonales du rectangle et du losange (épreuve)"];


const gcd2=(a,b)=>(b?gcd2(b,a%b):a);
const communs=()=>{const g=pk([6,8,12,18,24]),a=g*pk([2,3,5]),b=g*pk([5,7,3]);if(gcd2(a,b)!==g||a===b)return null;let n=0;for(let d=1;d<=g;d++)if(g%d===0)n++;
return Qv("Combien de diviseurs communs les nombres "+M(a)+" et "+M(b)+" ont-ils ?",n,"Les diviseurs communs sont les diviseurs du PGDC "+M(g)+" : "+Array.from({length:g},(_,i)=>i+1).filter((d)=>g%d===0).join(", ")+", soit "+M(n)+".",
{ctx:"communs",guide:[GS("PGDC de "+a+" et "+b+" ?",g,M(g)+"."),GS("Nombre de diviseurs de "+g+" ?",n,M(n)+".")],traps:[TR(n-1,"Compte aussi 1 et le PGDC lui-même."),TR(g,"C'est le plus grand diviseur commun ; on demande combien il y en a.")]});};
const bouquets=()=>{const g=pk([6,8,9,12,15]),p=R.int(3,9),q=R.int(2,8);if(gcd2(p,q)!==1||p===q)return null;const a=g*p,b=g*q;
return Qv("Un fleuriste a "+M(a)+" roses et "+M(b)+" tulipes. Il fait le plus grand nombre possible de bouquets identiques, sans reste. Combien de roses y a-t-il dans chaque bouquet ?",p,"Nombre de bouquets = PGDC("+a+" ; "+b+") = "+M(g)+" ; roses par bouquet : "+M(a+" : "+g+" = "+p)+".",
{ctx:"bouquets",guide:[GS("Nombre de bouquets (PGDC) ?",g,M(g)+"."),GS("Roses par bouquet ?",p,M(p)+".")],traps:[TR(g,"C'est le nombre de bouquets."),TR(q,"C'est le nombre de tulipes par bouquet.")]});};
const lequelPremier=(gros)=>()=>{const P=gros?[101,103,107,109,113,127,131,137,139]:[41,43,47,53,59,61,67,71,73,79,83,89,97],N=gros?[111,117,119,121,133,143,129,141]:[49,51,57,63,69,77,81,87,91,93],p=pk(P),ns=shf(N).slice(0,3);
const why=(n)=>{for(let d=2;d<n;d++)if(n%d===0)return M(n+" = "+d+" \\cdot "+n/ d)+" : pas premier.";return"";};
return QC("Lequel de ces nombres est premier ?",[[M(p),""]].concat(ns.map((n)=>[M(n),why(n)])),M(p)+" n'est divisible ni par 2, ni par 3, ni par 5, ni par 7"+(gros?", ni par 11":"")+" : il est premier.","lequel-premier");};
add("arith",1,[B("arith",1,/Détermine le PGDC/,"pgdc"),B("arith",1,/Par quel nombre faut-il simplifier/,"simp-pgdc"),B("arith",1,/plus grand nombre qui divise/,"grand-div"),B("arith",2,/Détermine le PPMC/,"ppcm"),B("arith",3,/paver/,"pavage")]);
add("arith",2,[B("arith",2,/plus petit dénominateur commun/,"ppcm-denom"),B("arith",2,/à la fois multiple/,"ppcm-multiple"),B("arith",1,/plus grand nombre qui divise/,"grand-div"),B("arith",3,/sachets/,"sachets"),B("arith",3,/bus/,"bus")]);
add("arith",3,[B("arith",3,/bus/,"bus"),B("arith",3,/sachets/,"sachets"),B("arith",3,/paver/,"pavage"),bouquets,B("arith",2,/Détermine le PPMC/,"ppcm"),B("arith",1,/Détermine le PGDC/,"pgdc")]);
T9.arith=[["PGDC (plus grand diviseur commun)",["pgdc","simp-pgdc","grand-div"]],["PPMC (plus petit multiple commun)",["ppcm","ppcm-denom","ppcm-multiple"]],["Problèmes (sachets, bus, pavage, bouquets)",["sachets","bus","pavage","bouquets"]]];
C9.arith=["PGDC, simplifier, PPMC, pavage","PPMC, dénominateur commun, sachets, bus","Problèmes de PGDC et de PPMC (épreuve)"];
add("multdiv",1,[B("multdiv",1,/plus petit multiple/,"mult-sup"),B("multdiv",1,/e multiple de/,"nieme"),B("multdiv",1,/plus grand multiple/,"mult-inf"),B("multdiv",2,/plus grand diviseur/,"grand-div"),B("multdiv",3,/Combien y a-t-il de multiples/,"compte-mult")]);
add("multdiv",2,[B("multdiv",2,/Combien de diviseurs/,"nb-div"),B("multdiv",2,/plus petit diviseur/,"petit-div"),B("multdiv",2,/plus grand diviseur/,"grand-div"),communs,B("multdiv",1,/plus petit multiple/,"mult-sup")]);
add("multdiv",3,[B("multdiv",3,/Combien y a-t-il de multiples/,"compte-mult"),B("multdiv",3,/multiples à la fois/,"compte-commun"),communs,B("multdiv",2,/Combien de diviseurs/,"nb-div")]);
T9.multdiv=[["Multiples d'un nombre",["mult-sup","nieme","mult-inf"]],["Diviseurs d'un nombre",["nb-div","petit-div","grand-div"]],["Compter des multiples, multiples communs",["compte-mult","compte-commun"]],["Diviseurs communs",["communs"]]];
C9.multdiv=["Multiples, plus grand diviseur, compter des multiples","Diviseurs, diviseurs communs","Multiples communs, nombre de diviseurs (épreuve)"];
add("divcrit",1,[old("divcrit",1,["lequel-3","lequel-9"]),old("divcrit",1,["chiffre-9","chiffre-3"]),old("divcrit",2,["compte-4","compte-25"]),old("divcrit",2,["compte-6","compte-15"])]);
add("divcrit",2,[old("divcrit",2,["chiffre-6"]),old("divcrit",2,["plus-petit-12","plus-petit-45","plus-petit-30","plus-petit-18"]),old("divcrit",2,["compte-4","compte-25"]),old("divcrit",2,["compte-15","compte-6"])]);
add("divcrit",3,[old("divcrit",3,["compte-intervalle-18","compte-intervalle-6","compte-intervalle-15"]),old("divcrit",3,["chiffre-12"]),old("divcrit",3,["combien-chiffres-9","combien-chiffres-3"]),old("divcrit",2,["compte-4","compte-25"]),old("divcrit",2,["plus-petit-30","plus-petit-45"])]);
T9.divcrit=[["Critères de divisibilité (2, 3, 4, 5, 9, 10, 25)",["lequel-3","lequel-9","compte-4","compte-25"]],["Chiffre manquant",["chiffre-9","chiffre-3","chiffre-6","chiffre-12","combien-chiffres-9","combien-chiffres-3"]],["Combiner deux critères",["plus-petit-12","plus-petit-45","plus-petit-30","plus-petit-18","compte-15","compte-6","compte-intervalle-18","compte-intervalle-6","compte-intervalle-15"]]];
C9.divcrit=["Critères de 2, 3, 5, 9, chiffre manquant","Deux critères à la fois, divisibles par 4 ou 25","Compter dans un intervalle, chiffre manquant (épreuve)"];
add("premiers",1,[B("premiers",1,/Combien y a-t-il de nombres premiers/,"compte-premiers"),B("premiers",1,/strictement supérieur/,"premier-sup"),B("premiers",1,/strictement inférieur/,"premier-inf"),lequelPremier(false),B("premiers",2,/plus petit facteur premier/,"petit-facteur"),B("premiers",3,/Quel nombre a pour décomposition/,"recompose")]);
add("premiers",2,[B("premiers",2,/plus grand facteur premier/,"grand-facteur"),B("premiers",2,/exposant de/,"exposant"),B("premiers",2,/plus petit facteur premier/,"petit-facteur"),lequelPremier(false),B("premiers",3,/Quel nombre a pour décomposition/,"recompose")]);
add("premiers",3,[B("premiers",3,/premiers différents/,"nb-distincts"),B("premiers",3,/Combien de facteurs le produit/,"nb-facteurs"),B("premiers",3,/Quel nombre a pour décomposition/,"recompose"),lequelPremier(true),B("premiers",2,/exposant de/,"exposant")]);
T9.premiers=[["Reconnaître un nombre premier",["compte-premiers","premier-sup","premier-inf","lequel-premier"]],["Décomposer en produit de facteurs premiers",["petit-facteur","grand-facteur","exposant","nb-distincts","nb-facteurs"]],["Recomposer un nombre à partir de sa décomposition",["recompose"]]];
C9.premiers=["Nombres premiers, plus petit facteur, recomposer","Décomposer : plus grand facteur, exposant","Décompositions complètes, grands nombres premiers"];


const piquets=()=>{const e=pk([2,2.5,3,4]),L=e*R.int(5,14),l=e*R.int(3,9),P=2*(L+l),n=P/ e;if(!Number.isInteger(n)||L===l)return null;
return Qv("On clôture un enclos rectangulaire de "+M(D(L))+" m sur "+M(D(l))+" m. On plante un piquet à chaque coin, puis tous les "+M(D(e))+" m. Combien faut-il de piquets ?",n,"Périmètre : "+M("2 \\cdot ("+D(L)+" + "+D(l)+") = "+D(P))+" m ; sur un tour fermé, autant de piquets que d'intervalles : "+M(D(P)+" : "+D(e)+" = "+n)+".",
{ctx:"piquets",guide:[GS("Périmètre (m) ?",P,M(D(P))+" m."),GS("Nombre de piquets ?",n,M(n)+".")],traps:[TR(n+1,"Sur un tour fermé, le dernier piquet est le premier : autant de piquets que d'intervalles."),TR(r6(L*l/ e),"On répartit les piquets sur le tour : utilise le périmètre.")]});};
const cadrePerim=()=>{const a=R.int(10,30),b=R.int(8,24),c=pk([1.5,2,2.5,3]);if(a===b)return null;const P=r6(2*(a+2*c+b+2*c));
return Qv("Une photo de "+M(a)+" cm sur "+M(b)+" cm est entourée d'un cadre de "+M(D(c))+" cm de large tout autour. Quel est le périmètre extérieur du cadre (en cm) ?",P,"Dimensions extérieures : "+M(D(a+2*c))+" cm sur "+M(D(b+2*c))+" cm ; périmètre "+M("2 \\cdot ("+D(a+2*c)+" + "+D(b+2*c)+") = "+D(P))+" cm.",
{ctx:"cadre-perim",guide:[GS("Longueur extérieure (cm) ?",a+2*c,M(D(a+2*c))+" cm (le cadre de chaque côté)."),GS("Largeur extérieure (cm) ?",b+2*c,M(D(b+2*c))+" cm."),GS("Périmètre (cm) ?",P,M(D(P))+" cm.")],traps:[TR(r6(2*(a+c+b+c)),"Le cadre s'ajoute des deux côtés."),TR(2*(a+b),"C'est le périmètre de la photo.")]});};
const rectAireLong=()=>{const l=pk([1.2,1.5,2.5,0.8,3]),L=pk([4,6,3.5,5,7]),A=r6(L*l),P=r6(2*(L+l));
return Qv("Un rectangle a une aire de "+M(D(A))+" m² et une largeur de "+M(D(l))+" m. Quel est son périmètre (en m) ?",P,"Longueur : "+M(D(A)+" : "+D(l)+" = "+D(L))+" m ; périmètre "+M("2 \\cdot ("+D(L)+" + "+D(l)+") = "+D(P))+" m.",
{ctx:"rect-aire-long",guide:[GS("Longueur (m) ?",L,M(D(L))+" m."),GS("Périmètre (m) ?",P,M(D(P))+" m.")],traps:[TR(L,"C'est la longueur ; on demande le périmètre."),TR(r6(L+l),"Le périmètre compte chaque côté : deux longueurs et deux largeurs.")]});};
const Lforme=()=>{const a=R.int(8,16),b=R.int(6,12),c=R.int(2,a-3),d=R.int(2,b-3),A=a*b-c*d,P=2*(a+b),aire=R.rand()<0.5;
const W=300,k=200/ Math.max(a,b),X=(x)=>40+x*k,Y=(y)=>20+y*k,pts=[[0,0],[a,0],[a,b-d],[a-c,b-d],[a-c,b],[0,b]];
const fig='<svg class="fig" viewBox="0 0 '+W+" "+(Y(b)+30)+'" role="img" aria-label="figure en L" xmlns="http://www.w3.org/2000/svg"><polygon points="'+pts.map((p)=>X(p[0])+","+Y(p[1])).join(" ")+'" class="f-line f-soft"/>'
+'<text x="'+X(a/ 2)+'" y="'+(Y(0)-6)+'" class="f-txt" text-anchor="middle" font-size="13">'+a+" cm</text>"
+'<text x="'+(X(0)-6)+'" y="'+Y(b/ 2)+'" class="f-txt" text-anchor="end" font-size="13">'+b+" cm</text>"
+'<text x="'+X(a-c/ 2)+'" y="'+(Y(b-d)+16)+'" class="f-txt" text-anchor="middle" font-size="13">'+c+" cm</text>"
+'<text x="'+(X(a-c)-6)+'" y="'+Y(b-d/ 2)+'" class="f-txt" text-anchor="end" font-size="13">'+d+" cm</text></svg>";
return Qv("Cette figure est un rectangle de "+M(a)+" cm sur "+M(b)+" cm auquel on a retiré, dans un coin, un rectangle de "+M(c)+" cm sur "+M(d)+" cm. "+(aire?"Quelle est son aire (en cm²)":"Quel est son périmètre (en cm)")+" ?",aire?A:P,
aire?M(a+" \\cdot "+b+" - "+c+" \\cdot "+d+" = "+(a*b)+" - "+c*d+" = "+A)+" cm².":"Les deux marches remplacent le coin : le périmètre est celui du grand rectangle, "+M("2 \\cdot ("+a+" + "+b+") = "+P)+" cm.",
{ctx:"L-perim",fig,guide:aire?[GS("Aire du grand rectangle ?",a*b,M(a*b)+" cm²."),GS("Aire retirée ?",c*d,M(c*d)+" cm²."),GS("Aire de la figure ?",A,M(A)+" cm².")]:[GS("Les côtés horizontaux mis bout à bout font ?",2*a,M(2*a)+" cm."),GS("Les côtés verticaux ?",2*b,M(2*b)+" cm."),GS("Périmètre ?",P,M(P)+" cm.")],
traps:aire?[TR(a*b+c*d,"On retire le petit rectangle."),TR(P,"C'est le périmètre.")]:[TR(P-2*(c+d),"Le périmètre ne diminue pas : les marches remplacent le coin."),TR(A,"C'est l'aire.")]});};
const boiteOuverte=()=>{const a=R.int(20,40),b=R.int(10,25),h=R.int(8,20);if(a===b)return null;const A=a*b+2*a*h+2*b*h;
return Qv("Une boîte sans couvercle en forme de pavé mesure "+M(a)+" cm sur "+M(b)+" cm, avec "+M(h)+" cm de hauteur. Quelle aire de carton faut-il (en cm²) ?",A,"Fond : "+M(a+" \\cdot "+b+" = "+a*b)+" ; côtés : "+M("2 \\cdot "+a+" \\cdot "+h+" + 2 \\cdot "+b+" \\cdot "+h+" = "+(2*a*h+2*b*h))+" ; total "+M(D(A))+" cm² (pas de couvercle).",
{ctx:"boite-ouverte",guide:[GS("Aire du fond (cm²) ?",a*b,M(a*b)+" cm²."),GS("Aire des quatre côtés (cm²) ?",2*a*h+2*b*h,M(2*a*h+2*b*h)+" cm²."),GS("Total (cm²) ?",A,M(D(A))+" cm².")],traps:[TR(A+a*b,"Il n'y a pas de couvercle."),TR(a*b*h,"C'est le volume.")]});};
add("perim",1,[B("perim",2,/triangle isocèle a un périmètre/,"isocele"),B("perim",2,/rectangle a un périmètre/,"rect-largeur"),old("perim",2,["erreur"]),B("perim",3,/On colle/,"colle"),piquets]);
add("perim",2,[B("perim",2,/rectangle a un périmètre/,"rect-largeur"),old("perim",2,["erreur"]),B("perim",3,/Dans un coin/,"coin"),B("perim",3,/On colle/,"colle"),cadrePerim]);
add("perim",3,[B("perim",3,/encoche/,"encoche"),B("perim",3,/Dans un coin/,"coin"),piquets,cadrePerim,B("perim",2,/triangle isocèle a un périmètre/,"isocele")]);
T9.perim=[["Périmètre d'un polygone (formules, côté manquant)",["isocele","rect-largeur","erreur"]],["Figures assemblées ou découpées",["colle","coin","encoche"]],["Problèmes (clôture, cadre)",["piquets","cadre-perim"]]];
C9.perim=["Côté manquant, erreur, carrés accolés, piquets","Figures découpées, cadre d'une photo","Encoches, coins, clôtures (épreuve)"];
add("aire1",1,[B("aire1",2,/Calcule l'aire d'un triangle/,"tri-aire"),B("aire1",2,/triangle est rectangle/,"tri-rect"),old("aire1",2,["erreur"]),B("aire1",2,/a une aire de/,"tri-hauteur"),B("aire1",3,/chambre/,"chambre")]);
add("aire1",2,[B("aire1",2,/a une aire de/,"tri-hauteur"),B("aire1",3,/carré a un périmètre/,"carre-perim"),B("aire1",2,/triangle est rectangle/,"tri-rect"),B("aire1",3,/chambre/,"chambre"),B("aire1",3,/ dm et /,"tri-unites")]);
add("aire1",3,[B("aire1",3,/carré a un périmètre/,"carre-perim"),B("aire1",3,/chambre/,"chambre"),B("aire1",3,/ dm et /,"tri-unites"),old("aire1",2,["erreur"]),rectAireLong]);
T9.aire1=[["Aire du triangle, du rectangle, du carré",["tri-aire","tri-rect","erreur"]],["Retrouver une longueur (hauteur, côté)",["tri-hauteur","carre-perim","rect-aire-long"]],["Problèmes et unités (parquet, cm et dm)",["chambre","tri-unites"]]];
C9.aire1=["Aire d'un triangle, hauteur, parquet","Hauteur, côté du carré, unités différentes","Du périmètre à l'aire, de l'aire au périmètre (épreuve)"];
add("aire2",1,[B("aire2",1,/Calcule l'aire d'un parallélogramme/,"para-aire"),B("aire2",1,/parallélogramme a une aire/,"para-hauteur"),B("aire2",2,/Calcule l'aire d'un losange/,"losange-aire"),B("aire2",3,/Un triangle a une base/,"tri-piege")]);
add("aire2",2,[B("aire2",2,/cerf-volant/,"cerf-volant"),B("aire2",2,/Calcule l'aire d'un losange/,"losange-aire"),B("aire2",2,/losange a une aire/,"losange-diag"),B("aire2",1,/parallélogramme a une aire/,"para-hauteur"),B("aire2",3,/côté oblique/,"para-oblique")]);
add("aire2",3,[B("aire2",3,/côté oblique/,"para-oblique"),B("aire2",3,/Un triangle a une base/,"tri-piege"),B("aire2",3,/des côtés de/,"para-2h"),B("aire2",2,/losange a une aire/,"losange-diag")]);
T9.aire2=[["Aire du parallélogramme (base · hauteur)",["para-aire","para-hauteur","para-2h"]],["Aire du losange et du cerf-volant (diagonales)",["cerf-volant","losange-aire","losange-diag"]],["Choisir la bonne hauteur (côté oblique)",["tri-piege","para-oblique"]]];
C9.aire2=["Parallélogramme, losange, bonne hauteur","Losange, cerf-volant, diagonale manquante","Côté oblique, deux hauteurs (épreuve)"];
add("aire3",1,[B("aire3",1,/accolé/,"accoles"),B("aire3",1,/surmonté d'un triangle/,"maison"),B("aire3",1,/lettre T/,"lettre-t"),B("aire3",3,/bassin carré/,"pelouse-bassin"),B("aire3",2,/trapèze rectangle/,"trapeze-decoupe")]);
add("aire3",2,[B("aire3",2,/trapèze rectangle/,"trapeze-decoupe"),B("aire3",2,/guirlande/,"fanions"),B("aire3",2,/façade/,"facade"),B("aire3",3,/cadre/,"cadre"),Lforme]);
add("aire3",3,[B("aire3",3,/chemin/,"chemin"),B("aire3",3,/cadre/,"cadre"),B("aire3",3,/bassin carré/,"pelouse-bassin"),Lforme,B("aire3",2,/façade/,"facade")]);
T9.aire3=[["Additionner des aires (figures accolées)",["accoles","maison","lettre-t","facade","fanions"]],["Soustraire des aires (trous, bordures, chemins)",["cadre","chemin","pelouse-bassin"]],["Découper une figure, aire et périmètre d'une même figure",["trapeze-decoupe","L-perim"]]];
C9.aire3=["Figures accolées, pelouse et bassin, trapèze découpé","Façades, fanions, cadres, figure en L","Chemins, bordures, aire et périmètre (épreuve)"];


const valAbs=()=>{const k=pk([1,2]);if(k===1){const n=R.int(3,12);return Qv("Combien de nombres entiers ont une valeur absolue strictement inférieure à "+M(n)+" ?",2*n-1,"Ce sont les entiers de "+M(-(n-1))+" à "+M(n-1)+" (zéro compris) : "+M((n-1)+" + 1 + "+(n-1)+" = "+(2*n-1))+".",{ctx:"val-abs",guide:[GS("Combien d'entiers positifs (non nuls) conviennent ?",n-1,"De 1 à "+(n-1)+"."),GS("En tout (négatifs, zéro, positifs) ?",2*n-1,M(2*n-1)+".")],traps:[TR(n-1,"Compte aussi les négatifs et zéro."),TR(2*n-2,"N'oublie pas zéro."),TR(2*n+1,"Strictement inférieure : "+n+" et "+(-n)+" ne comptent pas.")]});}
const ns=shf([-R.int(2,9),R.int(2,9),-R.int(10,19),R.int(10,19)]);if(new Set(ns.map(Math.abs)).size<4)return null;const big=ns.reduce((a,b)=>(Math.abs(b)>Math.abs(a)?b:a));
return Qv("Parmi "+ns.map((x)=>M(x)).join(" ; ")+", quel nombre a la plus grande valeur absolue ?",big,"Valeurs absolues : "+ns.map((x)=>M("|"+x+"| = "+Math.abs(x))).join(", ")+" : c'est "+M(big)+".",{ctx:"val-abs",guide:[GS("La plus grande valeur absolue ?",Math.abs(big),M(Math.abs(big))+"."),GS("Le nombre correspondant ?",big,M(big)+".")],traps:[TR(Math.max(...ns),"C'est le plus grand nombre ; on compare les distances à zéro."),TR(Math.abs(big),"Donne le nombre lui-même, avec son signe.")]});};
const repereDist=()=>{const x1=R.int(-9,-1),x2=R.int(1,9),y=R.nz(-6,6),vert=R.rand()<0.5;const A=vert?[y,x1]:[x1,y],Bp=vert?[y,x2]:[x2,y];
return Qv("Dans un repère, "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+" et "+M("B("+Bp[0]+" \\,;\\, "+Bp[1]+")")+". Quelle est la longueur du segment "+M("[AB]")+" (en unités) ?",x2-x1,(vert?"Même abscisse : on compare les ordonnées, ":"Même ordonnée : on compare les abscisses, ")+M(x2+" - ("+x1+") = "+(x2-x1))+".",
{ctx:"repere-dist",guide:[GS("Écart entre "+M(x1)+" et "+M(x2)+" ?",x2-x1,M(x2+" - ("+x1+") = "+(x2-x1))+".")],traps:[TR(x2+x1,"Distance de "+x1+" à 0, puis de 0 à "+x2+" : on additionne les deux distances."),TR(Math.abs(x2+x1),"De "+x1+" à "+x2+" : "+(-x1)+" + "+x2+".")]});};
const simplifiee=(n)=>()=>{const t=[];for(let i=0;i<n;i++)t.push([i?pk(["+","-"]):"",(R.rand()<0.5?-1:1)*R.int(2,19)]);
const S_=(v)=>(v<0?"("+v+")":"(+"+v+")"),w=t.map(([op,v])=>(op==="-"?-v:v)),s=w.reduce((a,b)=>a+b,0),E=t.map(([op,v],i)=>(i?" "+op+" ":"")+S_(v)).join(""),Es=w.map((x,i)=>(i?(x<0?" - ":" + "):x<0?"-":"")+Math.abs(x)).join("");
if(t.filter(([op,v])=>op==="-"&&v<0).length<1||Math.abs(s)<2)return null;
return Qv("Écris sans parenthèses (écriture simplifiée), puis calcule : "+M(E),s,"Soustraire, c'est ajouter l'opposé : "+M(E+" = "+Es)+" = "+M(s)+".",
{ctx:"simplifiee",guide:[GS("Somme des termes positifs de "+M(Es)+" ?",w.filter((x)=>x>0).reduce((a,b)=>a+b,0),M(w.filter((x)=>x>0).join(" + ")||"0")+"."),GS("Somme des termes négatifs ?",w.filter((x)=>x<0).reduce((a,b)=>a+b,0),M(w.filter((x)=>x<0).reduce((a,b)=>a+b,0))+"."),GS("Résultat ?",s,M(s)+".")],
traps:[TR(t.reduce((a,[op,v])=>a+(op==="-"?-Math.abs(v):v),0),"« − (−a) » devient « + a » : moins un négatif, c'est plus."),TR(-s,"Vérifie le signe : compare le total des positifs et celui des négatifs.")]});};
const sommeDec=(n)=>()=>{const S_=(v)=>(v<0?"("+D(v)+")":"(+"+D(v)+")"),t=[];for(let i=0;i<n;i++)t.push((R.rand()<0.55?-1:1)*pk([0.5,0.75,1.25,2.5,3.5,4.25,1.8,2.4,0.6]));
const s=r6(t.reduce((a,b)=>a+b,0));if(Math.abs(s)<0.1||t.every((x)=>x<0)||t.every((x)=>x>0))return null;const sp=r6(t.filter((x)=>x>0).reduce((a,b)=>a+b,0)),sn=r6(t.filter((x)=>x<0).reduce((a,b)=>a+b,0));
return Qv("Calcule : "+M(t.map(S_).join(" + ")),s,"Positifs : "+M(D(sp))+" ; négatifs : "+M(D(sn))+" ; somme "+M(D(s))+".",
{ctx:"somme-dec",guide:[GS("Somme des positifs ?",sp,M(D(sp))+"."),GS("Somme des négatifs ?",sn,M(D(sn))+"."),GS("Somme totale ?",s,M(D(s))+".")],traps:[TR(r6(sp-sn),"Les signes comptent : un négatif fait reculer."),TR(-s,"Vérifie le signe du résultat.")]});};
add("relrep",1,[old("relrep",1,["v27-releves","v27-voisin"]),B("relrep",1,/plus grand de/,"plus-grand"),B("relrep",1,/plus petit de/,"plus-petit"),old("relrep",2,["v27-rel-gauche"]),B("relrep",3,/égale distance/,"milieu")]);
add("relrep",2,[old("relrep",2,["v27-rel-gauche"]),B("relrep",2,/quelle est la distance/,"distance"),old("relrep",2,["v27-rel-alti"]),B("relrep",2,/De combien de degrés/,"monte"),valAbs,old("relrep",3,["v27-rel-plongeurs"])]);
add("relrep",3,[B("relrep",3,/égale distance/,"milieu"),old("relrep",3,["v27-rel-plongeurs","v27-rel-tiers"]),B("relrep",3,/Le milieu de/,"milieu-b"),repereDist,valAbs,old("relrep",1,["v27-entre"])]);
T9.relrep=[["Comparer, ranger, valeur absolue",["v27-releves","v27-voisin","plus-grand","plus-petit","v27-entre","val-abs"]],["Droite graduée et repère : déplacements, distances",["v27-rel-gauche","distance","v27-rel-alti","monte","repere-dist"]],["Milieu, partage d'un segment",["milieu","v27-rel-plongeurs","v27-rel-tiers","milieu-b"]]];
C9.relrep=["Comparer, ranger, entiers voisins, déplacements","Distances, écarts, valeur absolue","Milieux, partages, distances dans un repère (épreuve)"];
add("reladd",1,[old("reladd",1,["signes-contraires","meme-signe"]),old("reladd",1,["droite"]),old("reladd",1,["compte","ascenseur"]),old("reladd",2,["moins-positif","moins-negatif"])]);
add("reladd",2,[old("reladd",2,["erreur"]),old("reladd",2,["moins-positif","moins-negatif"]),old("reladd",2,["ecart-altitude","ecart-temperature"]),old("reladd",2,["temperature","plongeur"]),sommeDec(3),simplifiee(4)]);
add("reladd",3,[old("reladd",3,["opposes"]),old("reladd",3,["regrouper"]),old("reladd",3,["solde"]),simplifiee(5),sommeDec(4)]);
T9.reladd=[["Additionner des relatifs (entiers, décimaux)",["signes-contraires","meme-signe","droite","somme-dec"]],["Soustraire (ajouter l'opposé), écriture simplifiée",["moins-positif","moins-negatif","erreur","simplifiee","regrouper","opposes"]],["Problèmes (comptes, altitudes, températures)",["compte","ascenseur","ecart-altitude","ecart-temperature","temperature","plongeur","solde"]]];
C9.reladd=["Additionner, soustraire, comptes et ascenseurs","Écarts, écriture simplifiée, décimaux","Longues sommes, regrouper, soldes (épreuve)"];


const prismeInv=(dur)=>()=>{const n=R.int(3,dur?12:8),k=pk(dur?["aretes-faces","sommets-aretes","faces-sommets"]:["aretes-faces","faces-aretes"]),F=n+2,A=3*n,S=2*n;
const[g,gv,a,av]=k==="aretes-faces"?["arêtes",A,"faces",F]:k==="sommets-aretes"?["sommets",S,"arêtes",A]:k==="faces-sommets"?["faces",F,"sommets",S]:["faces",F,"arêtes",A];
return Qv("Un prisme droit a "+M(gv)+" "+g+". Combien a-t-il de "+a+" ?",av,"Sa base a "+M(n)+" côtés ("+(g==="arêtes"?M(gv+" : 3 = "+n):g==="sommets"?M(gv+" : 2 = "+n):M(gv+" - 2 = "+n))+") : "+M(F)+" faces, "+M(A)+" arêtes, "+M(S)+" sommets.",
{ctx:"prisme-inverse",guide:[GS("Combien de côtés a la base ?",n,M(n)+"."),GS("Nombre de "+a+" ?",av,M(av)+".")],traps:[TR(n,"C'est le nombre de côtés de la base."),TR(a==="faces"?n:a==="arêtes"?2*n:3*n,"Faces : n + 2 ; arêtes : 3n ; sommets : 2n.")]});};
const filReste=()=>{const c=pk([6,7,8,9]),L=pk([1,1.5,2]),u=12*c,r=L*100-u;if(r<=0)return null;
return Qv("Avec un fil de fer de "+M(D(L))+" m, on fabrique l'armature (les arêtes) d'un cube de "+M(c)+" cm d'arête. Quelle longueur de fil reste-t-il (en cm) ?",r,"Un cube a 12 arêtes : "+M("12 \\cdot "+c+" = "+u)+" cm ; "+M(D(L))+" m = "+M(L*100)+" cm ; il reste "+M(L*100+" - "+u+" = "+r)+" cm.",
{ctx:"fil-reste",guide:[GS("Longueur des arêtes (cm) ?",u,M(u)+" cm (12 arêtes)."),GS("Reste (cm) ?",r,M(r)+" cm.")],traps:[TR(L*100-6*c,"Un cube a 12 arêtes (6 faces)."),TR(L*100-8*c,"Un cube a 12 arêtes (8 sommets).")]});};
add("volpave",1,[B("volpave",1,/volume d'un pavé/,"pave-vol"),B("volpave",1,/volume d'un cube/,"cube-vol"),B("volpave",1,/a un volume/,"pave-hauteur"),B("volpave",2,/aire totale d'un cube/,"cube-aire")]);
add("volpave",2,[B("volpave",2,/aire totale d'un cube/,"cube-aire"),B("volpave",2,/aire totale d'un pavé/,"pave-aire"),B("volpave",2,/Un cube a une aire totale/,"cube-arete"),B("volpave",3,/carton/,"carton-L")]);
add("volpave",3,[B("volpave",3,/carton/,"carton-L"),B("volpave",3,/aquarium/,"aquarium-L"),B("volpave",3,/récipient/,"recipient-hauteur"),boiteOuverte]);
T9.volpave=[["Volume du cube et du pavé (cm³, litres)",["pave-vol","cube-vol","carton-L","aquarium-L"]],["Aire totale (développement)",["cube-aire","pave-aire","boite-ouverte"]],["Retrouver une dimension",["pave-hauteur","cube-arete","recipient-hauteur"]]];
C9.volpave=["Volume du cube et du pavé, hauteur, aire du cube","Aires totales, arête du cube, carton en litres","Contenance, hauteur d'eau, boîte sans couvercle (épreuve)"];



const foldCube=(cells)=>{const K=(c)=>c[0]+","+c[1],idx=new Map(cells.map((c,i)=>[K(c),i])),N=[],neg=(v)=>v.map((x)=>-x);
N[0]=[0,0,-1];const st=[[0,[0,0,-1],[1,0,0],[0,1,0]]];
while(st.length){const[i,n,e,s]=st.pop(),[x,y]=cells[i];
for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=idx.get(K([x+dx,y+dy]));if(j===undefined||N[j])continue;
const nn=dx===1?[e,neg(n),s]:dx===-1?[neg(e),n,s]:dy===1?[s,e,neg(n)]:[neg(s),e,n];
N[j]=nn[0];st.push([j,nn[0],nn[1],nn[2]]);}}
return N;};
const cubeOk=(cells)=>{const N=foldCube(cells);return N.filter(Boolean).length===6&&new Set(N.map(String)).size===6;};
const hexo=()=>{const c=[[0,0]],has=(x,y)=>c.some((p)=>p[0]===x&&p[1]===y);
while(c.length<6){const[x,y]=pk(c),[dx,dy]=pk([[1,0],[-1,0],[0,1],[0,-1]]);if(!has(x+dx,y+dy))c.push([x+dx,y+dy]);}
const mx=Math.min(...c.map((p)=>p[0])),my=Math.min(...c.map((p)=>p[1])),o=c.map((p)=>[p[0]-mx,p[1]-my]);
const w=Math.max(...o.map((p)=>p[0]))+1,h=Math.max(...o.map((p)=>p[1]))+1;if(w>5||h>4)return null;
return w>=h?o:o.map((p)=>[p[1],p[0]]);};
const netKey=(c)=>c.map(String).sort().join(" ");
const tireNets=(nOk,nNon)=>{const ok=[],non=[],seen=new Set();
for(let t=0;t<400&&(ok.length<nOk||non.length<nNon);t++){const c=hexo();if(!c||seen.has(netKey(c)))continue;seen.add(netKey(c));
const v=cubeOk(c);if(v&&ok.length<nOk)ok.push(c);else if(!v&&non.length<nNon&&!(Math.max(...c.map((p)=>p[1]))===1&&Math.max(...c.map((p)=>p[0]))===2))non.push(c);}
return ok.length===nOk&&non.length===nNon?[ok,non]:null;};
const patronLequel=()=>{const r=tireNets(1,2);if(!r)return null;const L=shf([[r[0][0],1]].concat(r[1].map((c)=>[c,0]))),k=L.findIndex((x)=>x[1])+1;
return Object.assign(Qv("Un seul de ces trois assemblages de 6 carrés est un développement (patron) du cube. Lequel ? Tape son numéro.",k,
"On plie en pensée : avec l'assemblage ("+k+"), les 6 carrés recouvrent les 6 faces du cube sans se chevaucher. Avec les autres, deux carrés arrivent sur la même face (et une face reste ouverte).",
{ctx:"patron-cube-lequel",fig:FIG.nets(L.map((x)=>x[0])),guide:[GS("Plie chaque assemblage en pensée (un carré au sol, les autres se relèvent). Numéro de celui qui ferme le cube ?",k,"L'assemblage ("+k+").")],
traps:L.map((x,i)=>(x[1]?null:TR(i+1,"En pliant l'assemblage ("+(i+1)+"), deux carrés se superposent : une face du cube reste ouverte."))).filter(Boolean)}),{choix:3});};
const patronCombien=()=>{const nOk=R.int(1,3),r=tireNets(nOk,4-nOk);if(!r)return null;const L=shf(r[0].map((c)=>[c,1]).concat(r[1].map((c)=>[c,0])));
return Object.assign(Qv("Parmi ces quatre assemblages de 6 carrés, combien sont des développements (patrons) du cube ?",nOk,
"On plie chaque assemblage en pensée. Développements du cube, "+L.map((x,i)=>(x[1]?"("+(i+1)+")":"")).filter(Boolean).join(", ")+", soit "+M(nOk)+" développement"+(nOk>1?"s":"")+". Pour les autres, deux carrés arrivent sur la même face.",
{ctx:"patron-cube-combien",fig:FIG.nets(L.map((x)=>x[0])),guide:L.map((x,i)=>GS("L'assemblage ("+(i+1)+") ferme-t-il le cube ? (1 oui, 0 non)",x[1],x[1]?"Oui.":"Non : deux carrés se superposent.")).concat([GS("Combien de développements du cube ?",nOk,M(nOk)+".")]),
traps:[TR(4,"Six carrés ne suffisent pas : il faut qu'ils se replient sans se chevaucher."),TR(nOk===1?2:nOk-1,"Vérifie chaque assemblage en le pliant en pensée.")]}),{choix:5,choix0:true});};
const patronOppose=(dur)=>()=>{let c=null,i=0,j=0,ligne=false;
for(let t=0;t<80&&!c;t++){const x=hexo();if(!x||!cubeOk(x))continue;const N=foldCube(x),a=R.int(0,5),b=N.findIndex((v)=>String(v)===String(N[a].map((z)=>-z)));
const mid=(p,q)=>x.some((m)=>m[0]===(p[0]+q[0])/ 2&&m[1]===(p[1]+q[1])/ 2),dl=(x[a][1]===x[b][1]&&Math.abs(x[a][0]-x[b][0])===2)||(x[a][0]===x[b][0]&&Math.abs(x[a][1]-x[b][1])===2);
const l=dl&&mid(x[a],x[b]);if(dur===l)continue;
c=x;i=a;j=b;ligne=l;}
if(!c)return null;const lab=shf([1,2,3,4,5,6]);
return Object.assign(Qv("On plie ce développement pour former un cube (un dé). Quelle face sera opposée à la face "+lab[i]+" ?",lab[j],
ligne?"Dans une rangée de carrés, deux carrés séparés par un seul carré deviennent des faces opposées : la face "+lab[j]+".":"On plie en pensée en partant de la face "+lab[i]+" posée au sol : la face qui arrive au plafond est la face "+lab[j]+".",
{ctx:dur?"patron-oppose-plier":"patron-oppose",fig:FIG.netNum(c,lab),guide:[GS("Les faces qui touchent la face "+lab[i]+" par un côté ne peuvent pas lui être opposées. Combien y en a-t-il ?",c.filter((p,k)=>Math.abs(p[0]-c[i][0])+Math.abs(p[1]-c[i][1])===1).length,"Elles deviennent des faces voisines (côtés du cube), pas la face d'en face."),GS("Face opposée ?",lab[j],"La face "+lab[j]+".")],
traps:c.map((p,k)=>(k!==i&&k!==j&&Math.abs(p[0]-c[i][0])+Math.abs(p[1]-c[i][1])===1?TR(lab[k],"La face "+lab[k]+" touche la face "+lab[i]+" par un côté : elles sont voisines sur le cube."):null)).filter(Boolean).slice(0,2)}),{choix:6});};
const patronPave=()=>{const k=pk([1,2,3]);let a=R.int(3,9),b=R.int(2,8),h=R.int(2,7);if(k===3)b=a;if(k!==3&&new Set([a,b,h]).size<3)return null;
if(k===3){const v=4;if(h===a)return null;
return Qv("On dessine le développement d'un pavé de "+M(a+"\\ \\text{cm} \\times "+a+"\\ \\text{cm} \\times "+h+"\\ \\text{cm}")+". Combien de ses rectangles mesurent "+M(a+"\\ \\text{cm}")+" sur "+M(h+"\\ \\text{cm}")+" ?",v,
"Le pavé a 2 faces carrées ("+M(a+" \\times "+a)+", en haut et en bas) et 4 faces latérales identiques de "+M(a+" \\times "+h)+".",
{ctx:"patron-pave-faces",guide:[GS("Combien de faces carrées ("+M(a+" \\times "+a)+") ?",2,"2 : le dessus et le dessous."),GS("Combien de faces "+M(a+" \\times "+h)+" ?",v,"Les 6 − 2 = 4 autres.")],traps:[TR(2,"Les faces vont par paires, mais ici le dessus et le dessous sont carrés : les 4 faces latérales sont pareilles."),TR(6,"Le dessus et le dessous sont des carrés de "+M(a+" \\times "+a)+".")]});}
if(k===2){const A=2*(a*b+a*h+b*h);
return Qv("Quelle est l'aire totale du développement d'un pavé de "+M(a+"\\ \\text{cm} \\times "+b+"\\ \\text{cm} \\times "+h+"\\ \\text{cm}")+" (en cm²) ?",A,
"Le développement a 3 paires de rectangles : "+M("2 \\cdot "+a+" \\cdot "+b+" + 2 \\cdot "+a+" \\cdot "+h+" + 2 \\cdot "+b+" \\cdot "+h+" = "+A)+" cm².",
{ctx:"patron-pave-aire",guide:[GS("Aires des trois rectangles différents : somme "+M(a+" \\cdot "+b+" + "+a+" \\cdot "+h+" + "+b+" \\cdot "+h)+" ?",A/ 2,M(a*b+" + "+a*h+" + "+b*h+" = "+A/ 2)+"."),GS("Chaque rectangle apparaît deux fois. Aire totale ?",A,M("2 \\cdot "+A/ 2+" = "+A)+" cm².")],
traps:[TR(A/ 2,"Il y a 6 faces : chaque rectangle apparaît DEUX fois."),TR(a*b*h,"C'est le volume du pavé, pas l'aire de son développement."),TR(6*a*b,"Les faces ne sont pas toutes pareilles : 3 paires de rectangles différents.")]});}
return Qv("Le développement d'un pavé de "+M(a+"\\ \\text{cm} \\times "+b+"\\ \\text{cm} \\times "+h+"\\ \\text{cm}")+" est formé de 6 rectangles. Combien de rectangles différents (de dimensions différentes) contient-il ?",3,
"Les faces vont par paires opposées identiques : "+M(a+" \\times "+b)+", "+M(a+" \\times "+h)+" et "+M(b+" \\times "+h)+", soit 3 rectangles différents, chacun 2 fois.",
{ctx:"patron-pave-paires",guide:[GS("Combien de fois apparaît le rectangle "+M(a+" \\times "+b)+" ?",2,"2 fois : le dessus et le dessous."),GS("Rectangles différents ?",3,"6 : 2 = 3.")],traps:[TR(6,"Les faces opposées sont identiques : elles vont par paires."),TR(2,"Trois paires : "+M(a+" \\times "+b)+", "+M(a+" \\times "+h)+", "+M(b+" \\times "+h)+".")]});};
const patronPrisme=()=>{const[nm,n]=pk([["triangles",3],["pentagones",5],["hexagones",6],["octogones",8],["trapèzes",4]]),tout=R.rand()<0.5;
return Qv("Le développement d'un prisme droit dont les bases sont des "+nm+" comporte deux "+nm+(tout?". Combien de faces (polygones) compte-t-il en tout ?":" et combien de rectangles ?"),tout?n+2:n,
"Chaque côté de la base donne un rectangle (face latérale) : "+M(n)+" rectangles"+(tout?", plus les 2 bases, soit "+M(n+" + 2 = "+(n+2))+" faces.":"."),
{ctx:"patron-prisme",guide:[GS("Combien de côtés a la base ?",n,M(n)+"."),GS(tout?"Rectangles + 2 bases ?":"Rectangles ?",tout?n+2:n,tout?M(n+2)+" faces.":"Un par côté : "+M(n)+".")],
traps:[TR(tout?n:n+2,tout?"N'oublie pas les 2 bases.":"Les 2 bases ne sont pas des rectangles."),TR(2*n,"Un seul rectangle par côté de la base.")]});};
add("solides",1,[B("solides",2,/a pour base un polygone/,"prisme-aretes"),B("solides",1,/longueur totale de ses arêtes/,"cube-fil"),prismeInv(false),B("solides",3,/fil de fer/,"fil-pave"),()=>pk2([patronLequel,patronPave,patronPrisme])()]);
add("solides",2,[B("solides",2,/a pour base un polygone/,"prisme-aretes"),B("solides",3,/pour bases deux polygones/,"prisme-aretes2"),B("solides",3,/fil de fer/,"fil-pave"),prismeInv(false),()=>pk2([patronOppose(false),patronPave,patronLequel])()]);
add("solides",3,[B("solides",3,/possède .* faces/,"prisme-sommets"),prismeInv(true),B("solides",3,/fil de fer/,"fil-pave"),filReste,B("solides",3,/pour bases deux polygones/,"prisme-aretes2"),()=>pk2([patronOppose(true),patronCombien])()]);
T9.solides=[["Faces, arêtes, sommets d'un prisme droit",["prisme-aretes","prisme-aretes2","prisme-sommets"]],["Retrouver la base (problème inverse)",["prisme-inverse"]],["Longueur des arêtes (fil de fer)",["cube-fil","fil-pave","fil-reste"]],["Développements : cube, pavé, prisme",["patron-cube-lequel","patron-cube-combien","patron-oppose","patron-oppose-plier","patron-pave-faces","patron-pave-aire","patron-pave-paires","patron-prisme"]]];
C9.solides=["Arêtes d'un prisme, fil de fer, problème inverse, quel développement du cube ?","Prismes, armature d'un pavé, face opposée d'un dé, développement d'un pavé","Problèmes inverses, fil restant, plier un développement (épreuve)"];


const approxF=(dur)=>()=>{const d=pk(dur?[7,11,13,9,6]:[3,6,7,9]),n=R.int(1,2*d);if(n%d===0||gcd2(n,d)!==1)return null;const p=dur?2:1,e=10**p,v=r6(Math.round(n/ d*e)/ e);
return Qv("Donne une approximation "+(dur?"au centième":"au dixième")+" de "+M("\\frac{"+n+"}{"+d+"}")+".",v,M(n+" : "+d+" = "+D(r6(Math.floor(n/ d*1e4)/ 1e4))+"\\ldots")+" ; arrondi "+(dur?"au centième":"au dixième")+" : "+M(D(v))+".",
{ctx:"approx",guide:[GS("Divise : "+M(n+" : "+d)+" (au millième, sans arrondir) ?",r6(Math.floor(n/ d*1000)/ 1000),M(D(r6(Math.floor(n/ d*1000)/ 1000)))+"…"),GS("Arrondi ?",v,M(D(v))+".")],traps:[TR(r6(Math.floor(n/ d*e)/ e),"Regarde le chiffre suivant : 5 ou plus, on arrondit au-dessus."),TR(r6(Math.round(d/ n*e)/ e),"C'est "+n+" divisé par "+d+", pas l'inverse.")]});};
const egalesF=()=>{const[a,b]=pk([[2,3],[3,4],[2,5],[3,5],[4,7],[5,6],[3,8]]),k=R.int(3,9),j=R.int(2,6);if(k===j)return null;
return QC("Laquelle de ces fractions est égale à "+M("\\frac{"+a*k+"}{"+b*k+"}")+" ?",[[M("\\frac{"+a*j+"}{"+b*j+"}"),""],[M("\\frac{"+(a*j+1)+"}{"+(b*j+1)+"}"),"Ajouter le même nombre en haut et en bas ne donne pas une fraction égale."],[M("\\frac{"+b*j+"}{"+a*j+"}"),"Numérateur et dénominateur sont inversés."],[M("\\frac{"+(a+k)+"}{"+(b+k)+"}"),"On amplifie en multipliant, pas en ajoutant."]],
M("\\frac{"+a*k+"}{"+b*k+"} = \\frac{"+a+"}{"+b+"} = \\frac{"+a*j+"}{"+b*j+"}")+" (simplifier par "+k+", puis amplifier par "+j+").","egales");};
const pctDe=(dur)=>()=>{const p=pk(dur?[15,12,35,7.5,2.5]:[10,20,25,50,75]),x=dur?pk([0.2,30,48,120,2.4]):R.int(2,30)*4,v=r6(p*x/ 100);if(String(v).split(".")[1]&&String(v).split(".")[1].length>3)return null;
return Qv("Calcule "+M(D(p)+"\\,\\%")+" de "+M(D(x))+".",v,M(D(p)+"\\,\\% = \\frac{"+D(p)+"}{100}")+" : "+M(D(x)+" \\cdot "+D(p)+" : 100 = "+D(v))+".",
{ctx:"pct-de",guide:[GS(M(D(p)+"\\,\\%")+" en nombre décimal ?",r6(p/ 100),M(D(r6(p/ 100)))),GS("Résultat ?",v,M(D(v))+".")],traps:[TR(r6(p*x/ 10),D(p)+" % = "+D(p)+" centièmes : divise par 100."),TR(r6(x-v),"C'est ce qui reste ; on demande le pourcentage.")]});};
add("fracadd",1,[old("fracadd",1,["meme","multiple"]),old("fracadd",1,["entier"]),old("fracadd",1,["fete","reservoir","trajet"]),old("fracadd",2,["ppcm"])]);
add("fracadd",2,[old("fracadd",2,["trois"]),old("fracadd",2,["erreur"]),old("fracadd",2,["ppcm"]),old("fracadd",2,["jardin","budget","pied"]),old("fracadd",3,["manquant"]),old("fracadd",3,["entier-moins"])]);
add("fracadd",3,[old("fracadd",3,["trois-pos"],null,(q)=>q.spec.value>0),old("fracadd",3,["entier-moins"]),old("fracadd",3,["manquant"]),old("fracadd",2,["jardin","budget","pied"])]);
T9.fracadd=[["Avec un entier, même dénominateur ou multiple",["meme","multiple","entier","entier-moins"]],["Dénominateur commun (PPMC)",["ppcm","trois","trois-pos","erreur"]],["Problèmes, fraction manquante",["fete","reservoir","trajet","jardin","budget","pied","manquant"]]];
C9.fracadd=["Même dénominateur, multiple, entier, problèmes","Dénominateur commun, trois fractions, erreur","Entier moins deux fractions, fraction manquante (épreuve)"];




const FR=(n,d)=>M("\\frac{"+n+"}{"+d+"}");
const pk2=(a)=>{R.rand();R.rand();return pk(a);};
const reprFig=(lv)=>()=>{const kind=lv===1?pk(["bar","disk","bar"]):pk(["grid","disk","grid"]);
let d,r=1;if(kind==="bar")d=R.int(3,10);else if(kind==="disk")d=pk(lv===1?[3,4,5,6,8]:[6,8,10,12]);else{r=pk([2,3]);d=r*R.int(3,5);}
const n=R.int(lv>1?2:1,d-1);if(2*n===d&&lv>1)return null;
const idx=lv===1&&kind!=="grid"?[...Array(n).keys()]:shf([...Array(d).keys()]).slice(0,n);
const nom=kind==="disk"?"Le disque est découpé en parts égales.":kind==="grid"?"Le rectangle est découpé en carrés égaux, dont certains sont coloriés (pas forcément côte à côte).":"La bande est découpée en parts égales.";
return Qv(nom+" Quelle fraction de la figure est coloriée ? (Réponds par une fraction, par exemple 2/7.)",n/ d,
"On compte les parts, "+n+" coloriée"+(n>1?"s":"")+" sur "+d+" en tout. La partie coloriée représente "+FR(n,d)+" de la figure"+(gcd2(n,d)>1?" ("+M("= \\frac{"+n/ gcd2(n,d)+"}{"+d/ gcd2(n,d)+"}")+")":"")+".",
{ctx:lv===1?"repr-figure":"repr-quadrillage",fig:FIG.fracArea(kind,d,idx,{r}),guide:[GS("Combien de parts égales en tout ?",d,"C'est le dénominateur, "+M(d)+"."),GS("Combien de parts coloriées ?",n,"C'est le numérateur, "+M(n)+"."),GS("Fraction coloriée ?",n/ d,FR(n,d)+".")],
traps:[TR(n/(d-n),"On divise par le nombre de parts EN TOUT ("+d+"), pas par le nombre de parts non coloriées."),TR((d-n)/ d,"C'est la partie NON coloriée."),TR(d/ n,"Le numérateur compte les parts coloriées, le dénominateur toutes les parts.")]});};
const reprDroite=(u)=>()=>{const d=pk(u===1?[3,4,5,6,8]:[2,3,4,5]),n=R.int(1,u*d-1);if(n%d===0)return null;
return Qv("Sur cette droite graduée, quelle fraction correspond au point "+M("A")+" ? (Réponds par une fraction"+(u>1?" ; elle peut être plus grande que 1":"")+".)",n/ d,
"L'unité (de 0 à 1) est partagée en "+d+" parts égales : chaque petite graduation vaut "+FR(1,d)+". Le point "+M("A")+" est à "+n+" graduations de 0, donc il correspond à "+FR(n,d)+(n>d?" "+M("= "+Math.floor(n/ d)+" + \\frac{"+(n%d)+"}{"+d+"}"):"")+".",
{ctx:u===1?"repr-droite":"repr-droite-2",fig:FIG.fracLine(u,d,[[n/ d,"A"]]),guide:[GS("En combien de parts égales l'unité (de 0 à 1) est-elle partagée ?",d,"En "+M(d)+" parts, donc une graduation vaut "+FR(1,d)+"."),GS("Combien de graduations de 0 jusqu'à "+M("A")+" ?",n,M(n)+"."),GS("Fraction ?",n/ d,FR(n,d)+".")],
traps:[TR(n/(u*d),"Le dénominateur est le nombre de parts dans UNE unité (de 0 à 1), pas sur toute la droite."),TR(n/(d+1),"On compte les intervalles entre les graduations ("+d+" par unité), pas les traits."),TR((n-1)/ d,"Compte les graduations à partir de 0.")]});};
const reprPlacer=(dur)=>()=>{const b=pk(dur?[2,3,4]:[3,4,2]),m=dur?pk([2,3]):1,d=b*m,a=R.int(1,2*b-1);if(a%b===0||gcd2(a,b)!==1)return null;const v=a*m;
return Qv("La droite est graduée de 0 à 2, avec "+d+" graduations par unité. En partant de 0, de combien de petites graduations faut-il avancer pour placer "+FR(a,b)+" ?",v,
"Une graduation vaut "+FR(1,d)+". "+(m>1?FR(a,b)+" "+M("= \\frac{"+a*m+"}{"+d+"}")+" (on amplifie par "+m+")":FR(a,b)+" = "+a+" fois "+FR(1,b))+", donc il faut avancer de "+M(v)+" graduations.",
{ctx:dur?"repr-placer-equiv":"repr-placer",shownOk:m===1,fig:FIG.fracLine(2,d,[]),guide:(m>1?[GS("Par quel nombre amplifier "+FR(a,b)+" pour avoir le dénominateur "+d+" ?",m,M(d+" : "+b+" = "+m)+".")]:[]).concat([GS("Nombre de graduations ?",v,M(v)+".")]),
traps:[TR(m>1?a:NaN,m>1?"Une graduation vaut "+FR(1,d)+", pas "+FR(1,b)+" : amplifie d'abord la fraction.":"Une graduation vaut "+FR(1,d)+"."),TR(b*m===v?NaN:b,"Le dénominateur donne la taille des parts ; c'est le numérateur (après amplification) qui compte les graduations."),TR(a+d,"On part de 0, pas de 1.")]});};
const reprUnite=()=>{const[a,b]=pk([[2,3],[3,4],[3,5],[2,5],[4,5],[5,6],[3,8],[5,4],[3,2],[7,4]]),m=R.int(1,3),k=a*m,v=b*m;if(k===v||k>12)return null;
return Qv("La bande ci-dessous, formée de "+M(k)+" carreaux, représente "+FR(a,b)+" d'une tablette de chocolat. Combien de carreaux compte la tablette entière ?",v,
FR(a,b)+" de la tablette = "+k+" carreaux, donc "+FR(1,b)+" = "+M(k+" : "+a+" = "+m)+" carreau"+(m>1?"x":"")+", et la tablette entière ("+FR(b,b)+") = "+M(b+" \\cdot "+m+" = "+v)+" carreaux.",
{ctx:"repr-unite",fig:FIG.fracArea("bar",k,[...Array(k).keys()]),guide:[GS("Combien de carreaux pour "+FR(1,b)+" de la tablette ?",m,M(k+" : "+a+" = "+m)+"."),GS("Combien pour la tablette entière ("+FR(b,b)+") ?",v,M(b+" \\cdot "+m+" = "+v)+".")],
traps:[TR((k*a)/ b,"La bande est une PARTIE ("+FR(a,b)+") de la tablette : on cherche le tout, il faut "+(a<b?"plus":"moins")+" de carreaux."),TR(k+b,"On ne fait pas une addition : on cherche d'abord la valeur de "+FR(1,b)+"."),TR(k*b,"D'abord "+FR(1,b)+" : divise par "+a+", puis multiplie par "+b+".")]});};
const reprQuel=()=>{const d=pk([6,8,10,12]),divs=[2,3,4,5,6].filter((q)=>d%q===0&&q<d),q=pk(divs),p=R.int(1,2*q-1);if(p%q===0||gcd2(p,q)!==1)return null;
const v=(p*d)/ q,others=[];
const libre=(k)=>k>0&&k<2*d&&k%d&&[v].concat(others).every((x)=>Math.abs(x-k)>=2);
if(libre(p))others.push(p);for(const k of shf([...Array(2*d).keys()])){if(others.length>=2)break;if(libre(k))others.push(k);}if(others.length<2)return null;
const pos=shf([v].concat(others)),lab=["A","B","C"],good=pos.indexOf(v);
return Object.assign(Qv("Quel point représente la fraction "+FR(p,q)+" ? Tape 1 pour "+M("A")+", 2 pour "+M("B")+", 3 pour "+M("C")+".",good+1,
"Chaque graduation vaut "+FR(1,d)+" ; "+FR(p,q)+" "+M("= \\frac{"+v+"}{"+d+"}")+", donc il faut "+v+" graduations depuis 0, c'est le point "+M(lab[good])+".",
{ctx:"repr-quel-point",shownOk:true,fig:FIG.fracLine(2,d,pos.map((x,i)=>[x/ d,lab[i]])),guide:[GS("Écris "+FR(p,q)+" avec le dénominateur "+d+" : numérateur ?",v,M("\\frac{"+p+"}{"+q+"} = \\frac{"+v+"}{"+d+"}")+"."),GS("Numéro du point (1 = A, 2 = B, 3 = C) ?",good+1,M(lab[good])+".")],
traps:pos.map((x,i)=>(i===good?null:TR(i+1,"Le point "+M(lab[i])+" est à "+x+" graduations, soit "+M("\\frac{"+x+"}{"+d+"}")+"."))).filter(Boolean)}),{choix:3});};
add("fracrep",1,[B("fracrep",1,/ordre croissant/,"ranger"),B("fracrep",1,/de ces deux fractions/,"compare-meme"),B("fracrep",2,/plus proche de 1/,"proche-un"),B("fracrep",3,/comprise entre deux entiers/,"encadrer"),()=>pk2([reprFig(1),reprDroite(1)])()]);
add("fracrep",2,[B("fracrep",2,/de ces deux fractions/,"compare"),B("fracrep",2,/plus proche de 1/,"proche-un"),B("fracrep",3,/comprise entre deux entiers/,"encadrer"),approxF(false),B("fracrep",1,/ordre croissant/,"ranger"),()=>pk2([reprFig(2),reprDroite(2),reprPlacer(false)])()]);
add("fracrep",3,[B("fracrep",3,/comprise entre deux entiers/,"encadrer"),B("fracrep",3,/Combien de nombres entiers/,"compter"),approxF(true),B("fracrep",2,/de ces deux fractions/,"compare"),B("fracrep",2,/plus proche de 1/,"proche-un"),()=>pk2([reprUnite,reprQuel,reprPlacer(true)])()]);
T9.fracrep=[["Représenter une fraction (figure, droite graduée)",["repr-figure","repr-quadrillage","repr-droite","repr-droite-2","repr-placer","repr-placer-equiv","repr-unite","repr-quel-point"]],["Comparer deux fractions",["compare-meme","compare"]],["Ranger, proche de 1",["ranger","proche-un"]],["Encadrer, donner une approximation",["encadrer","compter","approx"]]];
C9.fracrep=["Lire une fraction (figure, droite graduée) ; comparer, ranger, encadrer","Quadrillage, droite jusqu'à 2, placer une fraction ; dénominateurs différents, approximation au dixième","Retrouver l'unité, point d'une fraction équivalente ; entiers compris entre deux fractions, approximation au centième"];
add("fracsimp",1,[B("fracsimp",1,/amplifié/,"amplif"),B("fracsimp",1,/Complète/,"complete"),B("fracsimp",2,/Par quel nombre faut-il simplifier/,"simp-par"),egalesF]);
add("fracsimp",2,[B("fracsimp",1,/Complète/,"complete"),B("fracsimp",2,/Rends la fraction/,"irr-den"),B("fracsimp",2,/Par quel nombre faut-il simplifier/,"simp-par"),egalesF,B("fracsimp",3,/^Écris .*fraction irréductible/,"dec-frac")]);
add("fracsimp",3,[B("fracsimp",3,/Rends la fraction/,"irr-grand"),B("fracsimp",3,/^Écris .*fraction irréductible/,"dec-frac"),egalesF,B("fracsimp",1,/Complète/,"complete")]);
T9.fracsimp=[["Amplifier",["amplif","complete"]],["Simplifier (fraction irréductible)",["simp-par","irr-den","irr-grand"]],["Fractions égales, décimal → fraction",["egales","dec-frac"]]];
C9.fracsimp=["Amplifier, compléter, simplifier, fractions égales","Fraction irréductible, décimal en fraction","Grandes fractions à rendre irréductibles (épreuve)"];
add("fracconv",1,[old("fracconv",1,["f2d","d2f"]),old("fracconv",1,["p2d"]),old("fracconv",1,["test","sport","billes"]),old("fracconv",2,["compare"])]);
add("fracconv",2,[old("fracconv",2,["p2f","f2p"]),old("fracconv",2,["per1"]),old("fracconv",2,["compare"]),old("fracconv",1,["d2f"]),pctDe(false)]);
add("fracconv",3,[pctDe(true),old("fracconv",2,["compare"]),old("fracconv",2,["f2p"]),old("fracconv",2,["per1"])]);
T9.fracconv=[["Fraction ↔ nombre décimal (périodiques compris)",["f2d","d2f","per1"]],["Pourcentage ↔ fraction ou décimal",["p2d","p2f","f2p"]],["Comparer, pourcentage d'une quantité",["compare","test","sport","billes","pct-de"]]];
C9.fracconv=["Fraction, décimal, pourcentage d'un effectif","Pourcentages ↔ fractions, tiers et neuvièmes, % d'un nombre","% d'un décimal, comparer trois écritures (épreuve)"];

const perQcm=()=>{const d=pk([11,33,99]),n=R.int(1,d-1),gc=(x,y)=>(y?gc(y,x%y):x);if(gc(n,d)!==1)return null;const g=String(Math.round((n/ d)*99)).padStart(2,"0"),x="0{,}"+g+g+g+"\\ldots",gg=+g;
return QC("Laquelle de ces fractions est égale à "+M(x)+" ?",[[M("\\frac{"+n+"}{"+d+"}"),""],[M("\\frac{"+gg+"}{100}"),"C'est 0,"+g+" (décimal limité) : la période se répète, on divise par 99."],[M("\\frac{"+gg+"}{90}"),"La période a deux chiffres : on divise par 99, pas par 90."],[M("\\frac{"+gg+"}{9}"),"On divise par 9 quand la période a UN chiffre ; ici elle en a deux."]],
M(x+" = \\frac{"+gg+"}{99}")+(d===99?"":" = "+M("\\frac{"+n+"}{"+d+"}"))+" (période de deux chiffres : on divise par 99).","per-qcm");};const perQcm2=()=>{const q=perQcm();if(q)q.guide.unshift(GS("La période a deux chiffres : par quel nombre divise-t-on le groupe qui se répète ?",99,"Par 99."));return q;};
add("fracper",1,[B("fracper",1,/répète le groupe/,"rang-groupe"),B("fracper",1,/Dans l'écriture décimale de .*chiffre après/,"rang-frac"),B("fracper",2,/Combien de chiffres contient la période/,"periode-long"),B("fracper",3,/^(?!.*seul le).*sous forme de fraction/,"per-entier")]);
add("fracper",2,[B("fracper",2,/Combien de chiffres contient la période/,"periode-long"),B("fracper",2,/\+/,"somme-neuviemes"),B("fracper",2,/groupe de deux chiffres/,"groupe-deux"),B("fracper",1,/Dans l'écriture décimale de .*chiffre après/,"rang-frac"),B("fracper",3,/^(?!.*seul le).*sous forme de fraction/,"per-entier"),B("fracper",1,/répète le groupe/,"rang-groupe")]);
add("fracper",3,[perQcm2,B("fracper",3,/^(?!.*seul le).*sous forme de fraction/,"per-entier"),B("fracper",2,/\+/,"somme-neuviemes"),B("fracper",2,/groupe de deux chiffres/,"groupe-deux"),B("fracper",1,/répète le groupe/,"rang-groupe")]);
T9.fracper=[["Écriture décimale d'une fraction (période)",["rang-frac","periode-long","groupe-deux"]],["Chiffre d'un rang donné",["rang-groupe"]],["Nombre périodique → fraction (tiers, neuvièmes)",["per-entier","somme-neuviemes","per-qcm"]]];
C9.fracper=["Période, chiffre d'un rang, tiers et neuvièmes","Longueur de la période, sommes de neuvièmes","Périodiques en fractions (épreuve)"];
add("fractout",1,[B("fractout",1,/^Calcule les/,"de-nombre"),B("fractout",1,/trajet/,"trajet"),B("fractout",1,/minutes/,"minutes"),B("fractout",2,/gâteau/,"gateau"),B("fractout",3,/d'un nombre valent/,"nombre")]);
add("fractout",2,[B("fractout",2,/réservoir/,"reservoir-reste"),B("fractout",2,/classe/,"garcons"),old("fractout",2,["erreur"]),B("fractout",2,/gâteau/,"gateau"),B("fractout",3,/dépensé/,"argent"),B("fractout",1,/trajet/,"trajet")]);
add("fractout",3,[B("fractout",3,/d'un nombre valent/,"nombre"),B("fractout",3,/dépensé/,"argent"),B("fractout",3,/rempli aux/,"capacite"),B("fractout",2,/classe/,"garcons"),B("fractout",1,/minutes/,"minutes")]);
T9.fractout=[["Fraction d'une quantité",["de-nombre","trajet","minutes"]],["Ce qui reste",["gateau","reservoir-reste","garcons","erreur"]],["Retrouver le tout",["nombre","argent","capacite"]]];
C9.fractout=["Fraction d'un nombre, d'un trajet, d'une heure","Ce qui reste (gâteau, réservoir, classe)","Retrouver le tout (épreuve)"];


const propReco=()=>{const S=[["Le prix payé et le nombre de croissants achetés (même prix pour chaque croissant)",1],["La taille d'un enfant et son âge",0],["La distance parcourue à vitesse constante et la durée du trajet",1],["Le prix d'une course en taxi (prise en charge, puis prix par km) et la distance",0],["La masse de farine et le nombre de gâteaux identiques",1],["La note à un test et le temps passé à réviser",0],["Le périmètre d'un carré et la longueur de son côté",1],["L'aire d'un carré et la longueur de son côté",0]],ok=pk(S.filter((x)=>x[1])),no=shf(S.filter((x)=>!x[1])).slice(0,2);
const yes=R.rand()<0.5;if(yes)return QC("Laquelle de ces situations est une situation de proportionnalité ?",[[ok[0],""]].concat(no.map((x)=>[x[0],"Doubler l'une ne double pas l'autre : pas de proportionnalité."])),"Dans « "+ok[0].toLowerCase()+" », doubler l'une double l'autre : c'est proportionnel.","reco");
const n1=pk(S.filter((x)=>!x[1])),oks=shf(S.filter((x)=>x[1])).slice(0,2);
return QC("Laquelle de ces situations n'est PAS une situation de proportionnalité ?",[[n1[0],""]].concat(oks.map((x)=>[x[0],"Ici, doubler l'une double l'autre : c'est proportionnel."])),"Dans « "+n1[0].toLowerCase()+" », doubler l'une ne double pas l'autre.","reco");};
const recoTab=()=>{const k=pk([2.5,3,4,1.5,6,0.8]),xs=shf([2,3,4,5,6,8,10]).slice(0,3).sort((a,b)=>a-b),ys=xs.map((x)=>r6(k*x)),i=R.int(0,2),bad=r6(ys[i]+pk([-1,1,2,-2])*(k<1?0.1:1));if(bad<=0)return null;
const row=(y)=>"<table class=\"mtab\"><tr><th>x</th>"+xs.map((x)=>"<td>"+Dt(x)+"</td>").join("")+"</tr><tr><th>y</th>"+y.map((v)=>"<td>"+Dt(v)+"</td>").join("")+"</tr></table>";
return Qv("Ce tableau devrait être un tableau de proportionnalité, mais un nombre de la 2e ligne est faux :"+row(ys.map((y,j)=>(j===i?bad:y)))+"Par quel nombre faut-il remplacer "+M(D(bad))+" ?",ys[i],"Le coefficient vaut "+M(D(k))+" ("+M(D(ys[(i+1)%3])+" : "+xs[(i+1)%3]+" = "+D(k))+") : "+M(xs[i]+" \\cdot "+D(k)+" = "+D(ys[i]))+".",
{ctx:"reco-tab",guide:[GS("Coefficient (calculé sur une colonne juste) ?",k,M(D(k))+"."),GS("Bonne valeur ?",ys[i],M(D(ys[i]))+".")],traps:[TR(bad,"Ce nombre ne respecte pas le coefficient "+Dt(k)+".")]});};
const perimK=()=>{const P=R.int(9,30),k=pk([2,3,1.5,2.5,0.5]),v=r6(P*k);
return Qv("Un triangle de périmètre "+M(P)+" cm est "+(k<1?"réduit":"agrandi")+" : chaque longueur est multipliée par "+M(D(k))+". Quel est le périmètre de la nouvelle figure (en cm) ?",v,"Toutes les longueurs sont multipliées par "+M(D(k))+", le périmètre aussi : "+M(P+" \\cdot "+D(k)+" = "+D(v))+" cm.",
{ctx:"perim-k",guide:[GS("Nouveau périmètre (cm) ?",v,M(D(v))+" cm.")],traps:[TR(r6(P+k),"On multiplie par "+Dt(k)+", on n'ajoute pas."),TR(r6(P*k*k),"Le périmètre est une longueur : un seul facteur "+Dt(k)+".")]});};
const angleK=()=>{const a=R.int(25,75),k=pk([2,3,4]);
return Qv("Un triangle a un angle de "+M(a+"°")+". On l'agrandit : chaque longueur est multipliée par "+M(k)+". Combien mesure cet angle dans le triangle agrandi (en degrés) ?",a,"Un agrandissement conserve les angles : l'angle mesure toujours "+M(a+"°")+".",
{ctx:"angle-k",shownOk:true,guide:[GS("L'angle dans la figure agrandie ?",a,"Les angles ne changent pas : "+M(a+"°")+".")],traps:[TR(a*k,"Les longueurs sont multipliées, pas les angles.")]});};
add("prop",1,[B("prop",1,/pommes/,"pommes"),B("prop",1,/cahiers/,"cahiers"),B("prop",1,/consomme/,"conso"),propReco]);
add("prop",2,[B("prop",2,/robinet/,"robinet"),B("prop",2,/recette/,"recette"),B("prop",2,/machine/,"machine"),propReco,B("prop",1,/pommes/,"pommes")]);
add("prop",3,[B("prop",3,/imprimante/,"imprimante"),B("prop",3,/tissu/,"tissu"),propReco,B("prop",2,/recette/,"recette"),B("prop",2,/robinet/,"robinet")]);
T9.prop=[["Quatrième proportionnelle : prix",["pommes","cahiers","tissu"]],["Quatrième proportionnelle : autres grandeurs",["conso","robinet","recette","machine","imprimante"]],["Reconnaître une situation de proportionnalité",["reco"]]];
C9.prop=["Prix, consommation, reconnaître la proportionnalité","Recettes, débits, machines","Décimaux (imprimante, tissu), situations (épreuve)"];
add("proptab",1,[B("proptab",1,/pommes/,"coef-prix"),B("proptab",1,/Par quel nombre multiplie/,"mult-par"),B("proptab",1,/correspond à \\\(/,"tab-1"),recoTab]);
add("proptab",2,[B("proptab",2,/Quel est le coefficient/,"coef"),B("proptab",2,/correspond à \\\(/,"tab-2"),B("proptab",2,/recette/,"par-personne"),recoTab]);
add("proptab",3,[B("proptab",3,/Le tableau est un tableau/,"complete"),B("proptab",3,/Tableau de proportionnalité :/,"complete-somme"),recoTab,B("proptab",2,/Quel est le coefficient/,"coef")]);
T9.proptab=[["Coefficient de proportionnalité",["coef-prix","mult-par","coef"]],["Compléter un tableau",["tab-1","tab-2","par-personne","complete","complete-somme"]],["Reconnaître et corriger un tableau",["reco-tab"]]];
C9.proptab=["Coefficient, compléter, corriger un tableau","Coefficients décimaux, par personne","Compléter par sommes ou rapports (épreuve)"];
add("change",1,[B("change",1,/Pour 1 CHF, on obtient/,"chf-eur"),B("change",1,/Un repas coûte/,"repas"),B("change",1,/Le taux de change est/,"taux-1"),B("change",2,/Tu as/,"tu-as"),B("change",3,/Un jeu coûte/,"jeu")]);
add("change",2,[B("change",2,/Le taux de change est/,"taux-2"),B("change",2,/Tu as/,"tu-as"),B("change",2,/Au taux/,"billet"),B("change",1,/Un repas coûte/,"repas"),B("change",3,/hôtel/,"hotel")]);
add("change",3,[B("change",3,/Un jeu coûte/,"jeu"),B("change",3,/hôtel/,"hotel"),B("change",3,/baskets/,"baskets"),B("change",2,/Au taux/,"billet"),B("change",1,/Le taux de change est/,"taux-1")]);
T9.change=[["Multiplier par le taux",["chf-eur","repas","taux-1"]],["Diviser par le taux",["taux-2","tu-as","billet"]],["Comparer des prix dans deux monnaies",["jeu","hotel","baskets"]]];
C9.change=["CHF ↔ EUR, repas à l'étranger","Convertir dans l'autre sens, billets de train","Où est-ce moins cher ? (épreuve)"];
add("agrand",1,[B("agrand",1,/photocopie/,"facteur"),B("agrand",1,/rectangle de/,"facteur-rect"),B("agrand",1,/photo de/,"facteur-frac"),B("agrand",2,/agrandit une photo/,"photo"),angleK]);
add("agrand",2,[B("agrand",2,/agrandit une photo/,"photo"),B("agrand",2,/triangle de côtés/,"triangle"),B("agrand",2,/moitié/,"perim-moitie"),perimK,B("agrand",1,/photocopie/,"facteur")]);
add("agrand",3,[B("agrand",3,/transforme un plan/,"segment"),B("agrand",3,/chaque longueur est multipliée/,"frac"),B("agrand",3,/figure réduite/,"reduit"),perimK,B("agrand",1,/photo de/,"facteur-frac")]);
T9.agrand=[["Trouver le coefficient d'agrandissement",["facteur","facteur-rect","facteur-frac"]],["Calculer une longueur agrandie ou réduite",["photo","triangle","segment","frac","reduit"]],["Périmètres et angles",["perim-moitie","perim-k","angle-k"]]];
C9.agrand=["Coefficient, photo agrandie, angles conservés","Triangles, périmètres","Plans, coefficients fractionnaires, réductions (épreuve)"];


const progCalc=(dur)=>()=>{const a=pk([3,4,5,2]),b=R.int(2,9),x=dur?pk([2.5,1.5,0.5,3.5]):R.int(3,12),c=pk([2,3]);
if(!dur){const v=a*x+b;return Qv("Programme de calcul : choisis un nombre, multiplie-le par "+M(a)+", puis ajoute "+M(b)+". Quel résultat obtient-on en choisissant "+M(x)+" ?",v,M(a+" \\cdot "+x+" + "+b+" = "+v)+" (expression "+M(a+"n + "+b)+").",{ctx:"programme",guide:[GS(M(a+" \\cdot "+x)+" = ?",a*x,M(a*x)+"."),GS("Résultat ?",v,M(v)+".")],traps:[TR(a*(x+b),"D'abord multiplier, puis ajouter."),TR(x+b,"N'oublie pas de multiplier par "+a+".")]});}
const v=r6((x+b)*(x+b)-c*x);
return Qv("Programme de calcul : choisis un nombre, ajoute-lui "+M(b)+", élève le résultat au carré, puis retire "+M(c)+" fois le nombre choisi. Quel résultat obtient-on en choisissant "+M(D(x))+" ?",v,"Expression "+M("(n + "+b+")^2 - "+c+"n")+" : "+M("("+D(x)+" + "+b+")^2 - "+c+" \\cdot "+D(x)+" = "+D(r6((x+b)**2))+" - "+D(r6(c*x))+" = "+D(v))+".",
{ctx:"programme",guide:[GS(M(D(x)+" + "+b)+" = ?",r6(x+b),M(D(r6(x+b)))+"."),GS("Au carré ?",r6((x+b)**2),M(D(r6((x+b)**2)))+"."),GS("Résultat ?",v,M(D(v))+".")],traps:[TR(r6(x*x+b*b-c*x),"Le carré d'une somme n'est pas la somme des carrés."),TR(r6((x+b)*2-c*x),"Au carré : multiplier par lui-même, pas par 2.")]});};
const valNat=()=>{const a=R.int(3,12),b=pk([1.5,2.5,0.5,4.5]),[E,f]=pk([["3a + 2b",(p,q)=>3*p+2*q],["a^2 + 4b",(p,q)=>p*p+4*q],["2(a + b)",(p,q)=>2*(p+q)],["ab - a",(p,q)=>p*q-p],["\\frac{a}{2} + 3b",(p,q)=>p/ 2+3*q]]),v=r6(f(a,b));if(v<=0)return null;
return Qv("Calcule "+M(E)+" pour "+M("a = "+a)+" et "+M("b = "+D(b))+".",v,"On remplace "+M("a")+" par "+M(a)+" et "+M("b")+" par "+M(D(b))+" ("+M("ab = a \\cdot b")+") : "+M(D(v))+".",
{ctx:"val-nat",guide:[GS("Valeur de l'expression ?",v,M(D(v))+".")],traps:[TR(r6(f(b,a)),"Remplace a par "+a+" et b par "+Dt(b)+", pas l'inverse.")]});};
const compareExpr=()=>{const x=pk([1.5,2.5,0.5,3]),A=r6(2*x*x),Bv=r6(3*x+1),Cv=r6((x+1)*(x+1));
return Qv("Pour "+M("x = "+D(x))+", calcule "+M("A = 2x^2")+", "+M("B = 3x + 1")+" et "+M("C = (x + 1)^2")+". Quelle est la plus grande des trois valeurs ?",Math.max(A,Bv,Cv),M("A = "+D(A))+", "+M("B = "+D(Bv))+", "+M("C = "+D(Cv))+" : la plus grande vaut "+M(D(Math.max(A,Bv,Cv)))+".",
{ctx:"comparer",guide:[GS(M("A = 2x^2")+" = ?",A,M("2 \\cdot "+D(x)+"^2 = "+D(A))+"."),GS(M("B")+" = ?",Bv,M(D(Bv))+"."),GS(M("C")+" = ?",Cv,M(D(Cv))+"."),GS("La plus grande ?",Math.max(A,Bv,Cv),M(D(Math.max(A,Bv,Cv)))+".")],traps:[TR(r6((2*x)**2),M("2x^2")+" : seul "+M("x")+" est au carré.")]});};
const okPosNat=(q)=>!/=\s*-|\\frac\{-|-\\frac/.test(String(q.q)),noRed=(q)=>!/réduite/.test(String(q.q));
add("valnum",1,[old("valnum",1,["perim","aire"]),old("valnum",2,["trapeze"]),old("valnum",2,["dec"],null,okPosNat),progCalc(false)]);
add("valnum",2,[old("valnum",2,["dec"],null,okPosNat),old("valnum",3,["dec2"]),old("valnum",3,["formule-pave"]),progCalc(true),valNat]);
add("valnum",3,[old("valnum",3,["dec2"]),old("valnum",3,["carre-dec"]),old("valnum",3,["formule-pave"]),progCalc(true),compareExpr]);
T9.valnum=[["Substituer dans une formule de géométrie",["perim","aire","trapeze","formule-pave"]],["Valeur d'une expression (naturels, décimaux)",["dec","dec2","carre-dec","val-nat"]],["Programmes de calcul, comparer des expressions",["programme","comparer"]]];
C9.valnum=["Formules, programme de calcul, décimaux","Deux lettres, aire d'un pavé, programmes","Carrés, comparer trois expressions (épreuve)"];



const SU=(t)=>M(t.join(" \\;;\\; "))+" ; …";
const arith=()=>{let a=R.int(2,40),d=R.int(3,12);const dec=R.rand()<0.3&&a<6*d+20;if(dec)a+=5*d;return{a,d:dec?-d:d,t:[0,1,2,3].map((k)=>a+k*(dec?-d:d))};};
const suiteSuivant=()=>{const{d,t}=arith(),v=t[3]+d;if(v<=0)return null;
return Qv("Complète la suite : "+SU(t)+" Quel est le nombre suivant ?",v,"D'un nombre au suivant, on "+(d>0?"ajoute "+M(d):"soustrait "+M(-d))+", donc "+M(t[3]+(d>0?" + "+d:" - "+-d)+" = "+v)+".",
{ctx:"suite-suivant",guide:[GS("Écart entre deux nombres qui se suivent ("+M(t[1]+" - "+t[0])+") ?",d,M(d)+"."),GS("Nombre suivant ?",v,M(v)+".")],
traps:[TR(t[3]+2*d,"On cherche le nombre qui vient JUSTE après "+M(t[3])+"."),TR(t[3]-d,d>0?"La suite augmente : le nombre suivant est plus grand.":"La suite diminue : le nombre suivant est plus petit.")]});};
const suiteManquant=()=>{const{a,d}=arith(),t=[0,1,2,3,4].map((k)=>a+k*d);if(t[4]<=0)return null;const k=R.int(1,3),v=t[k];
return Qv("Dans cette suite, on ajoute (ou on enlève) toujours le même nombre. Quel nombre manque ? "+M(t.map((x,i)=>(i===k?"\\ldots":x)).join(" \\;;\\; ")),v,
"L'écart constant vaut "+M(d)+" (par exemple "+M(t[k===1?3:1]+" - "+t[k===1?2:0]+" = "+d)+") ; le nombre manquant est "+M(t[k-1]+(d>0?" + "+d:" - "+-d)+" = "+v)+".",
{ctx:"suite-manquant",guide:[GS("Écart constant entre deux nombres voisins ?",d,M(d)+"."),GS("Nombre manquant ?",v,M(v)+".")],
traps:[TR(t[k-1]+2*d,"Il n'y a qu'un nombre qui manque : on ajoute une seule fois l'écart."),TR(t[k+1]+d,"Le nombre manquant est ENTRE "+M(t[k-1])+" et "+M(t[k+1])+".")]});};
const suitePas=()=>{const{d,t}=arith();if(d<0)return null;
return Qv("Dans la suite "+SU(t)+" on passe d'un nombre au suivant en ajoutant toujours le même nombre. Lequel ?",d,M(t[1]+" - "+t[0]+" = "+d)+", et de même "+M(t[2]+" - "+t[1]+" = "+d)+". On ajoute donc "+M(d)+".",
{ctx:"suite-pas",guide:[GS(M(t[1]+" - "+t[0])+" = ?",d,M(d)+"."),GS("Et "+M(t[2]+" - "+t[1])+" ?",d,M(d)+" : c'est toujours le même écart.")],
traps:[TR(t[0]+t[1],"On cherche l'ÉCART entre deux nombres voisins : une soustraction.")]});};
const suiteMult=()=>{const q=pk([2,3,2,10]),a=q===10?R.int(2,9):R.int(2,7),t=[0,1,2,3].map((k)=>a*q**k),v=t[3]*q;
return Qv("Complète la suite : "+SU(t)+" Quel est le nombre suivant ?",v,"Les écarts ne sont pas constants ("+M(t[1]-t[0])+", "+M(t[2]-t[1])+", …) : chaque nombre est le précédent multiplié par "+M(q)+". "+M(t[3]+" \\cdot "+q+" = "+v)+".",
{ctx:"suite-mult",guide:[GS("Par combien multiplie-t-on pour passer de "+M(t[1])+" à "+M(t[2])+" ?",q,M(t[2]+" : "+t[1]+" = "+q)+"."),GS("Nombre suivant ?",v,M(t[3]+" \\cdot "+q+" = "+v)+".")],
traps:[TR(t[3]+(t[3]-t[2]),"L'écart n'est pas constant : on ne rajoute pas le dernier écart, on MULTIPLIE."),TR(t[3]+t[1]-t[0],"Les écarts changent : la règle est une multiplication.")]});};
const suiteEcarts=()=>{const a=R.int(1,20),e0=R.int(1,4),s=pk([1,2]),t=[a];for(let k=0;k<4;k++)t.push(t[k]+e0+s*k);const v=t[4]+e0+4*s;
return Qv("Complète la suite : "+SU(t)+" Quel est le nombre suivant ?",v,"Les écarts sont "+[1,2,3,4].map((k)=>M(t[k]-t[k-1])).join(", ")+", ils augmentent de "+M(s)+" à chaque fois. Le prochain écart vaut "+M(e0+4*s)+", donc "+M(t[4]+" + "+(e0+4*s)+" = "+v)+".",
{ctx:"suite-ecarts",guide:[GS("Dernier écart ("+M(t[4]+" - "+t[3])+") ?",e0+3*s,M(e0+3*s)+"."),GS("Prochain écart ?",e0+4*s,"Les écarts augmentent de "+M(s)+", donc "+M(e0+4*s)+"."),GS("Nombre suivant ?",v,M(v)+".")],
traps:[TR(t[4]+e0+3*s,"Les écarts augmentent à chaque fois : le prochain écart est plus grand que le dernier."),TR(t[4]+e0,"Les écarts ne sont pas constants : regarde comment ils changent.")]});};
const suiteRang=()=>{const a=R.int(2,15),d=R.int(3,9),n=pk([10,20,15,50]),v=a+(n-1)*d,t=[0,1,2,3].map((k)=>a+k*d);
return Qv("Voici le début d'une suite : "+SU(t)+" On ajoute toujours "+M(d)+". Quel est le "+n+"<sup>e</sup> nombre de la suite ?",v,
"Du 1<sup>er</sup> au "+n+"<sup>e</sup> nombre, on ajoute "+M(d)+" exactement "+M(n-1)+" fois : "+M(a+" + "+(n-1)+" \\cdot "+d+" = "+v)+".",
{ctx:"suite-rang",guide:[GS("Combien de fois ajoute-t-on "+M(d)+" pour passer du 1<sup>er</sup> au "+n+"<sup>e</sup> nombre ?",n-1,M(n-1)+" fois (pas "+n+")."),GS(n+"<sup>e</sup> nombre ?",v,M(a+" + "+(n-1)+" \\cdot "+d+" = "+v)+".")],
traps:[TR(a+n*d,"Du 1er au "+n+"e nombre, il y a "+(n-1)+" « sauts », pas "+n+"."),TR(n*d,"On part du premier nombre, "+M(a)+", pas de 0.")]});};
const suiteAllum=()=>{const[a,b,nom]=pk([[4,3,"une rangée de carrés"],[3,2,"une rangée de triangles"],[6,5,"une rangée d'hexagones"],[5,4,"une rangée de pentagones"]]),n=pk([10,12,20,25,30]),v=a+(n-1)*b;
return Qv("Avec des allumettes, on construit "+nom+" collés côte à côte. Il faut "+M(a)+" allumettes pour la figure 1, "+M(a+b)+" pour la figure 2 et "+M(a+2*b)+" pour la figure 3. Combien d'allumettes faut-il pour la figure "+n+" ?",v,
"À chaque figure, on ajoute "+M(b)+" allumettes (un côté est partagé). Pour la figure "+n+", "+M(a+" + "+(n-1)+" \\cdot "+b+" = "+v)+".",
{ctx:"suite-allumettes",guide:[GS("Combien d'allumettes ajoute-t-on d'une figure à la suivante ?",b,M(b)+"."),GS("Combien d'ajouts de la figure 1 à la figure "+n+" ?",n-1,M(n-1)+"."),GS("Allumettes de la figure "+n+" ?",v,M(v)+".")],
traps:[TR(n*a,"Les formes sont collées : un côté est commun, on n'ajoute que "+b+" allumettes à chaque fois."),TR(a+n*b,"De la figure 1 à la figure "+n+", on ajoute "+(n-1)+" fois, pas "+n+"."),TR(n*b,"Il faut partir des "+a+" allumettes de la figure 1.")]});};
const suiteQuelRang=()=>{const a=R.int(2,12),d=R.int(3,8),n=R.int(15,40),v=a+(n-1)*d,t=[0,1,2,3].map((k)=>a+k*d);
return Qv("Dans la suite "+SU(t)+" on ajoute toujours "+M(d)+". À quel rang se trouve le nombre "+M(v)+" ? (Le premier nombre, "+M(a)+", est au rang 1.)",n,
"De "+M(a)+" à "+M(v)+", on a ajouté "+M(v-a)+", soit "+M((v-a)+" : "+d+" = "+(n-1))+" fois "+M(d)+". Le nombre "+M(v)+" est donc au rang "+M(n-1+" + 1 = "+n)+".",
{ctx:"suite-quel-rang",guide:[GS("Combien a-t-on ajouté en tout de "+M(a)+" à "+M(v)+" ?",v-a,M(v+" - "+a+" = "+(v-a))+"."),GS("Combien de fois "+M(d)+" ?",n-1,M((v-a)+" : "+d+" = "+(n-1))+"."),GS("Rang ?",n,"On compte aussi le premier nombre, donc "+M(n)+".")],
traps:[TR(n-1,"Le premier nombre est au rang 1 : ajoute 1 au nombre de sauts."),TR(Math.round(v/ d),"On part de "+M(a)+", pas de 0 : enlève d'abord le premier nombre.")]});};
const suiteExpr=()=>{const d=R.int(2,9),c=R.int(1,9);if(c===d)return null;const t=[1,2,3,4].map((n)=>d*n+c);
return QC("Voici une suite : "+SU(t)+" ("+M(t[0])+" est au rang 1, "+M(t[1])+" au rang 2, …). Quelle expression donne le nombre au rang "+M("n")+" ?",
[[M(d+"n + "+c),""],[M(c+"n + "+d),"Au rang 1, on obtient "+M(c+" \\cdot 1 + "+d+" = "+(c+d))+(c+d===t[0]?" ; mais au rang 2, on obtient "+M(2*c+d)+" au lieu de "+M(t[1])+".":", pas "+M(t[0])+".")],[M("n + "+d),"On ajoute "+M(d)+" à chaque rang : "+M("n")+" est multiplié par "+M(d)+"."],[M(d+"n + "+t[0]),"Au rang 1, on obtiendrait "+M(d+t[0])+" au lieu de "+M(t[0])+"."]],
"On ajoute "+M(d)+" à chaque rang : le nombre vaut "+M(d+"n")+" plus une constante. Au rang 1, "+M(d+" \\cdot 1 + "+c+" = "+t[0])+". Expression : "+M(d+"n + "+c)+".","suite-expression");};
add("litelab",1,[old("litelab",1,["phrase","carre","phrase-somme"]),old("litelab",2,["aire"]),old("litelab",3,["prix"]),()=>pk2([suiteSuivant,suiteManquant,suitePas])()]);
add("litelab",2,[old("litelab",2,["entiers"],null,noRed),old("litelab",2,["aire"]),old("litelab",1,["phrase-somme"]),old("litelab",3,["decoupe"]),()=>pk2([suiteMult,suiteEcarts,suiteRang])()]);
add("litelab",3,[old("litelab",3,["pave"]),old("litelab",3,["prix"]),old("litelab",3,["decoupe"]),old("litelab",1,["carre"]),old("litelab",2,["entiers"],null,noRed),()=>pk2([suiteAllum,suiteQuelRang,suiteExpr])()]);
T9.litelab=[["Traduire une phrase en expression",["phrase","carre","phrase-somme"]],["Exprimer une grandeur d'une figure",["aire","pave","decoupe"]],["Exprimer une situation (prix, nombres consécutifs)",["entiers","prix"]],["Suites de nombres : compléter, trouver la règle",["suite-suivant","suite-manquant","suite-pas","suite-mult","suite-ecarts","suite-rang","suite-allumettes","suite-quel-rang","suite-expression"]]];
C9.litelab=["Traduire une phrase, aire d'un rectangle, prix, compléter une suite","Nombres consécutifs, figures découpées, suites multiplicatives et 10e nombre","Volume d'un pavé, figures découpées, motifs d'allumettes (épreuve)"];


const transInv=()=>{const A=[R.int(-5,5),R.int(-5,5)],v=[R.nz(-5,5),R.nz(-5,5)],Bp=[R.int(-5,5),R.int(-5,5)],A2=[A[0]+v[0],A[1]+v[1]],B2=[Bp[0]+v[0],Bp[1]+v[1]];if(A[0]===Bp[0]&&A[1]===Bp[1])return null;
const P=(p)=>"("+p[0]+" \\,;\\, "+p[1]+")";
return{q:"Une translation envoie "+M("A"+P(A))+" sur "+M("A'"+P(A2))+". Quelles sont les coordonnées de l'image de "+M("B"+P(Bp))+" ? Réponds « x ; y ».",spec:{kind:"pair",values:B2},sol:"La translation ajoute "+M(v[0])+" à l'abscisse et "+M(v[1])+" à l'ordonnée (de A à A') : "+M("B'"+P(B2))+".",
guide:[GS("De combien augmente l'abscisse (de A à A') ?",v[0],M(A2[0]+" - ("+A[0]+") = "+v[0])+"."),GS("De combien augmente l'ordonnée ?",v[1],M(A2[1]+" - ("+A[1]+") = "+v[1])+"."),GS("Abscisse de B' ?",B2[0],M(B2[0])+"."),GS("Ordonnée de B' ?",B2[1],M(B2[1])+".")],ctx:"trans-inverse",co:[9]};};
const noRot=(q)=>!/rotation/.test(String(q.q));
add("symetries",1,[B("symetries",1,/symétrie d'axe/,"sym-ox"),old("symetries",1,["v27-sym-inv","v27-sym-dist"]),B("symetries",2,/symétrie de centre/,"sym-o"),B("symetries",2,/translation/,"translation")]);
add("symetries",2,[B("symetries",2,/symétrie de centre/,"sym-o"),B("symetries",2,/translation/,"translation"),old("symetries",1,["v27-sym-dist","v27-sym-inv"]),transInv]);
add("symetries",3,[old("symetries",3,["v27-sym-axe-h"]),B("symetries",3,/symétrie de centre/,"sym-c"),transInv,B("symetries",2,/translation/,"translation")]);
T9.symetries=[["Symétrie axiale",["sym-ox","v27-sym-inv","v27-sym-dist","v27-sym-axe-h"]],["Symétrie centrale",["sym-o","sym-c"]],["Translation",["translation","trans-inverse"]]];
C9.symetries=["Image par une symétrie d'axe Ox, de centre O, translation","Centre O, translations, distances","Axe y = k, centre quelconque, translation donnée par un point (épreuve)"];



const FS={
carre:["ce carré",4,1,2,"Le carré a 4 axes, les 2 droites qui joignent les milieux des côtés opposés ET les 2 diagonales."],
rectangle:["ce rectangle",2,1,4,"Les diagonales d'un rectangle ne sont pas des axes : plie-le selon une diagonale, les moitiés ne se superposent pas."],
losange:["ce losange",2,1,4,"Les axes d'un losange sont ses diagonales ; les droites qui joignent les milieux des côtés n'en sont pas."],
parallelogramme:["ce parallélogramme",0,1,2,"Un parallélogramme quelconque n'a aucun axe : aucun pli ne superpose les deux moitiés (il a seulement un centre)."],
equilateral:["ce triangle équilatéral",3,0,1,"Chaque sommet donne un axe, qui passe par le milieu du côté opposé."],
isocele:["ce triangle isocèle",1,0,3,"Seul le pli qui passe par le sommet principal superpose les deux moitiés."],
trapeze:["ce trapèze isocèle",1,0,2,"Un seul axe, la droite qui joint les milieux des deux bases parallèles."],
cerfvolant:["ce cerf-volant",1,0,2,"Un seul axe, la diagonale qui passe par les sommets du haut et du bas."],
pentagone:["ce pentagone régulier",5,0,10,"Un polygone régulier a autant d'axes que de côtés."],
hexagone:["cet hexagone régulier",6,1,3,"Un polygone régulier a autant d'axes que de côtés, 3 par des sommets opposés et 3 par des milieux de côtés opposés."],
octogone:["cet octogone régulier",8,1,4,"Un polygone régulier a autant d'axes que de côtés, 4 par des sommets opposés et 4 par des milieux de côtés opposés."]};
const LT={A:[1,0],H:[2,1],I:[2,1],M:[1,0],T:[1,0],U:[1,0],V:[1,0],W:[1,0],X:[2,1],Y:[1,0],F:[0,0],G:[0,0],J:[0,0],L:[0,0],N:[0,1],P:[0,0],R:[0,0],Z:[0,1]};
const pl=(n,s)=>M(n)+" "+s+(n>1?"s":"");
const axesFig=()=>{const k=pk(Object.keys(FS)),[nom,ax,,tr,msg]=FS[k];
return Qv("Combien d'axes de symétrie a "+nom+" ? (0 s'il n'en a aucun)",ax,"La figure a "+pl(ax,"axe")+" de symétrie. "+msg,{ctx:"axes-figure",fig:FIG.symFig(k),
guide:[GS("Plie la figure en pensée. Combien de plis superposent exactement les deux moitiés ?",ax,pl(ax,"axe")+".")],traps:[TR(tr,msg),TR(ax===0?2:ax-1,"Compte tous les plis qui superposent les deux moitiés : il y en a "+ax+".")]});};
const axesLettre=()=>{const k=pk(Object.keys(LT).filter((c)=>LT[c][0]>0||R.rand()<0.4)),ax=LT[k][0];
return Qv("Combien d'axes de symétrie a la lettre ci-dessous (majuscule d'imprimerie) ? (0 si elle n'en a aucun)",ax,
ax===2?"Deux axes, un vertical et un horizontal.":ax===1?(k==="A"||k==="M"||k==="T"||k==="U"||k==="V"||k==="W"||k==="Y"?"Un seul axe, vertical, au milieu de la lettre.":"Un seul axe."):"Aucun pli ne superpose les deux moitiés de la lettre"+(LT[k][1]?" (elle a seulement un centre de symétrie : un demi-tour la laisse inchangée).":"."),
{ctx:"axes-lettre",fig:FIG.symFig(k),guide:[GS("Un pli vertical (gauche-droite) superpose-t-il les deux moitiés ? Combien d'axes verticaux (0 ou 1) ?","AHIMTUVWXY".includes(k)?1:0,"AHIMTUVWXY".includes(k)?"Oui, 1.":"Non, 0."),GS("Et en comptant aussi un éventuel axe horizontal ?",ax,pl(ax,"axe")+".")],
traps:[TR(ax===0?1:ax===1?2:1,ax===0?(LT[k][1]?"Un demi-tour la laisse inchangée (centre de symétrie), mais aucun pli ne la superpose : 0 axe.":"Aucun pli ne superpose les deux moitiés : 0 axe."):ax===1?"Un pli horizontal ne superpose pas le haut et le bas de cette lettre.":"Il y a aussi un axe horizontal.")]});};
const centreFig=()=>{const k=pk(Object.keys(FS)),[nom,,c]=FS[k];
return Object.assign(Qv("Est-ce que "+nom+" a un centre de symétrie ? Tape 1 pour oui, 2 pour non.",c?1:2,
c?"Oui (réponse 1) : un demi-tour autour du point d'intersection des diagonales (ou du centre) laisse la figure inchangée.":"Non (réponse 2) : après un demi-tour, la figure est « à l'envers »"+(k==="equilateral"||k==="pentagone"?" (un polygone régulier avec un nombre impair de côtés n'a pas de centre de symétrie).":"."),
{ctx:"centre-figure",fig:FIG.symFig(k),guide:[GS("Fais tourner la figure d'un demi-tour autour de son milieu. Retombe-t-elle exactement sur elle-même ? (1 oui, 2 non)",c?1:2,c?"Oui.":"Non.")],
traps:[TR(c?2:1,c?"Un demi-tour autour de son centre laisse "+nom.replace(/^c(e|et) /,"le ")+" inchangé : il a un centre de symétrie.":"Avoir un axe ne suffit pas : un demi-tour ne la laisse pas inchangée.")]}),{choix:2});};
const centreLettres=(n)=>()=>{const ks=shf(Object.keys(LT)).slice(0,n),c=ks.filter((k)=>LT[k][1]);if(!c.length||c.length===n)return null;
return Qv("Combien de ces lettres (majuscules d'imprimerie) ont un centre de symétrie ? "+ks.join(", "),c.length,
"Un demi-tour laisse inchangées "+c.join(", ")+", soit "+M(c.length)+" lettre"+(c.length>1?"s":"")+". Les autres changent (elles peuvent avoir un axe sans avoir de centre).",
{ctx:n>5?"centre-lettres-6":"centre-lettres",guide:ks.map((k)=>GS("La lettre "+k+" reste-t-elle la même après un demi-tour ? (1 oui, 0 non)",LT[k][1],LT[k][1]?"Oui.":"Non.")).slice(0,3).concat([GS("Nombre de lettres avec un centre ?",c.length,M(c.length)+" ("+c.join(", ")+").")]),
traps:[TR(ks.filter((k)=>LT[k][0]>0).length,"Tu as compté les lettres qui ont un AXE. Le centre, c'est le demi-tour."),TR(ks.filter((k)=>LT[k][0]>0||LT[k][1]).length,"Seulement le centre (demi-tour), pas les axes.")]});};
const axesCentreQC=()=>{const cas=pk([
["exactement 2 axes de symétrie et un centre de symétrie",pk([["un rectangle (non carré)",""],["un losange (non carré)",""]]),[["un carré","Le carré a 4 axes."],["un trapèze isocèle","1 seul axe et pas de centre."],["un parallélogramme quelconque","Un centre mais aucun axe."],["un triangle équilatéral","3 axes et pas de centre."]]],
["un centre de symétrie mais aucun axe",["un parallélogramme quelconque",""],[["un rectangle (non carré)","Il a aussi 2 axes."],["un trapèze isocèle","Un axe, pas de centre."],["un triangle isocèle","Un axe, pas de centre."],["un losange (non carré)","Il a aussi 2 axes."]]],
["exactement 1 axe de symétrie et pas de centre",pk([["un trapèze isocèle",""],["un triangle isocèle (non équilatéral)",""],["un cerf-volant",""]]),[["un rectangle (non carré)","2 axes et un centre."],["un triangle équilatéral","3 axes."],["un parallélogramme quelconque","Aucun axe."],["un losange (non carré)","2 axes et un centre."]]],
["exactement 3 axes de symétrie",["un triangle équilatéral",""],[["un carré","4 axes."],["un hexagone régulier","6 axes."],["un rectangle (non carré)","2 axes."],["un trapèze isocèle","1 axe."]]]]);
const others=shf(cas[2]).slice(0,3);
return QC("Quelle figure a "+cas[0]+" ?",[cas[1]].concat(others),cas[1][0][0].toUpperCase()+cas[1][0].slice(1)+" a "+cas[0]+".","axes-centre-qc");};
const axesRegulier=()=>{const k=pk(["pentagone","hexagone","octogone","heptagone"]),n={pentagone:5,hexagone:6,octogone:8,heptagone:7}[k];
return Qv("Ce polygone est régulier (côtés et angles égaux). Combien a-t-il d'axes de symétrie ?",n,"Un polygone régulier a autant d'axes que de côtés : "+pl(n,"côté")+", donc "+pl(n,"axe")+"."+(n%2?" (Nombre impair : chaque axe passe par un sommet et par le milieu du côté opposé.)":" ("+n/ 2+" par deux sommets opposés, "+n/ 2+" par les milieux de deux côtés opposés.)"),
{ctx:"axes-regulier",fig:FIG.symFig(k),guide:[GS("Combien de côtés a ce polygone ?",n,M(n)+"."),GS("Nombre d'axes ?",n,"Autant que de côtés, "+pl(n,"axe")+".")],
traps:[TR(n%2?1:n/ 2,"Il n'y a pas que les axes par les sommets : compte aussi ceux qui passent par les milieux des côtés."),TR(2*n,"Chaque axe passe par deux points de la figure : ne le compte pas deux fois.")]});};
add("isom",1,[old("isom",2,["centre"]),old("isom",1,["nom3"]),old("isom",1,["translation-image"]),old("isom",1,["conserve-angle","conserve-perimetre"],null,noRot),old("isom",2,["laquelle"]),()=>pk2([axesFig,axesLettre])()]);
add("isom",2,[old("isom",2,["axe"]),old("isom",2,["centre"]),old("isom",2,["laquelle"]),old("isom",1,["translation-image"]),old("isom",1,["conserve-perimetre","conserve-angle"],null,noRot),()=>pk2([centreFig,centreLettres(5),axesRegulier])()]);
add("isom",3,[old("isom",2,["axe"]),old("isom",2,["centre"]),old("isom",1,["translation-image"]),old("isom",1,["nom3"]),old("isom",2,["laquelle"]),()=>pk2([axesCentreQC,centreLettres(6)])()]);
T9.isom=[["Reconnaître une isométrie",["nom3","laquelle"]],["Retrouver l'axe ou le centre",["axe","centre"]],["Image d'un point, propriétés conservées",["translation-image","conserve-angle","conserve-perimetre"]],["Axes et centre de symétrie d'une figure",["axes-figure","axes-lettre","centre-figure","centre-lettres","axes-regulier","axes-centre-qc","centre-lettres-6"]]];
C9.isom=["Reconnaître, image par une translation, ce qui est conservé, axes d'une figure","Axe, centre, quelle figure ? Centre de symétrie d'une figure","Axe, centre, translations, axes et centre d'une figure (épreuve)"];


const barres=(dur)=>()=>{const[titre,unite,cats]=pk([["Nombre de livres lus en un mois","livres",["Ana","Ben","Cléo","Dan","Eva"]],["Élèves inscrits par activité","élèves",["foot","danse","chorale","échecs","théâtre"]],["Visiteurs du musée par jour","visiteurs",["lun","mar","mer","jeu","ven"]]]),st=unite==="visiteurs"?50:unite==="élèves"?2:1;
const v=cats.map(()=>st*R.int(2,12));if(new Set(v).size<4)return null;const mx=Math.max(...v),W=320,H=170,bw=40,Y=(y)=>140-(y/(st*12))*120;
let s='<line x1="34" y1="140" x2="314" y2="140" class="f-line"/><line x1="34" y1="140" x2="34" y2="12" class="f-line"/>';
for(let g=0;g<=12;g+=2)s+='<line x1="30" y1="'+Y(g*st)+'" x2="314" y2="'+Y(g*st)+'" class="f-line" stroke-opacity=".25"/><text x="28" y="'+(Y(g*st)+4)+'" class="f-txt" text-anchor="end" font-size="11">'+g*st+"</text>";
v.forEach((y,i)=>{s+='<rect x="'+(44+i*54)+'" y="'+Y(y)+'" width="'+bw+'" height="'+(140-Y(y))+'" class="f-accent" fill-opacity=".55"/><text x="'+(44+i*54+bw/ 2)+'" y="156" class="f-txt" text-anchor="middle" font-size="11">'+cats[i]+"</text>";});
const fig='<svg class="fig" viewBox="0 0 '+W+" "+H+'" role="img" aria-label="diagramme en colonnes" xmlns="http://www.w3.org/2000/svg">'+s+"</svg>";
const k=dur?pk([1,2,3]):pk([1,2]);let q,val,sol,g;
if(k===1){const[i,j]=shf([0,1,2,3,4]).slice(0,2);if(v[i]===v[j])return null;const a=Math.max(v[i],v[j])===v[i]?i:j,b=a===i?j:i;q="Combien de "+unite+" de plus pour « "+cats[a]+" » que pour « "+cats[b]+" » ?";val=v[a]-v[b];sol=M(v[a]+" - "+v[b]+" = "+val)+".";g=[GS("Valeur pour « "+cats[a]+" » ?",v[a],M(v[a])+"."),GS("Différence ?",val,M(val)+".")];}
else if(k===2){val=v.reduce((p,c)=>p+c,0);q="Combien de "+unite+" en tout ?";sol=M(v.join(" + ")+" = "+val)+".";g=[GS("Total ?",val,M(val)+".")];}
else{const tot=v.reduce((p,c)=>p+c,0);val=r6(tot/ 5);if(!Number.isInteger(val*10))return null;q="Quelle est la moyenne des cinq valeurs ?";sol="Total "+M(tot)+", moyenne "+M(tot+" : 5 = "+D(val))+".";g=[GS("Total ?",tot,M(tot)+"."),GS("Moyenne ?",val,M(D(val))+".")];}
return Qv(titre+" (lis le diagramme). "+q,val,sol,{ctx:"barres",fig,guide:g,traps:[TR(mx,"C'est la plus grande valeur.")]});};
const moyAtteindre=()=>{const n=pk([3,4]),ns=Array.from({length:n},()=>pk([3.5,4,4.5,5,5.5])),m=pk([4.5,4.75,5]),x=r6(m*(n+1)-ns.reduce((a,b)=>a+b,0));if(x<3||x>6||Math.round(x*2)!==x*2)return null;
return Qv("Léa a obtenu les notes "+ns.map((t)=>M(D(t))).join(" ; ")+". Quelle note doit-elle obtenir au prochain test pour avoir exactement "+M(D(m))+" de moyenne ?",x,"Il faut un total de "+M(D(m)+" \\cdot "+(n+1)+" = "+D(r6(m*(n+1))))+" ; elle a déjà "+M(D(r6(ns.reduce((a,b)=>a+b,0))))+" : il manque "+M(D(x))+".",
{ctx:"moy-atteindre",guide:[GS("Total nécessaire pour "+(n+1)+" notes ?",r6(m*(n+1)),M(D(r6(m*(n+1))))),GS("Total actuel ?",r6(ns.reduce((a,b)=>a+b,0)),M(D(r6(ns.reduce((a,b)=>a+b,0))))+"."),GS("Note nécessaire ?",x,M(D(x))+".")],traps:[TR(m,"La moyenne visée n'est pas la note à obtenir."),TR(r6(m*n-ns.reduce((a,b)=>a+b,0)),"Avec la nouvelle note, il y a "+(n+1)+" notes.")]});};
add("diagr",1,[B("diagr",1,/Calcule la moyenne/,"moyenne"),old("diagr",1,["v27-moy-somme"]),old("diagr",1,["v27-moy-lecture","v27-moy-vélo","v27-moy-saut"]),barres(false),B("diagr",2,/un secteur mesure/,"secteur-effectif")]);
add("diagr",2,[B("diagr",2,/un secteur mesure/,"secteur-effectif"),barres(true),old("diagr",1,["v27-moy-somme"]),B("diagr",3,/Notes d'un test/,"notes")]);
add("diagr",3,[B("diagr",3,/Notes d'un test/,"notes"),barres(true),B("diagr",2,/un secteur mesure/,"secteur-effectif"),moyAtteindre]);
T9.diagr=[["Moyenne d'une série",["moyenne","v27-moy-somme","v27-moy-lecture","v27-moy-vélo","v27-moy-saut","notes","moy-atteindre"]],["Lire un diagramme en colonnes",["barres"]],["Lire un diagramme circulaire",["secteur-effectif"]]];
C9.diagr=["Moyennes, lire un diagramme en colonnes","Secteurs, totaux et écarts lus, somme d'une série","Moyenne pondérée, note à obtenir (épreuve)"];



for(const id of Object.keys(L9))for(const lv of[1,2,3])if(L9[id][lv]){const f=()=>L9[id][lv]();f.co=[9];f.only=true;f.d9=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof9=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===9);};
const getter=(O,id,v9)=>{if(!O)return;const d=Object.getOwnPropertyDescriptor(O,id),get0=d&&d.get,v0=d&&!d.get?d.value:undefined;
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof9()?v9:get0?get0():v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T9)){if(typeof TECH!=="undefined")getter(TECH,id,T9[id]);if(typeof COMPS!=="undefined"&&C9[id])getter(COMPS,id,C9[id]);}


if(typeof REF_CO!=="undefined"){Object.assign(REF_CO.q,{"9NO1.01":["decread","numer"],"9NO1.02":["decread"],"9NO1.03":["decread"],"9NO1.04":["deccomp"],"9NO1.05":["deccomp"],"9NO1.06":["decarr"],"9NO1.07":["decarr"],"9NO2.01":["tradexpr"],"9NO2.02":["ordgr"],"9NO2.03":["decadd"],"9NO2.04":["dec10"],"9NO2.05":["decmul"],"9NO2.06":["decdiv"],"9NO2.07":["decprob"],"9NO2.08":["prio"],"9NO3.01":["pow9"],"9NO3.02":["prio"],"9NO3.03":["tradexpr"],"9GM1.01":["ulong"],"9GM1.02":["ulong"],"9GM1.03":["uaire"],"9GM1.04":["uvol"],"9GM1.05":["utemps"],"9GM1.06":["ulong","uvol","utemps"],"9ES1.04":["angtype"],"9ES1.05":["angtype"],"9ES2.02":["quadri"],"9ES3.01":["angtri"],"9ES3.06":["angtri"],"9NO4.01":["multdiv"],"9NO4.02":["divcrit"],"9NO4.03":["premiers"],"9NO4.04":["arith"],"9NO4.05":["arith"],"9GM2.01":["perim"],"9GM2.02":["aire1"],"9GM2.03":["aire2"],"9GM2.04":["aire3"],"9NO5.01":["relrep"],"9NO5.02":["relrep"],"9NO5.03":["reladd"],"9NO5.04":["reladd"],"9ES4.01":["solides"],"9GM3.01":["volpave"],"9NO6.01":["fracrep"],"9NO6.02":["fracrep"],"9NO6.03":["fracsimp"],"9NO6.04":["fracconv"],"9NO6.05":["fracper"],"9NO6.06":["fracper"],"9NO6.07":["fractout"],"9NO6.08":["fracadd"],"9NO6.09":["fractout","fracadd"],"9FA1.01":["proptab","prop"],"9FA1.02":["prop","proptab"],"9FA1.03":["change"],"9FA1.04":["agrand"],"9FA2.01":["litelab"],"9FA2.02":["valnum"],"9FA2.03":["litelab"],"9ES5.01":["symetries","isom"],"9DO1.01":["diagr","fctlec"]});
Object.assign(REF_CO.f,{"9GM1.04":{"uvol":["cap","vol-cap","vol","somme-cap","intrus"]},"9GM1.05":{"utemps":["cuisine","jeu","conv","train","batterie","match","car","rando","video","course","gps","appli","film","musique","natation","train-h","marathon-s","conv-s","erreur","car-h","avion-h","trajet","concert","film-s","concert-s","hms","geneve-dec","rando-dec","serie-dec"]},"9NO1.01":{"decread":["rang","virgule"]},"9NO1.02":{"decread":["frac-dec","dec-frac","nb-parts"]},"9NO1.03":{"decread":["decomp-mots","decomp-frac","decomp-dizaines","decomp-produits","ajout","milliemes"]},"9NO1.04":{"deccomp":["droite","milieu","graduation-pas"]},"9NO1.05":{"deccomp":["deux","plusgrand","somme-compare","ranger","ecritures"]},"9NO1.06":{"decarr":["encadrer","encadrer-dizaine","defaut-exces","plusgrand-arr"]},"9NO1.07":{"decarr":["arr-dixieme","arr-unite","arr-centieme","retenue","arr-piege","dizaine-centaine"]},"9NO2.01":{"tradexpr":["vocabulaire","double-somme","triple-diff","quotient-somme"]},"9NO2.08":{"prio":["calculatrice","barre","gauche-droite"]},"9NO3.02":{"prio":["div","pm","2prod","gauche-droite","longue","paren","crochet","barre","crochet3","carre-pos","quotient-carre","puiss-dec","puiss-epreuve","achat","piscine","taxi","erreur"]},"9NO3.03":{"tradexpr":["somme-produit","triple-diff","double-somme","quotient-somme","prod-somme-diff","diff-prod-quot","moitie-produit","litteral","carre-diff","diff-carre","moitie-carre","carre-somme2","carre-somme","somme-carres","choisir-expr"]},"9GM1.01":{"ulong":["conv-long","calc-m","intrus","piste"]},"9GM1.02":{"ulong":["conv-masse","colis","camion"]},"9GM1.06":{"ulong":["piste","colis","camion"],"uvol":["bouteilles","somme-cap"],"utemps":["trajet-s","match","train","cuisine","train-h","car-h","avion-h"]},"9ES1.04":{"angtype":["bissectrice","mediatrice-perimetre","bissectrice-inverse"]},"9ES1.05":{"angtype":["aigus","obtus","droits-plats","plat","droit","tour-4","tour-3","pizza"]},"9ES3.01":{"angtri":["isocele","sommet","iso-ecart","type-tri","rect-aigu"]},"9ES3.06":{"angtri":["triangle","exterieur","proportion","ecarts","rect-aigu","quadrilatere","parallelogramme","trapeze","trois-egaux"]},"9NO4.04":{"arith":["pgdc","simp-pgdc","grand-div","ppcm","ppcm-denom","ppcm-multiple"]},"9NO4.05":{"arith":["sachets","bus","pavage","bouquets"]},"9NO5.01":{"relrep":["v27-rel-gauche","distance","v27-rel-alti","monte","repere-dist","milieu","v27-rel-plongeurs","v27-rel-tiers","milieu-b"]},"9NO5.02":{"relrep":["v27-releves","v27-voisin","plus-grand","plus-petit","v27-entre","val-abs"]},"9NO5.03":{"reladd":["signes-contraires","meme-signe","droite","somme-dec","moins-positif","moins-negatif","erreur","simplifiee","regrouper","opposes"]},"9NO5.04":{"reladd":["compte","ascenseur","ecart-altitude","ecart-temperature","temperature","plongeur","solde"]},"9NO6.01":{"fracrep":["repr-figure","repr-quadrillage","repr-droite","repr-droite-2","repr-placer","repr-placer-equiv","repr-unite","repr-quel-point"]},"9NO6.02":{"fracrep":["compare-meme","compare","ranger","proche-un","encadrer","compter","approx"]},"9NO6.05":{"fracper":["rang-frac","periode-long","groupe-deux","rang-groupe"]},"9NO6.06":{"fracper":["per-entier","somme-neuviemes","per-qcm"]},"9NO6.07":{"fractout":["de-nombre","trajet","minutes","gateau","reservoir-reste","garcons","erreur"]},"9NO6.08":{"fracadd":["meme","multiple","entier","entier-moins","ppcm","trois","trois-pos","erreur"]},"9NO6.09":{"fractout":["nombre","argent","capacite"],"fracadd":["fete","reservoir","trajet","jardin","budget","pied","manquant"]},"9FA1.01":{"proptab":["reco-tab","coef-prix","mult-par","coef"],"prop":["reco"]},"9FA1.02":{"prop":["pommes","cahiers","tissu","conso","robinet","recette","machine","imprimante"],"proptab":["tab-1","tab-2","par-personne","complete","complete-somme"]},"9FA2.01":{"litelab":["phrase","carre","phrase-somme"]},"9FA2.03":{"litelab":["aire","pave","decoupe","entiers","prix"]},"9DO1.01":{"diagr":["barres","secteur-effectif","moyenne","v27-moy-somme","v27-moy-lecture","v27-moy-vélo","v27-moy-saut","notes","moy-atteindre"],"fctlec":["lire-max","duree-hausse","lire-image","difference"]}});}

})();


(()=>{
if(typeof PROBX==="undefined")return;
const ri=R.int,pk=R.pick;
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const N=(v)=>{const[i,f]=String(r6(v)).split(".");return(Math.abs(+i)>=1000?i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}"):i)+(f?"{,}"+f:"");};
const PB=(q,parts,hints,sol)=>({q,hints,sol,
parts:parts.map(([label,value,rd])=>({label,spec:Object.assign({kind:"value",value:Math.abs(value-r6(value))<1e-9?r6(value):value},rd?{round:rd}:{})}))});
const gcd=(a,b)=>(b?gcd(b,a%b):a),lcm=(a,b)=>(a*b)/ gcd(a,b);
const CX=(cx,q)=>Object.assign(q,{ctx:cx});








const PX9=(id,f)=>{const g=()=>Object.assign(f(),{co:[9]});g.co=[9];(PROBX[id]=PROBX[id]||[]).push(g);};
const sh=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};


PX9("valnum",()=>{
const cx=pk(["pointure","fahrenheit-c","pizzas"]);
if(cx==="pointure"){const L1=pk([22,23,24,25,27]),L2=pk([24.5,25.5,26.5,28.5]),k=pk([2,4,6]),P=(L)=>r6(1.5*(L+1.5));
return CX(cx,PB("En Europe, la pointure "+M("P")+" d'une chaussure se calcule à partir de la longueur du pied "+M("L")+" (en cm) : "+M("P = 1{,}5 \\cdot (L + 1{,}5)")+".",
[["a) P pour L = "+L1+" cm",P(L1)],["b) P pour L = "+String(L2).replace(".",",")+" cm",P(L2)],["c) Le pied grandit de "+k+" cm. De combien la pointure augmente-t-elle ?",r6(1.5*k)]],
["Remplace L par sa valeur ; calcule d'abord la parenthèse.","c) Essaie avec deux longueurs qui diffèrent de "+k+" cm et compare les pointures."],
"a) "+M("1{,}5 \\cdot ("+L1+" + 1{,}5) = 1{,}5 \\cdot "+N(L1+1.5)+" = "+N(P(L1)))+". b) "+M("1{,}5 \\cdot "+N(L2+1.5)+" = "+N(P(L2)))+". c) Chaque cm de plus ajoute "+M("1{,}5")+" : "+M(k+" \\cdot 1{,}5 = "+N(1.5*k))+"."));}
if(cx==="fahrenheit-c"){const C1=pk([15,20,25,30,35]),C2=pk([12.5,22.5,37.5]),k=pk([5,10,15,20]),F=(C)=>r6(1.8*C+32);
return CX(cx,PB("Aux États-Unis, la température se mesure en degrés Fahrenheit : "+M("F = 1{,}8 \\cdot C + 32")+", où "+M("C")+" est la température en degrés Celsius.",
[["a) F pour C = "+C1+" °C",F(C1)],["b) F pour C = "+String(C2).replace(".",",")+" °C",F(C2)],["c) La température monte de "+k+" °C. De combien de °F monte-t-elle ?",r6(1.8*k)]],
["Multiplie d'abord, puis ajoute 32 (priorité des opérations).","c) Le « + 32 » ne change pas : seule la partie 1,8 · C augmente."],
"a) "+M("1{,}8 \\cdot "+C1+" + 32 = "+N(1.8*C1)+" + 32 = "+N(F(C1)))+". b) "+M("1{,}8 \\cdot "+N(C2)+" + 32 = "+N(F(C2)))+". c) "+M("1{,}8 \\cdot "+k+" = "+N(1.8*k))+" °F."));
}
const pz=pk([13,14,15,16]),bo=pk([3.5,4,4.5]),lv=pk([5,6,8]),P=(a,b)=>r6(pz*a+bo*b+lv),[a1,b1]=pk([[2,3],[3,2],[2,4]]),[a2,b2]=pk([[5,6],[6,4],[4,7]]);
return CX(cx,PB("Une pizzeria livre à domicile. Le prix d'une commande (en CHF) est "+M("P = "+pz+" \\cdot p + "+N(bo)+" \\cdot b + "+lv)+", où "+M("p")+" est le nombre de pizzas et "+M("b")+" le nombre de boissons.",
[["a) Prix pour p = "+a1+" et b = "+b1+" (CHF)",P(a1,b1)],["b) Prix pour p = "+a2+" et b = "+b2+" (CHF)",P(a2,b2)],["c) Combien la commande b) coûte-t-elle de plus que la commande a) (CHF) ?",r6(P(a2,b2)-P(a1,b1))]],
["Remplace p et b, multiplie, puis additionne (sans oublier la livraison).","c) Soustrais les deux prix."],
"a) "+M(pz+" \\cdot "+a1+" + "+N(bo)+" \\cdot "+b1+" + "+lv+" = "+N(P(a1,b1)))+". b) "+M(pz+" \\cdot "+a2+" + "+N(bo)+" \\cdot "+b2+" + "+lv+" = "+N(P(a2,b2)))+". c) "+M(N(P(a2,b2))+" - "+N(P(a1,b1))+" = "+N(r6(P(a2,b2)-P(a1,b1))))+" CHF (la livraison se compense)."));
});


PX9("litelab",()=>{
const cx=pk(["allumettes","tables","cinema"]);
if(cx==="allumettes"){const[nom,k,base]=pk([["carrés",3,"4 allumettes pour le premier carré, puis 3 pour chaque carré ajouté"],["triangles",2,"3 allumettes pour le premier triangle, puis 2 pour chaque triangle ajouté"],["hexagones",5,"6 allumettes pour le premier hexagone, puis 5 pour chaque hexagone ajouté"]]);
const n1=ri(4,9),n2=ri(15,30),f=(n)=>k*n+1;let Mx;do{Mx=ri(60,130);}while((Mx-1)%k===0||Mx===f(n2));const c=Math.floor((Mx-1)/ k),de=nom==="hexagones"?"d'":"de ";
return CX(cx,PB("On aligne des "+nom+" faits d'allumettes, côte à côte (deux voisins partagent une allumette) : "+base+". Pour "+M("n")+" "+nom+", il faut "+M(k+"n + 1")+" allumettes.",
[["a) Nombre d'allumettes pour "+n1+" "+nom,f(n1)],["b) Nombre d'allumettes pour "+n2+" "+nom,f(n2)],["c) Avec "+Mx+" allumettes, combien "+de+nom+" complets peut-on aligner au maximum ?",c]],
["Remplace n par le nombre de "+nom+" dans "+M(k+"n + 1")+".","c) Enlève l'allumette du début, puis cherche combien de fois "+k+" allumettes il reste (division, partie entière)."],
"a) "+M(k+" \\cdot "+n1+" + 1 = "+f(n1))+". b) "+M(k+" \\cdot "+n2+" + 1 = "+f(n2))+". c) "+M(Mx+" - 1 = "+(Mx-1))+" ; "+M((Mx-1)+" \\div "+k)+" donne "+c+" (reste "+((Mx-1)%k)+") : "+c+" "+nom+" ("+f(c)+" allumettes)."));}
if(cx==="tables"){const n1=pk([5,6,7,8,9]),G=ri(23,49),t=Math.ceil((G-2)/ 2),add=pk([3,4,5]);
return CX(cx,PB("Pour un repas, on met des tables carrées bout à bout en une longue rangée. Une table seule offre 4 places ; avec "+M("n")+" tables en rangée, il y a "+M("2n + 2")+" places.",
[["a) Nombre de places avec "+n1+" tables",2*n1+2],["b) On ajoute "+add+" tables à la rangée. Combien de places de plus ?",2*add],["c) Combien de tables faut-il au minimum, en une rangée, pour "+G+" invités ?",t]],
["Chaque table a 2 places sur les grands côtés, plus 1 place à chaque bout de la rangée.","c) Retire les 2 places des bouts, puis 2 places par table : arrondis vers le haut."],
"a) "+M("2 \\cdot "+n1+" + 2 = "+(2*n1+2))+". b) Chaque table ajoute 2 places : "+M("2 \\cdot "+add+" = "+2*add)+". c) "+M("("+G+" - 2) \\div 2 = "+N((G-2)/ 2))+" : "+t+" tables ("+(2*t+2)+" places)."));
}
const pa=pk([14,15,16,18]),pe=pk([8,9,10,11]),P=(a,e)=>pa*a+pe*e,[a1,e1]=pk([[2,3],[2,2],[1,3]]),[a2,e2]=pk([[3,5],[4,6],[5,8]]);
return CX(cx,PB("Au cinéma, une place adulte coûte "+pa+" CHF et une place enfant "+pe+" CHF. Pour "+M("a")+" adultes et "+M("e")+" enfants, le prix total est "+M(pa+"a + "+pe+"e")+".",
[["a) Prix pour a = "+a1+" et e = "+e1+" (CHF)",P(a1,e1)],["b) Prix pour a = "+a2+" et e = "+e2+" (CHF)",P(a2,e2)],["c) Combien le groupe b) paie-t-il de plus que le groupe a) (CHF) ?",P(a2,e2)-P(a1,e1)]],
["Remplace a et e par leurs valeurs : "+M(pa+"a")+" veut dire "+M(pa+" \\cdot a")+".","c) Soustrais les deux prix."],
"a) "+M(pa+" \\cdot "+a1+" + "+pe+" \\cdot "+e1+" = "+P(a1,e1))+". b) "+M(pa+" \\cdot "+a2+" + "+pe+" \\cdot "+e2+" = "+P(a2,e2))+". c) "+M(P(a2,e2)+" - "+P(a1,e1)+" = "+(P(a2,e2)-P(a1,e1)))+" CHF."));
});


PX9("tradexpr",()=>{
const m=pk([2,4,6]),a=pk([4,6,8,10]),x1=ri(3,9),x2=pk([2.5,4.5,7.5,1.5]),f=(x)=>r6((m*x+a)/ 2-x);
return CX("programme-pos",PB("Programme de calcul : « Choisis un nombre. Multiplie-le par "+m+". Ajoute "+a+". Divise le résultat par 2. Soustrais le nombre choisi. »",
[["a) Résultat quand on choisit "+x1,f(x1)],["b) Résultat quand on choisit "+String(x2).replace(".",","),f(x2)],["c) Résultat quand on choisit 100",f(100)]],
["Fais les étapes dans l'ordre, sans en sauter.","Compare le résultat au nombre choisi : que remarques-tu ?"],
"a) "+M(x1+" \\cdot "+m+" = "+m*x1)+", "+M("+ "+a+" = "+(m*x1+a))+", "+M("\\div 2 = "+N((m*x1+a)/ 2))+", "+M("- "+x1+" = "+N(f(x1)))+". b) "+M(N(f(x2)))+". c) "+M(N(f(100)))+"."+(m===2?" Le résultat vaut toujours "+a/ 2+", quel que soit le nombre choisi.":" Le résultat dépasse toujours le nombre choisi de la même façon.")));
});


PX9("fracper",()=>{
const cx=pk(["neuviemes","entier","irreductible"]),dg=(c)=>M("0{,}"+String(c).repeat(3)+"\\ldots");
if(cx==="neuviemes"){const[a,b]=pk([[4,2],[5,2],[5,3],[6,2]]);
return CX(cx,PB("On sait que "+M("\\frac{1}{9} = 0{,}111\\ldots")+" (le chiffre 1 se répète sans fin) ; de même, "+M("\\frac{2}{9} = 0{,}222\\ldots")+".",
[["a) Écris "+dg(b)+" sous forme de fraction (tape la fraction)",b/ 9],["b) Calcule "+dg(a)+" + "+dg(b)+" sous forme de fraction (tape la fraction)",(a+b)/ 9],["c) Calcule "+dg(a)+" − "+dg(b)+" sous forme de fraction (tape la fraction)",(a-b)/ 9]],
["Le numérateur est le chiffre qui se répète, le dénominateur est 9.","b) et c) : chiffre par chiffre, il n'y a pas de retenue ; ou bien additionne (soustrais) les fractions."],
"a) "+M("\\frac{"+b+"}{9}")+". b) "+M("0{,}"+String(a+b).repeat(3)+"\\ldots = \\frac{"+(a+b)+"}{9}")+". c) "+M("0{,}"+String(a-b).repeat(3)+"\\ldots = \\frac{"+(a-b)+"}{9}")+((a-b)%3===0?M(" = \\frac{"+(a-b)/ 3+"}{3}"):"")+"."));
}
if(cx==="entier"){const k=ri(1,4),c=pk([2,4,5,7,8]),d=pk([1,2,4].filter((x)=>x<c));
return CX(cx,PB("Écrire un nombre périodique (un seul chiffre qui se répète) sous forme de fraction.",
[["a) Écris "+dg(c)+" sous forme de fraction (tape la fraction)",c/ 9],["b) Écris "+M(k+"{,}"+String(c).repeat(3)+"\\ldots")+" sous forme de fraction (tape la fraction)",(9*k+c)/ 9],["c) Calcule "+M(k+"{,}"+String(c).repeat(3)+"\\ldots")+" − "+dg(d)+" sous forme de fraction (tape la fraction)",(9*k+c-d)/ 9]],
[M("0{,}"+String(c).repeat(3)+"\\ldots = \\frac{"+c+"}{9}")+".","b) "+M(k+" = \\frac{"+9*k+"}{9}")+" : ajoute les deux fractions."],
"a) "+M("\\frac{"+c+"}{9}")+". b) "+M(k+" + \\frac{"+c+"}{9} = \\frac{"+9*k+"}{9} + \\frac{"+c+"}{9} = \\frac{"+(9*k+c)+"}{9}")+". c) "+M("\\frac{"+(9*k+c)+"}{9} - \\frac{"+d+"}{9} = \\frac{"+(9*k+c-d)+"}{9}")+"."));
}
const c=pk([3,6]),k=pk([1,2]),e=pk([3,6].filter((x)=>x!==c)),g=(n)=>{const q=n%3===0?[n/ 3,3]:[n,9];return"\\frac{"+q[0]+"}{"+q[1]+"}";};
return CX(cx,PB("Simplifier : on écrit des nombres périodiques sous forme de fraction <b>irréductible</b>.",
[["a) Écris "+dg(c)+" sous forme de fraction irréductible (tape la fraction)",c/ 9],["b) Écris "+M(k+"{,}"+String(e).repeat(3)+"\\ldots")+" sous forme de fraction irréductible (tape la fraction)",(9*k+e)/ 9],["c) Calcule "+dg(c)+" + "+M(k+"{,}"+String(e).repeat(3)+"\\ldots")+" (fraction ou nombre entier)",(9*k+e+c)/ 9]],
[M("0{,}"+String(c).repeat(3)+"\\ldots = \\frac{"+c+"}{9}")+" : simplifie par 3.","c) Additionne les deux fractions de b) et a)."],
"a) "+M("\\frac{"+c+"}{9} = "+g(c))+". b) "+M(k+" + \\frac{"+e+"}{9} = \\frac{"+(9*k+e)+"}{9} = "+g(9*k+e))+". c) "+M("\\frac{"+c+"}{9} + \\frac{"+(9*k+e)+"}{9} = \\frac{"+(9*k+e+c)+"}{9} = "+(k+1))+" : un nombre entier !"));
});


PX9("fracconv",()=>{

if(R.rand()<0.5){let f,dv,Nn;do{f=pk([[3,8],[2,5],[3,10],[1,4]]);dv=pk([0.2,0.25,0.3,0.35]);Nn=pk([20,24,40,60,80]);}while(f[0]/ f[1]+dv>0.85||(Nn*f[0])%f[1]||!Number.isInteger(r6(Nn*dv)));
const pa=r6((100*f[0])/ f[1]),pv=r6(100-pa-100*dv);
return CX("trajets",PB("Dans une école de "+M(N(Nn*10))+" élèves, "+M("\frac{"+f[0]+"}{"+f[1]+"}")+" des élèves viennent à pied, "+M(N(dv))+" des élèves viennent en bus et les autres à vélo.",
[["a) Pourcentage des élèves qui viennent à pied (%)",pa],["b) Nombre d'élèves qui viennent en bus",r6(Nn*10*dv)],["c) Pourcentage des élèves qui viennent à vélo (%)",pv]],
["Une fraction en % : divise le numérateur par le dénominateur, puis multiplie par 100.","c) Le total fait 100 % : enlève les deux autres pourcentages."],
"a) "+M("\frac{"+f[0]+"}{"+f[1]+"} = "+N(f[0]/ f[1])+" = "+N(pa)+"\,\%")+". b) "+M(N(dv)+" \cdot "+N(Nn*10)+" = "+N(r6(Nn*10*dv)))+" élèves. c) "+M("100 - "+N(pa)+" - "+N(r6(100*dv))+" = "+N(pv))+" %."));}
const[n1,d1]=pk([[18,24],[21,28],[27,36],[14,20],[33,44]]),dv=pk([0.7,0.65,0.8,0.85]),p=pk([65,72,85,90]),T=pk([40,50,60]);
const pct=r6((100*n1)/ d1);
return CX("test-trois",PB("Trois élèves comparent leurs résultats à un test : la première a réussi "+M("\\frac{"+n1+"}{"+d1+"}")+" du test, le deuxième "+M(N(dv))+" du test et la troisième "+M(p+"\\,\\%")+".",
[["a) Résultat de la première, en %",pct],["b) Résultat du deuxième, en %",r6(dv*100)],["c) Le test est noté sur "+T+" points. Combien de points la troisième a-t-elle obtenus ?",r6((p*T)/ 100)]],
["Une fraction en % : simplifie-la ou divise le numérateur par le dénominateur, puis multiplie par 100.","c) "+p+" % de "+T+" : "+M(T+" \\cdot "+N(p/ 100))+"."],
"a) "+M("\\frac{"+n1+"}{"+d1+"} = "+N(n1/ d1)+" = "+N(pct)+"\\,\\%")+". b) "+M(N(dv)+" = "+N(r6(dv*100))+"\\,\\%")+". c) "+M(T+" \\cdot "+N(p/ 100)+" = "+N(r6((p*T)/ 100)))+" points."));
});


PX9("solides",()=>{
const cx=pk(["cubes-peints","armature"]);
if(cx==="cubes-peints"){const n=pk([4,5,6]);
return CX(cx,PB("On assemble "+M(n+" \\cdot "+n+" \\cdot "+n)+" petits cubes identiques pour former un grand cube, puis on peint en rouge toute la surface du grand cube.",
[["a) Nombre de petits cubes",n**3],["b) Nombre de petits cubes qui ont exactement 2 faces rouges (sur les arêtes, sans les coins)",12*(n-2)],["c) Nombre de petits cubes qui ont exactement 1 face rouge",6*(n-2)**2],["d) Nombre de petits cubes sans aucune face rouge",(n-2)**3]],
["Les coins ont 3 faces rouges ; un cube a 8 sommets, 12 arêtes et 6 faces.","Sur chaque arête, enlève les 2 coins ; sur chaque face, enlève le tour. À l'intérieur, il reste un cube de "+(n-2)+" sur "+(n-2)+" sur "+(n-2)+"."],
"a) "+M(n+"^3 = "+n**3)+". b) 12 arêtes, "+(n-2)+" cubes par arête sans les coins : "+M("12 \\cdot "+(n-2)+" = "+12*(n-2))+". c) 6 faces, "+M((n-2)+" \\cdot "+(n-2))+" cubes au milieu de chaque face : "+M("6 \\cdot "+(n-2)**2+" = "+6*(n-2)**2)+". d) "+M((n-2)+"^3 = "+(n-2)**3)+". Contrôle : "+M("8 + "+12*(n-2)+" + "+6*(n-2)**2+" + "+(n-2)**3+" = "+n**3)+"."));
}
let a,h,L,Lr,nb,rs;do{a=pk([8,10,12,15]);h=pk([20,25,30,35]);L=a*6+h*3;Lr=pk([5,8,10]);nb=Math.floor((Lr*100)/ L);rs=Lr*100-nb*L;}while(rs<2||nb<2);
return CX(cx,PB("On fabrique l'armature en fil de fer d'un prisme droit à base triangulaire équilatérale de côté "+a+" cm et de hauteur "+h+" cm. On dispose d'un rouleau de "+Lr+" m de fil.",
[["a) Longueur de fil pour une armature (cm)",L],["b) Combien d'armatures complètes peut-on fabriquer avec le rouleau ?",nb],["c) Longueur de fil qui reste (cm)",rs]],
["Le prisme a 9 arêtes : 6 sur les deux triangles de base, 3 verticales.","b) Convertis le rouleau en cm, puis divise ; c) le reste de la division."],
"a) "+M("6 \\cdot "+a+" + 3 \\cdot "+h+" = "+L)+" cm. b) "+M(Lr+" \\text{ m} = "+Lr*100+" \\text{ cm}")+" ; "+M(Lr*100+" \\div "+L)+" donne "+nb+". c) "+M(Lr*100+" - "+nb+" \\cdot "+L+" = "+rs)+" cm."));
});


PX9("utemps",()=>{
const cx=pk(["relais","tram","playlist"]);
if(cx==="relais"){let t,S;do{t=[0,1,2].map(()=>ri(4,5)*60+ri(11,58));S=t[0]+t[1]+t[2];}while(S%60<2);const ms=(x)=>Math.floor(x/ 60)+" min "+String(x%60).padStart(2,"0")+" s";
return CX(cx,PB("Au relais de la course d'école, trois coureurs font chacun une boucle, l'un après l'autre : "+ms(t[0])+", "+ms(t[1])+" et "+ms(t[2])+".",
[["a) Temps du premier coureur, en secondes",t[0]],["b) Temps total de l'équipe, en secondes",S],["c) Temps total : nombre de minutes entières",Math.floor(S/ 60)],["d) …et nombre de secondes restantes",S%60]],
["1 min = 60 s : "+ms(t[0])+" = "+Math.floor(t[0]/ 60)+" · 60 + "+(t[0]%60)+" s.","c) et d) : divise le total par 60 ; le reste donne les secondes."],
"a) "+M(Math.floor(t[0]/ 60)+" \\cdot 60 + "+(t[0]%60)+" = "+t[0])+" s. b) "+M(t[0]+" + "+t[1]+" + "+t[2]+" = "+S)+" s. c) et d) "+M(S+" = "+Math.floor(S/ 60)+" \\cdot 60 + "+(S%60))+" : "+ms(S)+"."));
}
if(cx==="tram"){const m=ri(1,3),sx=pk([10,20,40,50]),tr=60*m+sx,ar=pk([20,30,40]),na=ri(6,11),seg=na-1,inter=na-2,T=seg*tr+inter*ar;
return CX(cx,PB("Sur une ligne de tram, il faut "+m+" min "+sx+" s entre deux arrêts voisins, et le tram reste "+ar+" s à chaque arrêt. Léa monte au premier arrêt et descend au "+na+"e arrêt.",
[["a) Durée entre deux arrêts voisins, en s",tr],["b) Nombre d'arrêts où le tram s'arrête pendant son trajet (sans compter le départ et l'arrivée)",inter],["c) Durée totale du trajet de Léa, en s",T],["d) Durée totale, en minutes (au dixième)",r6(Math.round(T/ 6)/ 10),0.1]],
["Entre le 1er et le "+na+"e arrêt, il y a "+seg+" trajets.","Les arrêts intermédiaires : tous sauf le premier et le dernier."],
"a) "+M(m+" \\cdot 60 + "+sx+" = "+tr)+" s. b) "+M(na+" - 2 = "+inter)+". c) "+M(seg+" \\cdot "+tr+" + "+inter+" \\cdot "+ar+" = "+T)+" s. d) "+M(T+" \\div 60 \\approx "+N(Math.round(T/ 6)/ 10))+" min."));
}
const n=ri(9,16),d=3*60+ri(5,55),S=n*d,tj=pk([20,25,30,40]),nc=Math.floor((tj*60)/ d);
return CX(cx,PB("Une playlist contient "+n+" chansons qui durent chacune "+Math.floor(d/ 60)+" min "+(d%60)+" s.",
[["a) Durée d'une chanson, en s",d],["b) Durée de toute la playlist, en s",S],["c) Durée de la playlist : nombre de minutes entières",Math.floor(S/ 60)],["d) Combien de chansons entières peut-on écouter pendant un trajet de "+tj+" min ?",nc]],
["1 min = 60 s.","d) Convertis le trajet en secondes, puis divise par la durée d'une chanson (partie entière)."],
"a) "+M("3 \\cdot 60 + "+(d%60)+" = "+d)+" s. b) "+M(n+" \\cdot "+d+" = "+S)+" s. c) "+M(S+" \\div 60")+" : "+Math.floor(S/ 60)+" min (et "+(S%60)+" s). d) "+M(tj*60+" \\div "+d)+" : "+nc+" chansons."));
});


PX9("isom",()=>{
const vert=R.rand()<0.5,A=[ri(0,3),ri(1,5)],B=[A[0]+ri(2,3),A[1]],C=[A[0],A[1]+ri(2,4)],k=(vert?B[0]:C[1])+ri(1,3),im=(P)=>vert?[2*k-P[0],P[1]]:[P[0],2*k-P[1]];
const dA=vert?2*(k-A[0]):2*(k-A[1]),aire=((B[0]-A[0])*(C[1]-A[1]))/ 2;
return CX(vert?"axe-vertical":"axe-horizontal",PB("Dans un repère, le triangle ABC a pour sommets A("+A[0]+" ; "+A[1]+"), B("+B[0]+" ; "+B[1]+") et C("+C[0]+" ; "+C[1]+"). On lui applique la symétrie d'axe la droite "+(vert?"verticale x = ":"horizontale y = ")+k+" : il devient A'B'C'.",
[["a) "+(vert?"Abscisse":"Ordonnée")+" de A'",im(A)[vert?0:1]],["b) "+(vert?"Abscisse":"Ordonnée")+" de "+(vert?"B'":"C'"),vert?im(B)[0]:im(C)[1]],["c) Longueur AA' (en unités)",dA],["d) Aire du triangle A'B'C' (en unités d'aire)",aire]],
["Un point et son image sont à la même distance de l'axe, de part et d'autre.","d) Une symétrie conserve les longueurs et les aires."],
"a) A est à "+(vert?k-A[0]:k-A[1])+" unités de l'axe : son image est à "+(vert?k-A[0]:k-A[1])+" unités de l'autre côté, "+(vert?"x":"y")+" = "+im(A)[vert?0:1]+". b) "+(vert?im(B)[0]:im(C)[1])+". c) "+M("2 \\cdot "+(dA/ 2)+" = "+dA)+". d) Même aire que ABC : "+M("\\frac{"+(B[0]-A[0])+" \\cdot "+(C[1]-A[1])+"}{2} = "+N(aire))+"."));
});


PX9("arith",()=>{
const cx=pk(["arbres","cyclistes"]);
if(cx==="arbres"){const g=pk([6,8,9,12,15]),[p,q]=pk([[7,5],[5,3],[7,4],[8,5],[9,7]]),L=g*p,l=g*q,n=(2*(L+l))/ g;
return CX(cx,PB("Un terrain rectangulaire mesure "+L+" m sur "+l+" m. On plante des arbres sur tout son pourtour, régulièrement espacés, un arbre à chaque coin, en laissant entre deux arbres voisins le plus grand écart possible (un nombre entier de mètres).",
[["a) Écart entre deux arbres voisins (m)",g],["b) Nombre d'arbres sur un grand côté (coins compris)",p+1],["c) Nombre d'arbres en tout",n]],
["L'écart doit diviser "+L+" et "+l+" : c'est leur plus grand diviseur commun.","c) Sur le pourtour fermé, il y a autant d'arbres que d'intervalles."],
"a) PGDC("+L+" ; "+l+") = "+g+" m. b) "+M(L+" \\div "+g+" = "+p)+" intervalles, donc "+(p+1)+" arbres. c) Pourtour "+M("2 \\cdot ("+L+" + "+l+") = "+2*(L+l))+" m ; "+M(2*(L+l)+" \\div "+g+" = "+n)+" arbres."));
}
const[a,b]=pk([[6,8],[4,6],[8,12],[9,12],[10,15],[6,10]]),m=lcm(a,b),T=pk([90,120]);
return CX(cx,PB("Deux cyclistes partent ensemble de la ligne de départ d'une piste. Le premier fait un tour en "+a+" min, le second en "+b+" min, toujours à la même vitesse.",
[["a) Après combien de minutes repassent-ils ensemble sur la ligne de départ pour la première fois ?",m],["b) Combien de tours le premier a-t-il faits à ce moment ?",m/ a],["c) Combien de fois se retrouvent-ils ensemble sur la ligne pendant "+T+" min (le départ non compris) ?",Math.floor(T/ m)]],
["Ils sont ensemble sur la ligne à un multiple commun de "+a+" et de "+b+" : le plus petit est le PPMC.","c) Combien de multiples de "+m+" jusqu'à "+T+" ?"],
"a) Multiples de "+a+" : "+[1,2,3,4].map((k)=>a*k).join(", ")+"… ; de "+b+" : "+[1,2,3].map((k)=>b*k).join(", ")+"… : PPMC("+a+" ; "+b+") = "+m+" min. b) "+M(m+" \\div "+a+" = "+m/ a)+" tours. c) "+M(T+" \\div "+m)+" : "+Math.floor(T/ m)+" fois."));
});


PX9("angtri",()=>{
let A,B;do{A=ri(35,75);B=ri(35,75);}while((A+B)%2||A===B||A+B>140||A+B<80);
const C=180-A-B,E=180-C;
return CX("exterieur",PB("Dans le triangle ABC, "+M("\\widehat{A} = "+A+"°")+" et "+M("\\widehat{B} = "+B+"°")+". On prolonge le côté [BC] au-delà de C jusqu'à un point D.",
[["a) Angle "+M("\\widehat{ACB}")+" (°)",C],["b) Angle "+M("\\widehat{ACD}")+" (°)",E],["c) La bissectrice de "+M("\\widehat{ACD}")+" coupe cet angle en deux. Mesure de chaque moitié (°)",E/ 2]],
["La somme des angles d'un triangle vaut 180°.","b) B, C et D sont alignés : "+M("\\widehat{ACB}")+" et "+M("\\widehat{ACD}")+" sont supplémentaires (180°)."],
"a) "+M("180° - "+A+"° - "+B+"° = "+C+"°")+". b) "+M("180° - "+C+"° = "+E+"°")+" (c'est aussi "+M(A+"° + "+B+"°")+"). c) "+M(E+"° \\div 2 = "+E/ 2+"°")+"."));
});
})();

