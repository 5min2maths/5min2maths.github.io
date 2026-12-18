







(function(){
if(typeof VARX==="undefined"||typeof TRX==="undefined"||typeof GEN==="undefined")return;
const{r6,fS,QN,GR}=TRX;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const TR=(v,m)=>({v,m});
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));

const N=(v)=>{const[i,f]=String(+(+v).toFixed(6)).split(".");return(Math.abs(+i)>=1000?i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\,"):i)+(f?"{,}"+f:"");};
const Fr=(n,d)=>"\\frac{"+n+"}{"+d+"}";
const FrS=(n,d)=>{const g=gcd(n,d);return d/ g===1?String(n/ g):Fr(n/ g,d/ g);};
const L6={},T6={},C6={};
const prof6=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="FR"&&p.grade===6);};

const voc6=(t)=>(typeof t!=="string"?t:t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g,"Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g,(m)=>(m.startsWith("fractions")?"fractions simplifiées au maximum":"fraction simplifiée au maximum")).replace(/irréductibles?/g,"simplifiée au maximum"));
const C6q=(f)=>()=>{const q=f();if(!q)return q;const o=Object.assign({},q,{fr:[6],q:voc6(q.q),sol:voc6(q.sol)});if(q.guide)o.guide=q.guide.map((g)=>Object.assign({},g,{ask:voc6(g.ask),sol:voc6(g.sol)}));if(q.hints)o.hints=q.hints.map(voc6);return o;};
const ok6=(q)=>!q||!q.spec||q.spec.kind!=="value"||q.spec.value>=0;
const add=(id,lv,fns)=>{(L6[id]=L6[id]||{})[lv]=C6q(()=>{for(let t=0;t<25;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;(globalThis.__E6=globalThis.__E6||[]).push(id+" "+lv+" "+e.message);}if(q&&ok6(q))return q;}return GEN[id](lv);});};
const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co&&!f.fr),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co&&!f.fr));
const old=(id,lv,ctxs)=>()=>{const fs=pool(id,lv),hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<120;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx)&&ok6(q))return q;}return null;};

const gen=(id,lv,ctx,re,no)=>()=>{for(let t=0;t<40;t++){const q=GEN[id](lv);if(q&&!q.ctx&&ok6(q)&&(!re||re.test(q.q))&&(!no||!no.test(q.q)))return Object.assign({},q,{ctx});}return null;};
const V=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide,traps:traps||[],canon:String(r6(v)).replace(".",",")});



const nbCentiemes=()=>{const x=ri(1000,9999)+ri(1,99)/ 100,k=pk([[100,"centièmes"],[10,"dixièmes"]]),v=Math.floor(r6(x*k[0]));
return V("Combien y a-t-il de "+k[1]+" en tout dans le nombre "+M(N(x))+" ? (le nombre de "+k[1]+", pas le chiffre)",v,"Il y a "+M(N(v))+" "+k[1]+" : "+M(N(x)+" = "+N(v)+" \\times "+(k[0]===100?"0{,}01":"0{,}1")+(r6(x*k[0])!==v?" + \\ldots":""))+".","nb-centiemes",
[GR("Combien de "+k[1]+" dans une unité ?",k[0],M(k[0])+".")],[TR(+String(Math.round(x*100)).slice(k[0]===100?-1:-2,k[0]===100?undefined:-1),"C'est le CHIFFRE des "+k[1]+" ; on demande le NOMBRE de "+k[1]+".")]);};
const nbDizaines=()=>{const x=ri(10000,99999)+ri(1,9)/ 10,k=pk([[10,"dizaines"],[100,"centaines"],[1000,"milliers"]]),v=Math.floor(x/ k[0]);
return V("Combien y a-t-il de "+k[1]+" en tout dans "+M(N(x))+" ?",v,M(N(x)+" = "+N(v)+" \\times "+N(k[0])+" + \\ldots")+" : il y a "+M(N(v))+" "+k[1]+".","nb-dizaines",[],[TR(Math.floor(x/ k[0])%10,"C'est le chiffre des "+k[1]+" ; on demande le nombre de "+k[1]+".")]);};
const nbMilliemes=()=>{const x=ri(2,9)+ri(1,999)/ 1000,v=Math.round(x*1000);
return V("Combien de millièmes y a-t-il en tout dans "+M(N(x))+" ?",v,M(N(x)+" = "+Fr(v,"1\\,000"))+" : "+M(N(v))+" millièmes.","nb-milliemes",[GR("Combien de millièmes dans une unité ?",1000,M("1\\,000")+".")],[TR(v%10,"C'est le chiffre des millièmes.")]);};
const fracDec=()=>{const d=pk([10,100,1000]),n=ri(3,d===10?99:d===100?999:9999);if(n%10===0)return null;const v=n/ d;
return V("Écris "+M(Fr(N(n),N(d)))+" sous forme d'un nombre décimal.",v,M(Fr(N(n),N(d))+" = "+N(v))+".","frac-dec",[],[TR(n*d,"Diviser par "+d+" : le nombre devient plus petit."),TR(n/(d*10),"Autant de chiffres après la virgule que de zéros dans "+d+".")]);};
const sommeFrac=()=>{const u=ri(2,30),a=ri(1,9),b=ri(1,9),c=pk([[0,1],[1,0]]),v=r6(u+a/ 10+(c[0]?b/ 100:b/ 1000));
const t=N(u)+" + "+Fr(a,10)+" + "+(c[0]?Fr(b,100):Fr(b,"1\\,000"));
return V("Écris sous forme d'un nombre décimal : "+M(t),v,M(t+" = "+N(v))+".","somme-fractions",[],[TR(r6(u+a/ 10+b/ 100),"Attention au rang : "+(c[0]?"centièmes":"millièmes")+"."),TR(r6(u+a/ 10+b/ 10),"Attention au rang du dernier chiffre.")]);};
const unitesMel=()=>{const u=ri(2,9),d=ri(11,19),c=ri(2,9),v=r6(u+d/ 10+c/ 100);
return V("Quel nombre a "+u+" unités, "+d+" dixièmes et "+c+" centièmes ?",v,M(d)+" dixièmes = "+M(N(d/ 10))+", donc le nombre vaut "+M(u+" + "+N(d/ 10)+" + "+N(c/ 100)+" = "+N(v))+".","unites-melangees",[GR(M(d)+" dixièmes font combien d'unités ?",d/ 10,M(N(d/ 10))+".")],[TR(r6(u+"."+d+c),d+" dixièmes = 1 unité et "+(d-10)+" dixièmes : il y a une retenue.")]);};
const grands=()=>{const g=ri(2,9),m=ri(10,999),v=g*1e9+m*1e6;
return V("Combien de millions y a-t-il en tout dans "+g+" milliards "+m+" millions ?",g*1000+m,M(g)+" milliards = "+M(N(g*1000))+" millions ; "+M(N(g*1000)+" + "+m+" = "+N(g*1000+m))+" millions ("+M(N(v))+").","milliards",[GR("Combien de millions dans un milliard ?",1000,M("1\\,000")+".")],[TR(g*100+m,"Un milliard = 1 000 millions."),TR(g+m,"Il faut convertir les milliards en millions.")]);};
const grandsChiffre=()=>{const v=ri(1,9)*1e9+ri(0,999)*1e6+ri(100,999)*1e3+ri(0,999),r=pk([["millions",1e6],["centaines de millions",1e8],["dizaines de milliers",1e4],["milliards",1e9]]);
return V("Dans le nombre "+M(N(v))+", quel est le chiffre des "+r[0]+" ?",Math.floor(v/ r[1])%10,"Le chiffre des "+r[0]+" est "+M(Math.floor(v/ r[1])%10)+".","grands",[],[TR(Math.floor(v/ r[1]),"On demande un CHIFFRE, pas le nombre de "+r[0]+".")]);};

const milliardsConv=()=>{const[a,b,deb,un]=pk([[94,99,"La Terre pourrait compter environ "," milliards d'habitants en 2050 (estimation). Combien de millions d'habitants cela fait-il ?"],
[25,35,"Un cœur humain bat environ "," milliards de fois au cours d'une vie. Combien de millions de battements cela fait-il ?"],[11,30,"Un réseau social annonce "," milliards d'utilisateurs. Combien de millions d'utilisateurs cela fait-il ?"],
[12,16,"Environ "," milliards de téléphones portables sont vendus chaque année dans le monde. Combien de millions cela fait-il ?"]]),x=ri(a,b)/ 10,v=Math.round(x*1000);
return V(deb+M(N(x))+un,v,M(N(x)+" \\times 1\\,000 = "+N(v))+" millions.","milliards-conv",[],[TR(x*100,"1 milliard = 1 000 millions."),TR(x*1e6,"On demande le nombre de MILLIONS.")]);};

const foisPlus7=()=>{const k=pk([10,100,1000]),pl=R.rand()<0.5,x=pk([ri(2,99)/ 10,ri(11,999)/ 100,ri(2,90)]),v=r6(pl?x*k:x/ k),mot=k===10?"10":k===100?"100":"1 000";
return V("Quel nombre est "+mot+" fois plus "+(pl?"grand":"petit")+" que "+M(N(x))+" ?",v,(pl?"On multiplie":"On divise")+" par "+mot+" : "+M(N(x)+(pl?" \\times ":" \\div ")+N(k)+" = "+N(v))+".","fois-plus",
[],[TR(r6(pl?x/ k:x*k),"« "+mot+" fois plus "+(pl?"grand » : on multiplie.":"petit » : on divise.")),TR(r6(pl?x+k:x-k),"« Fois plus » : on multiplie ou on divise, on n'ajoute pas.")].filter((t)=>t.v!==v&&t.v>0));};
const prix1000_7=()=>{const[o,k,un1]=pk([["1 000 vis",1000,"une seule vis"],["100 clous",100,"un seul clou"],["1 000 trombones",1000,"un seul trombone"],["100 boutons",100,"un seul bouton"],["10 crayons",10,"un seul crayon"]]),p=pk([12,25,37,48,7.5,64,19,3.6]),v=r6(p/ k);
return V("Un lot de "+o+" identiques coûte "+M(N(p)+U("€"))+". Combien coûte "+un1+" (en €) ?",v,M(N(p)+" \\div "+N(k)+" = "+N(v))+" € : diviser par "+N(k).replace("\\,"," ")+", c'est décaler les chiffres de "+(String(k).length-1)+" rang"+(k>10?"s":"")+" vers la droite.","prix-lot",
[],[TR(r6(p*k),"Un seul objet coûte moins cher que le lot : on divise."),TR(r6(p/(k===10?100:10)),"Compte les zéros de "+N(k).replace("\\,"," ")+".")]);};
const ordreProd7=()=>{const a=pk([4.9,5.1,2.02,9.8,3.97,1.98,7.05]),b=pk([21,19,31,49,98,101,11]),A=Math.round(a),B=b>90?100:Math.round(b/ 10)*10,e=A*B,v=r6(a*b);
const opts=[e/ 10,e,e*10].map((x)=>[M(N(x)),x===e,x<e?"Arrondis les deux facteurs : "+A+" × "+B+" = "+e+".":"Arrondis les deux facteurs : "+A+" × "+B+" = "+e+"."]);
return choose("Sans calculer exactement, de quel nombre le produit "+M(N(a)+" \\times "+b)+" est-il le plus proche ?",opts,"On arrondit : "+M(N(a)+" \\approx "+A)+" et "+M(b+" \\approx "+B)+", donc le produit est proche de "+M(A+" \\times "+B+" = "+N(e))+" (valeur exacte : "+M(N(v))+").","ordre-grandeur");};
const tiersQuart7=()=>{const[mot,d]=pk([["la moitié",2],["le tiers",3],["le quart",4],["le cinquième",5],["le dixième",10]]),v=ri(3,25),n=v*d;
return V("Quel est "+mot+" de "+M(N(n))+" ?",v,mot.charAt(0).toUpperCase()+mot.slice(1)+" de "+M(N(n))+", c'est "+M(Fr(1,d)+" \\times "+N(n)+" = "+N(n)+" \\div "+d+" = "+v)+".","tiers-quart",
[],[TR(n*d,mot.charAt(0).toUpperCase()+mot.slice(1)+" : on divise par "+d+"."),TR(n-d,"On divise par "+d+", on ne soustrait pas.")].filter((t)=>t.v!==v&&t.v>0));};
const ecrireDec7=()=>{const u=ri(2,85),c=ri(1,99),t=pk([0,1]);
if(t===0){const d=ri(1,9),v=r6(u+d/ 10);return V("Écris en chiffres le nombre qui a "+u+" unités et "+d+" dixième"+(d>1?"s":"")+".",v,M(u+" + "+Fr(d,10)+" = "+N(v))+".","ecrire-chiffres",[],[TR(r6(u+d/ 100),"Les dixièmes sont le 1er chiffre après la virgule.")]);}
const v=r6(u+c/ 100);if(c%10===0)return null;
return V("Écris en chiffres le nombre qui a "+u+" unités et "+c+" centième"+(c>1?"s":"")+".",v,M(u+" + "+Fr(c,100)+" = "+N(v))+(c<10?" : le chiffre des dixièmes est 0.":"."),"ecrire-chiffres",[],[TR(r6(u+c/ 10),c<10?"Il y a 0 dixième : écris le 0 avant le chiffre des centièmes.":"Les centièmes occupent les deux premiers rangs après la virgule.")].filter((x)=>x.v!==v));};
add("decread",1,[gen("decread",1,"rang-chiffre"),nbCentiemes,fracDec,grandsChiffre,ecrireDec7]);
add("decread",2,[gen("decread",2,"decompo"),nbDizaines,sommeFrac,grands]);
add("decread",3,[unitesMel,nbMilliemes,milliardsConv,gen("decread",3,"frac-dec3")]);
T6.decread=[["Valeur d'un chiffre selon son rang ; nombre de dixièmes, de centièmes",["rang-chiffre","nb-*"]],["Fractions décimales, décompositions",["frac-dec*","decompo","somme-fractions","unites-melangees","ecrire-chiffres"]],["Grands nombres (millions, milliards)",["grands","milliards*"]]];
C6.decread=["Chiffre d'un rang, nombre de centièmes, fraction décimale, milliards","Décomposition, nombre de dizaines, somme de fractions décimales, milliards en millions","Unités et dixièmes mêlés, nombre de millièmes, milliards, fraction décimale"];


const graduee=(step,lv)=>()=>{const a=ri(2,30)+(step<0.1?ri(1,8)/ 10:0),k=ri(2,9),v=r6(a+k*step);
return V("Sur une demi-droite graduée, le point "+M("A")+" a pour abscisse "+M(N(a))+" et chaque petite graduation vaut "+M(N(step))+". Le point "+M("B")+" est "+k+" graduations plus loin que "+M("A")+". Quelle est l'abscisse de "+M("B")+" ?",v,M(N(a)+" + "+k+" \\times "+N(step)+" = "+N(v))+".",lv===1?"graduee":"graduee-centiemes",[],[TR(r6(a+k),"Une graduation vaut "+N(step).replace("{,}",",")+", pas 1."),TR(r6(a+k*step*10),"Vérifie la valeur d'une graduation.")]);};
const graduee3=()=>{const a=ri(20,89)/ 10,n=pk([4,5]),k=ri(1,n-1),st=0.1/ n,v=r6(a+k*st);
return V("Sur une demi-droite graduée, l'intervalle entre "+M(N(a))+" et "+M(N(r6(a+0.1)))+" est partagé en "+n+" graduations égales. Quelle est l'abscisse du point placé sur la "+k+(k===1?"re":"e")+" graduation après "+M(N(a))+" ?",v,"Une graduation vaut "+M("0{,}1 \\div "+n+" = "+N(st))+", donc l'abscisse est "+M(N(a)+" + "+k+" \\times "+N(st)+" = "+N(v))+".","graduee3",
[GR("Que vaut une graduation ?",st,M(N(st))+".")],[TR(r6(a+k/ 10),"Les "+n+" graduations se partagent 0,1."),TR(r6(a+k/ 100),"Une graduation vaut 0,1 ÷ "+n+".")]);};
const milieu=()=>{const a=ri(20,99)/ 10,v=r6(a+0.05);
return V("Quel nombre se trouve exactement au milieu de "+M(N(a))+" et "+M(N(r6(a+0.1)))+" ?",v,"Entre "+M(N(a))+" et "+M(N(r6(a+0.1)))+" il y a "+M("0{,}1 = 0{,}10")+" ; la moitié vaut "+M("0{,}05")+" : "+M(N(v))+".","milieu",[],[TR(r6(a+0.5),"L'écart est 0,1 : sa moitié est 0,05."),TR(r6(a+0.01),"La moitié de 0,10 est 0,05.")]);};
const plusGrand=()=>{const u=ri(0,9),d=ri(2,8),L=[u+d/ 10,u+(d-1)/ 10+0.09,u+d/ 100+0.007,r6(u+d/ 10+0.0001)],v=Math.max(...L);
return V("Quel est le plus grand de ces nombres : "+L.map((x)=>M(N(r6(x)))).join(" ; ")+" ?",r6(v),"On compare chiffre par chiffre : "+M(N(r6(v)))+" est le plus grand.","plus-grand-liste",[],L.filter((x)=>r6(x)!==r6(v)).map((x)=>{const nd=(y)=>(String(r6(y)).split(".")[1]||"").length,k=nd(v);


return TR(r6(x),nd(x)<k?"Écris les nombres avec autant de décimales ("+M(N(r6(x))+" = "+N(r6(x)).replace(/(\{,\}\d*)?$/,(m)=>(m||"{,}")+"0".repeat(k-nd(x))))+"), puis compare rang par rang.":"Un nombre avec plus de chiffres après la virgule n'est pas forcément plus grand.");}));};
const rangerDecr=()=>{const u=ri(2,9),L=[u+0.1,u+0.09,u+0.901,u+0.19,u+0.011].map(r6),s=L.slice().sort((a,b)=>b-a),p=ri(2,4);
return V("Range dans l'ordre décroissant : "+L.map((x)=>M(N(x))).join(" ; ")+". Quel nombre est en "+p+"e position ?",s[p-1],"Ordre décroissant : "+s.map((x)=>M(N(x))).join(" > ")+".","ranger-decr",[],[TR(L.slice().sort((a,b)=>a-b)[p-1],"Décroissant : du plus grand au plus petit.")]);};
const intercalerCompte=(lv)=>()=>{if(lv===2){const a=ri(20,89)/ 10;return V("Combien y a-t-il de nombres à deux chiffres après la virgule strictement compris entre "+M(N(a))+" et "+M(N(r6(a+0.1)))+" ?",9,"Ce sont "+M(N(r6(a+0.01)))+", …, "+M(N(r6(a+0.09)))+" : 9 nombres.","intercaler-compte",[],[TR(10,"« Strictement » : les deux bornes ne comptent pas."),TR(11,"Les bornes ne comptent pas.")]);}
const a=ri(20,50)/ 10+0.05,b=r6(a+ri(15,35)/ 10),lo=Math.ceil(r6(a*10+1e-9)),hi=Math.floor(r6(b*10-1e-9)),v=hi-lo+1;
return V("Combien y a-t-il de nombres avec un seul chiffre après la virgule strictement compris entre "+M(N(r6(a)))+" et "+M(N(b))+" ?",v,"Ce sont "+M(N(lo/ 10))+", "+M(N((lo+1)/ 10))+", …, "+M(N(hi/ 10))+" : de "+lo+" à "+hi+" dixièmes, soit "+M(v)+" nombres.","intercaler-compte3",[GR("Premier nombre ?",lo/ 10,M(N(lo/ 10))+".")],[TR(v+1,"Compte de "+lo+" à "+hi+" : "+(hi-lo+1)+" nombres."),TR(Math.round((b-a)*10),"Écris le premier et le dernier, puis compte.")]);};

const plusRang7=()=>{const[r,st,nm]=pk([[0.1,10,"un dixième"],[0.01,100,"un centième"],[0.1,10,"un dixième"]]),u=ri(1,19),x=r6(u+(st===10?0.9+ri(1,9)/ 100:0.09+ri(1,8)/ 10)),v=r6(x+r),pl=R.rand()<0.5;
const y=pl?v:r6(x-r);
return V("Quel nombre obtient-on en "+(pl?"ajoutant "+nm+" à ":"retirant "+nm+" à ")+M(N(x))+" ?",y,M(N(x)+(pl?" + ":" - ")+N(r)+" = "+N(y))+(pl?" : le chiffre des "+(st===10?"dixièmes":"centièmes")+" passe à 10, il y a une retenue.":"."),"plus-rang",
[GR((nm==="un dixième"?"Un dixième":"Un centième")+" s'écrit ?",r,M(N(r))+".")],[TR(r6(pl?x+r/ 10:x-r/ 10),"Vérifie le rang : "+nm+", c'est "+N(r).replace("{,}",",")+"."),TR(r6(pl?x+1:x-1),"On ajoute "+nm+", pas une unité.")]);};
add("deccomp",1,[gen("deccomp",1,"comparer"),graduee(0.1,1),milieu,plusGrand,plusRang7]);
add("deccomp",2,[gen("deccomp",2,"ranger"),graduee(0.01,2),intercalerCompte(2),plusGrand]);
add("deccomp",3,[gen("deccomp",3,"intercaler"),graduee3,rangerDecr,intercalerCompte(3)]);
T6.deccomp=[["Comparer, ranger des nombres décimaux",["comparer","ranger*","plus-grand-liste"]],["Intercaler, encadrer ; ajouter un dixième, un centième",["milieu","intercaler*","plus-rang"]],["Demi-droite graduée",["graduee*"]]];
C6.deccomp=["Comparer, demi-droite graduée en dixièmes, milieu, le plus grand","Ranger, demi-droite en centièmes, intercaler, le plus grand","Plus petit nombre au-dessus, graduation partagée, ordre décroissant, compter"];


const NOND=[[1,3],[2,3],[1,6],[5,6],[4,9],[7,9],[1,7],[2,7],[5,3],[7,6],[10,3],[22,7]];
const nonDec=(rk)=>()=>{const[n,d]=pk(NOND),p=rk===2?100:10,v=Math.round((n/ d)*p)/ p;
return QN("Le quotient "+M(Fr(n,d))+" n'est pas un nombre décimal. Donne sa valeur arrondie au "+(rk===2?"centième":"dixième")+".",v,"En posant "+M(n+" \\div "+d)+" : "+M(N(+(n/ d).toFixed(4))+"\\ldots")+", arrondi au "+(rk===2?"centième":"dixième")+" : "+M(N(v))+".",{ctx:rk===2?"non-decimal":"non-decimal2",canon:String(v).replace(".",","),guide:[GR("Division posée : quatre premiers chiffres après la virgule de "+M(n+" \\div "+d)+" ?",+(Math.floor((n/ d)*1e4)/ 1e4).toFixed(4),M(N(+(Math.floor((n/ d)*1e4)/ 1e4).toFixed(4)))+".",1e-4)],traps:[TR(Math.floor((n/ d)*p)/ p,"Regarde le chiffre suivant pour arrondir (troncature ≠ arrondi)."),TR(r6(d/ n),"C'est "+n+" ÷ "+d+", pas l'inverse.")]});};
const encadrer=(lv)=>()=>{if(lv===1){const x=ri(10,99)+ri(1,99)/ 100;return V("Encadre "+M(N(x))+" entre deux nombres entiers consécutifs. Quel est le plus grand des deux ?",Math.ceil(x),M(Math.floor(x)+" < "+N(x)+" < "+Math.ceil(x))+".","encadrer",[],[TR(Math.floor(x),"On demande le plus GRAND des deux entiers."),TR(Math.round(x*10)/ 10,"On encadre par des ENTIERS.")]);}
const x=ri(10,99)+ri(1,9)/ 10+ri(1,9)/ 100,lo=Math.floor(x*10)/ 10;return V("Encadre "+M(N(x))+" au dixième (par deux nombres à un chiffre après la virgule qui se suivent). Quelle est la borne inférieure ?",lo,M(N(lo)+" < "+N(x)+" < "+N(r6(lo+0.1)))+".","encadrer-dixieme",[],[TR(r6(lo+0.1),"Borne INFÉRIEURE : la plus petite."),TR(Math.floor(x),"Au dixième : un chiffre après la virgule.")]);};
const centime=()=>{const x=ri(5,60)+ri(1,99)/ 100+ri(1,9)/ 1000;const v=Math.round(x*100)/ 100;
return V("Un prix calculé vaut "+M(N(x))+" €. Arrondis-le au centime d'euro.",v,"Au centime = au centième : "+M(N(v))+" €.","centime",[],[TR(Math.floor(x*100)/ 100,"Regarde le chiffre des millièmes pour arrondir."),TR(Math.round(x*10)/ 10,"Un centime = un centième d'euro.")]);};
const arrondiMin=()=>{const a=ri(20,99)/ 10,v=r6(a-0.05);
return V("Quel est le plus petit nombre à deux chiffres après la virgule dont l'arrondi au dixième est "+M(N(a))+" ?",v,"Les nombres qui s'arrondissent à "+M(N(a))+" vont de "+M(N(v))+" (compris) à "+M(N(r6(a+0.05)))+" (exclu).","arrondi-min",[],[TR(r6(a-0.04),N(v).replace("{,}",",")+" s'arrondit déjà à "+N(a).replace("{,}",",")+"."),TR(r6(a-0.09),"Il s'arrondirait à "+N(r6(a-0.1)).replace("{,}",",")+".")]);};
const encFrac=()=>{const[n,d]=pk([[25,7],[17,6],[11,3],[23,9],[19,7],[29,6]]),hi=Math.ceil((n/ d)*100)/ 100;
return V("Encadre "+M(Fr(n,d))+" au centième (deux nombres à deux chiffres après la virgule qui se suivent). Quelle est la borne supérieure ?",hi,M(n+" \\div "+d+" = "+N(+(n/ d).toFixed(4))+"\\ldots")+" : "+M(N(r6(hi-0.01))+" < "+Fr(n,d)+" < "+N(hi))+".","encadrer-fraction",[],[TR(r6(hi-0.01),"Borne SUPÉRIEURE."),TR(Math.ceil(n/ d),"Au centième : deux chiffres après la virgule.")]);};
add("decarr",1,[gen("decarr",1,"arrondi"),encadrer(1),nonDec(1),centime]);
add("decarr",2,[gen("decarr",2,"encadrer-gen"),encadrer(2),nonDec(2),gen("decarr",3,"arrondi-grand")]);
add("decarr",3,[arrondiMin,encFrac,nonDec(2),centime,encadrer(2)]);
T6.decarr=[["Arrondir (unité, dixième, centième, dizaine, centime)",["arrondi*","centime"]],["Encadrer",["encadrer*"]],["Valeur arrondie d'un nombre non décimal",["non-decimal*"]]];
C6.decarr=["Arrondir au dixième, encadrer par deux entiers, 1/3 ≈ 0,3, centime","Plus grand qui s'arrondit à, encadrer au dixième, 2/3 ≈ 0,67, arrondir à la dizaine","Plus petit qui s'arrondit à, encadrer une fraction, non décimal, centime"];


const xp=(lv)=>()=>{const x=ri(11,999)/(lv===1?10:100),k=pk(lv===1?[["0{,}1",0.1,10]]:[["0{,}01",0.01,100],["0{,}001",0.001,1000]]),v=r6(x*k[1]);
return V("Calcule : "+M(N(x)+" \\times "+k[0]),v,"Multiplier par "+M(k[0])+", c'est diviser par "+M(N(k[2]))+" : "+M(N(v))+".",lv===1?"x01":"x001",[],[TR(r6(x*k[2]),"Multiplier par "+k[0].replace("{,}",",")+" rend le nombre PLUS PETIT."),TR(r6(x/ k[2]/ 10),"Diviser par "+k[2]+" : la virgule recule de "+(String(k[2]).length-1)+" rangs.")]);};
const trou=(lv)=>()=>{if(lv===1){const x=ri(11,99)/ 10,k=pk([10,100,1000]);return V("Complète : "+M(N(x)+" \\times \\ldots = "+N(r6(x*k))),k,M(N(x)+" \\times "+N(k)+" = "+N(r6(x*k)))+".","trou",[],[TR(k/ 10,"Compte les rangs de déplacement de la virgule.")]);}
const y=ri(11,99)/ 10,k=pk([[0.1,"0{,}1",10],[0.01,"0{,}01",100]]),x=r6(y*k[2]);
return V("Complète : "+M("\\ldots \\times "+k[1]+" = "+N(y)),x,"Multiplier par "+M(k[1])+" revient à diviser par "+k[2]+" : le nombre cherché est "+M(N(y)+" \\times "+k[2]+" = "+N(x))+".","trou01",[],[TR(r6(y*k[0]),"Le nombre cherché, multiplié par "+k[1].replace("{,}",",")+", doit donner "+N(y).replace("{,}",",")+".")]);};
const parQuel1=()=>{const x=ri(11,99)/ 10,k=pk([10,100,1000]);return V("Par quel nombre faut-il multiplier "+M(N(x))+" pour obtenir "+M(N(r6(x*k)))+" ?",k,M(N(x)+" \\times "+N(k)+" = "+N(r6(x*k)))+".","par-quel1",[],[TR(k*10,"Compte de combien de rangs la virgule s'est déplacée.")]);};
const parQuel3=()=>{const n=ri(102,989),k=pk([[0.1,"0{,}1"],[0.01,"0{,}01"],[0.001,"0{,}001"]]);if(n%10===0)return null;const v=r6(n*k[0]);
return QN("Par quel nombre faut-il multiplier "+M(N(n))+" pour obtenir "+M(N(v))+" ?",k[0],M(N(n)+" \\times "+k[1]+" = "+N(v))+" : multiplier par "+M(k[1])+", c'est diviser par "+M(N(Math.round(1/ k[0])))+".",{ctx:"par-quel",canon:k[1].replace("{,}",","),traps:[TR(Math.round(1/ k[0]),"Le résultat est plus petit : on multiplie par un nombre inférieur à 1."),TR(k[0]*10,"Compte les rangs de déplacement de la virgule.")]});};
const equiv=()=>{const k=pk([[0.1,"0{,}1",10],[0.01,"0{,}01",100],[0.001,"0{,}001",1000]]);
return V("Multiplier un nombre par "+M(k[1])+", c'est le diviser par quel nombre ?",k[2],M(k[1]+" = "+Fr(1,N(k[2])))+" : multiplier par "+M(k[1])+", c'est diviser par "+M(N(k[2]))+".","equiv",[],[TR(k[0],"On cherche le diviseur."),TR(k[2]*10,"Compte les zéros.")]);};
const chaine=()=>{const x=ri(11,99)/ 10,a=pk([100,1000]),b=pk([["0{,}1",0.1],["0{,}01",0.01]]),v=r6(x*a*b[1]);
return V("Calcule : "+M(N(x)+" \\times "+N(a)+" \\times "+b[0]),v,M(N(x)+" \\times "+N(a)+" = "+N(r6(x*a)))+" puis "+M(N(r6(x*a))+" \\times "+b[0]+" = "+N(v))+".","chaine",[GR(M(N(x)+" \\times "+N(a))+" ?",r6(x*a),M(N(r6(x*a)))+".")],[TR(r6(x*a/ b[1]),"Multiplier par "+b[0].replace("{,}",",")+" fait diminuer.")]);};
const epaisseur=()=>{const e=pk([0.08,0.09,0.07,0.06,0.12]),n=pk([100,1000]),mm=r6(e*n),v=r6(mm/ 10);
return V("Une feuille de papier a une épaisseur de "+M(N(e)+"\\ \\text{mm}")+". Quelle est l'épaisseur d'une pile de "+M(N(n))+" feuilles, en centimètres ?",v,M(N(e)+" \\times "+N(n)+" = "+N(mm))+" mm, soit "+M(N(v))+" cm.","epaisseur",[GR("Épaisseur en mm ?",mm,M(N(mm))+" mm.")],[TR(mm,"Le résultat est demandé en cm (1 cm = 10 mm)."),TR(r6(mm*10),"1 cm = 10 mm : on divise par 10.")]);};
const inverse=()=>{const v=ri(12,99),a=pk([[100,"par 100"],[10,"par 10"]]),b=pk([["0{,}1",0.1],["0{,}01",0.01]]),r=r6(v/ a[0]*b[1]);
return V("On divise un nombre "+a[1]+", puis on multiplie le résultat par "+M(b[0])+". On obtient "+M(N(r))+". Quel était le nombre de départ ?",v,"On remonte : "+M(N(r)+" \\div "+b[0])+" (c'est-à-dire "+M("\\times "+Math.round(1/ b[1]))+") puis "+M("\\times "+a[0])+" : "+M(v)+".","inverse",[],[TR(r6(r*a[0]*b[1]),"Pour remonter, on fait les opérations inverses."),TR(r6(r/ a[0]/ b[1]/ 100),"Fais les opérations inverses dans l'ordre inverse.")]);};
add("dec10",1,[gen("dec10",1,"x10"),xp(1),trou(1),parQuel1,foisPlus7,prix1000_7]);
add("dec10",2,[old("dec10",2,["erreur"]),equiv,xp(2),trou(2),gen("dec10",2,"paquet")]);
add("dec10",3,[parQuel3,chaine,epaisseur,inverse]);
T6.dec10=[["Multiplier, diviser par 10, 100, 1 000",["x10","trou","chaine","paquet","epaisseur","fois-plus","prix-lot"]],["Multiplier par 0,1 ; 0,01 ; 0,001",["x01","x001","trou01","equiv","inverse"]],["Trouver le facteur, l'erreur",["par-quel*","erreur"]]];
C6.dec10=["×10, ×0,1 (= ÷10), égalité à trou, par quel nombre","Erreur de virgule, ×0,01 = ÷100, … × 0,1 = …, paquet","Facteur cherché, enchaînement, épaisseur d'une pile, remonter"];


const divE=(lv,what)=>()=>{const d=lv===1?ri(3,9):ri(12,99),q=lv===1?ri(12,99):ri(5,60),r=ri(1,d-1),a=d*q+r,v=what==="q"?q:r;
return V("Effectue la division euclidienne de "+M(N(a))+" par "+M(d)+". Quel est le "+(what==="q"?"quotient":"reste")+" ?",v,M(N(a)+" = "+d+" \\times "+q+" + "+r)+" avec "+M(r+" < "+d)+" : quotient "+M(q)+", reste "+M(r)+".",what==="q"?"div-quotient":"div-reste",[GR("Quotient ?",q,M(q)+".")].slice(what==="q"?1:0),[TR(what==="q"?r:q,what==="q"?"C'est le reste.":"C'est le quotient."),TR(r6(a/ d),"Division EUCLIDIENNE : quotient entier et reste.")]);};
const bouquets=(lv)=>()=>{const C=pk([["roses","bouquets","de bouquets complets"],["œufs","boîtes","de boîtes complètes"],["photos","pages","de pages complètes"],["élèves","équipes","d'équipes complètes"]]),d=lv===1?ri(4,9):ri(12,30),q=lv===1?ri(6,15):ri(8,25),r=ri(1,d-1),a=d*q+r;
return V("On a "+M(N(a))+" "+C[0]+". On fait des "+C[1]+" de "+d+" "+C[0]+". Combien "+C[2]+" peut-on faire ?",q,M(N(a)+" = "+d+" \\times "+q+" + "+r)+" : "+q+" "+C[1]+", il reste "+r+" "+C[0]+".",lv===1?"bouquets-simple":"bouquets",[],[TR(q+1,"Il ne reste que "+r+" "+C[0]+" : pas assez pour un de plus."),TR(r,"C'est le reste.")]);};
const bus=()=>{const p=pk([45,52,60,48]),q=ri(5,14),r=ri(1,p-1),a=p*q+r;
return V(M(N(a))+" personnes doivent être transportées en car. Un car a "+p+" places. Combien de cars faut-il au minimum ?",q+1,M(N(a)+" = "+p+" \\times "+q+" + "+r)+" : "+q+" cars pleins ne suffisent pas, il en faut "+M(q+1)+".","bus",[GR("Quotient de "+N(a).replace("\\,"," ")+" par "+p+" ?",q,M(q)+".")],[TR(q,"Il reste "+r+" personnes : il faut un car de plus.")]);};
const minutes=()=>{const h=ri(2,9),m=ri(5,55),a=h*60+m;
return V(M(a)+" minutes, c'est "+h+" h et combien de minutes ?",m,M(a+" = 60 \\times "+h+" + "+m)+" : "+h+" h "+m+" min.","minutes",[],[TR(a-100*h,"1 h = 60 min, pas 100 min.")].filter((t)=>t.v>0));};
const dividende=()=>{const d=ri(12,45),q=ri(11,40),r=ri(1,d-1),a=d*q+r;
return V("Dans une division euclidienne, le diviseur est "+d+", le quotient "+q+" et le reste "+r+". Quel est le dividende ?",a,"Dividende = diviseur × quotient + reste : "+M(d+" \\times "+q+" + "+r+" = "+N(a))+".","dividende",[GR(M(d+" \\times "+q)+" ?",d*q,M(N(d*q))+".")],[TR(d*q,"N'oublie pas d'ajouter le reste."),TR(d*q-r,"On AJOUTE le reste.")]);};
const mixte=()=>{const d=pk([3,4,5,6,7,8]),e=ri(3,12),r=ri(1,d-1),n=d*e+r;
return V("Écris "+M(Fr(n,d))+" sous forme de nombre mixte : "+M(Fr(n,d)+" = \\ldots + "+Fr("r",d))+". Quelle est la partie entière ?",e,"Division euclidienne : "+M(n+" = "+d+" \\times "+e+" + "+r)+", donc "+M(Fr(n,d)+" = "+e+" + "+Fr(r,d))+".","mixte",[],[TR(r,"C'est le reste (numérateur de la partie fractionnaire)."),TR(e+1,"Le reste doit être plus petit que "+d+".")]);};

const crit2510=()=>{const k=pk([2,5,10]),L=sh(Array.from({length:6},(_,i)=>ri(11,499)*(i<2?1:1)+0)).map((x,i)=>(i<2?x-(x%k):x));const v=L.filter((x)=>x%k===0).length;if(!v||v===6)return null;
return V("Combien de ces nombres sont divisibles par "+k+" : "+L.map((x)=>M(x)).join(" ; ")+" ?",v,
(k===2?"Divisible par 2 : le chiffre des unités est 0, 2, 4, 6 ou 8":k===5?"Divisible par 5 : le chiffre des unités est 0 ou 5":"Divisible par 10 : le chiffre des unités est 0")+". Ici : "+L.filter((x)=>x%k===0).join(", ")+".","criteres-2-5-10",
[],[TR(L.filter((x)=>(k===10?x%5===0:k===5?x%10===0:x%4===0)).length,k===10?"Divisible par 10 : le chiffre des unités est 0 (5 ne suffit pas).":k===5?"Le chiffre des unités peut être 0 OU 5.":"Il suffit que le nombre soit pair.")]);};
add("multdiv",1,[gen("multdiv",1,"multiple"),divE(1,"r"),divE(1,"q"),bouquets(1),crit2510]);
add("multdiv",2,[gen("multdiv",2,"diviseurs"),divE(2,"q"),bouquets(2),minutes]);
add("multdiv",3,[gen("multdiv",3,"multiples-compte"),bus,dividende,mixte,divE(2,"r")]);
T6.multdiv=[["Multiples et diviseurs",["multiple","diviseurs","multiples-compte","criteres-2-5-10"]],["Division euclidienne (quotient, reste, dividende, nombre mixte)",["div-*","dividende","mixte"]],["Problèmes de division euclidienne (partage, regroupement, durées)",["bouquets*","bus","minutes"]]];
C6.multdiv=["Multiple, division par un nombre à un chiffre, partages","Diviseurs, division par un nombre à deux chiffres, regroupements, minutes en heures","Nombre de multiples, cars, dividende, nombre mixte"];


const rendu=()=>{const n=ri(2,4),p=ri(105,495)/ 100,b=pk([20,50]);if(n*p>=b)return null;const v=r6(b-n*p);
return V("Tu achètes "+n+" cahiers à "+M(N(p))+" € l'un et tu paies avec un billet de "+b+" €. Combien te rend-on (en €) ?",v,M(n+" \\times "+N(p)+" = "+N(r6(n*p)))+" € ; "+M(b+" - "+N(r6(n*p))+" = "+N(v))+" €.","rendu",[GR("Prix des cahiers (€) ?",r6(n*p),M(N(r6(n*p)))+" €.")],[TR(r6(b-p),"Il y a "+n+" cahiers."),TR(r6(n*p),"On demande la monnaie rendue.")]);};
const part=()=>{const d=ri(3,9),v=ri(105,990)/ 100,t=r6(v*d);
return V(d+" amis se partagent équitablement une addition de "+M(N(t))+" €. Combien paie chacun (en €) ?",v,M(N(t)+" \\div "+d+" = "+N(v))+" €.","part",[],[TR(r6(t*d),"Partager : on divise."),TR(r6(t-d),"Partager équitablement : division.")]);};
const nbParts=()=>{const L=pk([[1.5,20,7.5],[1.5,25,6],[2,25,8],[1.25,20,6.25],[2,15,13],[0.75,15,5]]);
return V("Combien de verres de "+L[1]+" cL peut-on remplir avec une bouteille de "+M(N(L[0]))+" L ? (le résultat peut être un nombre décimal)",L[2],M(N(L[0]))+" L = "+M(N(L[0]*100))+" cL ; "+M(N(L[0]*100)+" \\div "+L[1]+" = "+N(L[2]))+" verres"+(Number.isInteger(L[2])?".":" (le dernier n'est pas plein)."),"nb-parts",[GR(N(L[0]).replace("{,}",",")+" L en cL ?",L[0]*100,M(N(L[0]*100))+" cL.")],[TR(r6(L[0]/ L[1]),"Convertis d'abord les litres en centilitres."),TR(r6(L[0]*10/ L[1]),"1 L = 100 cL.")]);};
const verresCl=()=>{const d=pk([4,5,6,8]),V0=pk([1.5,2,1,0.75,1.25]),cl=r6(V0*100/ d);if(!Number.isInteger(r6(cl*10)))return null;
return V("On verse "+M(N(V0))+" L de jus de fruits équitablement dans "+d+" verres. Combien de centilitres contient chaque verre ?",cl,M(N(V0))+" L = "+M(N(V0*100))+" cL ; "+M(N(V0*100)+" \\div "+d+" = "+N(cl))+" cL.","verres-cl",[],[TR(r6(V0/ d),"La réponse est demandée en cL."),TR(r6(V0*10/ d),"1 L = 100 cL.")]);};
const coupon=()=>{const p=ri(2,9),l=ri(11,49)/ 10,t=r6(p*l);
return V("Un tissu coûte "+p+" € le mètre. Léo a payé "+M(N(t))+" € pour un coupon. Quelle est la longueur du coupon (en m) ?",l,M(N(t)+" \\div "+p+" = "+N(l))+" m.","coupon",[],[TR(r6(t*p),"On cherche le nombre de mètres : on divise le prix par "+p+".")]);};
const tissu=()=>{const p=ri(2,9)+pk([0.5,0.2,0.4,0.8]),l=ri(2,6)+pk([0.5,0.25]),v=r6(p*l);
return V("Un ruban coûte "+M(N(p))+" € le mètre. Combien coûtent "+M(N(l))+" m de ruban (en €) ?",v,M(N(p)+" \\times "+N(l)+" = "+N(v))+" €. Ordre de grandeur : "+M(Math.round(p)+" \\times "+Math.round(l)+" = "+Math.round(p)*Math.round(l))+".","tissu",[GR("Ordre de grandeur (arrondis à l'unité) ?",Math.round(p)*Math.round(l),M(Math.round(p)*Math.round(l))+".")],[TR(r6(p+l),"Prix de plusieurs mètres : multiplication.")]);};
const prixkg=()=>{const k=pk([2,4,5]),u=ri(105,495)/ 100,t=r6(k*u);
return V(k+" kg de pommes coûtent "+M(N(t))+" €. Quel est le prix d'un kilogramme (en €) ?",u,M(N(t)+" \\div "+k+" = "+N(u))+" €.","prixkg",[],[TR(r6(t*k),"Retour à l'unité : on divise par "+k+".")]);};
const aireDm=()=>{const a=ri(21,49)/ 10,b=ri(11,29)/ 10,v=r6(a*b);
return V("Un rectangle mesure "+M(N(a)+"\\ \\text{dm}")+" sur "+M(N(b)+"\\ \\text{dm}")+". Calcule son aire en "+M("\\text{dm}^2")+".",v,M(N(a)+" \\times "+N(b)+" = "+N(v))+" dm² (en cm : "+M(Math.round(a*10)+" \\times "+Math.round(b*10)+" = "+N(Math.round(a*10)*Math.round(b*10)))+" cm²).","aire-dm",[GR("Ordre de grandeur (arrondis à l'unité) ?",Math.round(a)*Math.round(b),M(Math.round(a)*Math.round(b))+".")],[TR(r6(2*(a+b)),"C'est le périmètre."),TR(r6(Math.round(a*10)*Math.round(b*10)),"Ce résultat est en cm².")]);};

const dePlus7=()=>{const[a,b]=pk([["Léa","Tom"],["Inès","Hugo"],["Nina","Paul"],["Jade","Malo"]]),x=ri(500,2500)/ 100,d=ri(110,690)/ 100,pl=R.rand()<0.5,y=r6(pl?x+d:x-d),t=r6(x+y);if(y<=1)return null;
return V(b+" a "+M(N(x)+"\\ \\text{€}")+" dans sa tirelire. "+a+" a "+M(N(d)+"\\ \\text{€}")+(pl?" de plus":" de moins")+" que "+b+". Combien ont-ils à eux deux (en €) ?",t,
a+" a "+M(N(x)+(pl?" + ":" - ")+N(d)+" = "+N(y))+" € ; ensemble : "+M(N(x)+" + "+N(y)+" = "+N(t))+" €.","de-plus",
[GR("Combien a "+a+" (en €) ?",y,M(N(y))+" €.")],[TR(y,"C'est ce que possède "+a+" ; on demande le total des deux."),TR(r6(x+d),pl?"Il faut encore ajouter ce que possède "+b+".":"« De moins » : on retranche."),TR(r6(2*x+(pl?-d:d)),pl?"« De plus » : on ajoute.":"« De moins » : on retranche.")]);};
add("decprob",1,[gen("decprob",1,"fois"),rendu,part,nbParts,dePlus7]);
add("decprob",2,[gen("decprob",2,"taxi"),verresCl,coupon,tissu]);
add("decprob",3,[gen("decprob",3,"corde"),prixkg,aireDm,nbParts,rendu]);
T6.decprob=[["Multiplier (prix, aire, quantité)",["fois","tissu","aire-dm"]],["Diviser : une part, un nombre de parts",["part","nb-parts","verres-cl","coupon","prixkg"]],["Problèmes en plusieurs étapes",["taxi","corde","rendu","de-plus"]]];
C6.decprob=["Multiplier, monnaie rendue, partager, nombre de verres","Plusieurs étapes, part en cL, longueur payée, prix au mètre","Corde, prix du kilo, aire en dm², verres, monnaie"];



const memeNum=()=>{const n=ri(2,9),a=ri(n+1,12),b=ri(a+1,15),v=n/ a;if(gcd(n,a)>1||gcd(n,b)>1)return null;
return QN("Quelle est la plus grande de ces deux fractions : "+M(Fr(n,a))+" ou "+M(Fr(n,b))+" ? (tape la fraction)",v,"Même numérateur : la plus grande a le plus petit dénominateur (parts plus grandes) : "+M(Fr(n,a))+".",{ctx:"meme-num",canon:n+"/"+a,traps:[TR(n/ b,"Avec le même numérateur, plus le dénominateur est grand, plus les parts sont petites.")]});};
const encFr=(lv)=>()=>{const d=pk([3,4,5,6,7,8]),e=ri(1,lv===1?5:12),n=d*e+ri(1,d-1);
return V("La fraction "+M(Fr(n,d))+" est comprise entre deux entiers consécutifs. Quel est le plus petit des deux ?",e,M(n+" = "+d+" \\times "+e+" + "+(n-d*e))+" : "+M(e+" < "+Fr(n,d)+" < "+(e+1))+".","encadrer",[],[TR(e+1,"Le plus PETIT des deux entiers."),TR(n-d*e,"C'est le reste.")]);};
const gradFr=(lv)=>()=>{const d=pk(lv===1?[3,4,5]:[6,8,10]),s=lv===1?0:ri(1,2),k=ri(1,2*d-1);if(k%d===0)return null;const n=s*d+k;
return QN("Une demi-droite graduée part de "+M(s)+" ; l'unité est partagée en "+d+" graduations égales. Un point est placé "+k+" graduations après "+M(s)+". Quelle est son abscisse ? (tape une fraction)",n/ d,"Une graduation vaut "+M(Fr(1,d))+" : l'abscisse est "+M(s?s+" + "+Fr(k,d)+" = "+Fr(n,d):Fr(n,d))+".",{ctx:lv===1?"graduee":"graduee2",canon:fS(n/ d),guide:[GR("Que vaut une graduation ? (fraction)",1/ d,M(Fr(1,d))+".")],traps:[TR(k/ d,"La graduation part de "+s+", pas de 0.")].filter(()=>s>0).concat([TR(k/ 10,"L'unité est partagée en "+d+", pas en 10.")])});};
const cmp1=()=>{const a=ri(4,11),b=ri(5,11),f1=[a,a+1],f2=[b+1,b],v=f2[0]/ f2[1];
return QN("Quelle est la plus grande de ces deux fractions : "+M(Fr(f1[0],f1[1]))+" ou "+M(Fr(f2[0],f2[1]))+" ? (tape la fraction)",v,M(Fr(f1[0],f1[1])+" < 1")+" et "+M(Fr(f2[0],f2[1])+" > 1")+" : la plus grande est "+M(Fr(f2[0],f2[1]))+".",{ctx:"compare-1",canon:f2.join("/"),traps:[TR(f1[0]/ f1[1],"Compare chaque fraction à 1.")]});};
const cmpDemi=()=>{const a=ri(6,12),b=ri(6,12),f1=[Math.floor((a-1)/ 2),a],f2=[Math.floor(b/ 2)+1,b];if(2*f1[0]>=a||2*f2[0]<=b||f1[0]<1||gcd(f1[0],a)>1||gcd(f2[0],b)>1)return null;const sw=R.rand()<0.5,A=sw?f2:f1,B=sw?f1:f2;
return QN("Quelle est la plus grande de ces deux fractions : "+M(Fr(A[0],A[1]))+" ou "+M(Fr(B[0],B[1]))+" ? (tape la fraction)",f2[0]/ f2[1],M(Fr(f1[0],f1[1])+" < "+Fr(1,2))+" ("+f1[0]+" est moins que la moitié de "+f1[1]+") et "+M(Fr(f2[0],f2[1])+" > "+Fr(1,2))+" : la plus grande est "+M(Fr(f2[0],f2[1]))+".",{ctx:"compare-demi",canon:f2.join("/"),traps:[TR(f1[0]/ f1[1],"Compare chaque fraction à 1/2.")]});};
const rangerMixte=()=>{const L=[[1,1,"1"],[5,3,Fr(5,3)],[7,6,Fr(7,6)],[99,100,Fr(99,100)],[4,3,"1 + "+Fr(1,3)],[9,4,"2 + "+Fr(1,4)]].sort(()=>R.rand()-0.5).slice(0,5),s=L.slice().sort((a,b)=>a[0]/ a[1]-b[0]/ b[1]),p=ri(2,4);
return QN("Range dans l'ordre croissant : "+L.map((x)=>M(x[2])).join(" ; ")+". Quel nombre est en "+p+"e position ? (tape une fraction ou un entier)",s[p-1][0]/ s[p-1][1],"Ordre croissant : "+s.map((x)=>M(x[2])).join(" < ")+" (compare à 1, puis écris en nombre mixte).",{ctx:"ranger-mixte",canon:fS(s[p-1][0]/ s[p-1][1]),traps:[TR(L.slice().sort((a,b)=>b[0]/ b[1]-a[0]/ a[1])[p-1][0]/ L.slice().sort((a,b)=>b[0]/ b[1]-a[0]/ a[1])[p-1][1],"Croissant : du plus petit au plus grand.")]});};
const intercFr=()=>{const d=pk([4,5,6,8,10]),a=ri(1,d-1),b=ri(1,2),v=b*d-a-1;
return V("Combien y a-t-il de fractions de dénominateur "+d+" strictement comprises entre "+M(Fr(a,d))+" et "+M(b)+" ?",v,M(b+" = "+Fr(b*d,d))+" : ce sont "+M(Fr(a+1,d))+", …, "+M(Fr(b*d-1,d))+", soit "+M(v)+" fractions.","intercaler",[GR("Écris "+b+" avec le dénominateur "+d+" : numérateur ?",b*d,M(Fr(b*d,d))+".")],[TR(v+1,"« Strictement » : les bornes ne comptent pas."),TR(b*d-a,"Compte de "+(a+1)+" à "+(b*d-1)+".")]);};

const cmpUn7=()=>{const L=sh(Array.from({length:5},()=>{const d=ri(2,12);return[ri(1,2*d),d];}).filter((f)=>f[0]!==f[1]));if(L.length<4||new Set(L.map((f)=>f[0]/ f[1])).size<L.length)return null;const v=L.filter((f)=>f[0]>f[1]).length;if(!v||v===L.length)return null;
return V("Combien de ces fractions sont plus grandes que 1 : "+L.map((f)=>M(Fr(f[0],f[1]))).join(" ; ")+" ?",v,"Une fraction est plus grande que 1 quand son numérateur est plus grand que son dénominateur : "+L.filter((f)=>f[0]>f[1]).map((f)=>M(Fr(f[0],f[1]))).join(", ")+".","comparer-1",
[],[TR(L.length-v,"On compte celles dont le numérateur est PLUS GRAND que le dénominateur."),TR(L.filter((f)=>f[0]>=f[1]-1).length,"Compare le numérateur au dénominateur.")]);};



const gradPlace=()=>{const[d,f]=pk([[4,2],[6,2],[6,3],[8,2],[8,4],[10,2],[10,5],[9,3],[12,3],[12,4]]),n=ri(f+1,3*f-1),k=d/ f,g=n*k;if(n%f===0||gcd(n,f)>1||[n,f,d].includes(g))return null;const e=Math.floor(n/ f);
return V("On veut placer "+M(Fr(n,f))+" sur une demi-droite graduée qui part de "+M(0)+" ; l'unité est partagée en "+d+" graduations égales. Combien de graduations après "+M(0)+" faut-il compter pour placer le point ?",g,
"Une graduation vaut "+M(Fr(1,d))+" et "+M(Fr(n,f)+" = "+Fr(g,d))+" : on compte "+g+" graduations (le point est entre "+M(e)+" et "+M(e+1)+").","graduee-placer",
[GR("Écris "+M(Fr(n,f))+" avec le dénominateur "+d+" : quel numérateur ?",g,M(Fr(n,f)+" = "+Fr(g,d))+" (on multiplie par "+k+")."),GR("Une graduation vaut "+M(Fr(1,d))+" : combien de graduations pour "+M(Fr(g,d))+" ?",g,M(g)+".")],
[TR(n,"L'unité est partagée en "+d+", pas en "+f+" : écris d'abord la fraction avec le dénominateur "+d+"."),TR(d,"Ça, c'est le nombre de graduations dans UNE unité.")]);};
const rangerFr=()=>{const d=pk([4,6,8,10,12]),h=d/ 2,L=[],vu=new Set();
for(let t=0;t<60&&L.length<4;t++){const den=L.length<2?(L.length?d:h):pk([d,h]),num=ri(1,2*den-1);if(num%den===0||gcd(num,den)>1||vu.has(num/ den))continue;vu.add(num/ den);L.push([num,den]);}
if(L.length<4)return null;const T=sh(L),s=T.slice().sort((a,b)=>a[0]/ a[1]-b[0]/ b[1]),p=ri(2,3),w=s[p-1],byNum=T.slice().sort((a,b)=>a[0]-b[0])[p-1],dsc=s[s.length-p];
const hh=T.find((f)=>f[1]===h);
return QN("Range dans l'ordre croissant : "+T.map((f)=>M(Fr(f[0],f[1]))).join(" ; ")+". Quelle fraction est en "+p+"e position ? (tape la fraction telle qu'elle est écrite)",w[0]/ w[1],
"Tout sur "+d+" : "+T.map((f)=>M(Fr(f[0],f[1])+(f[1]===h?" = "+Fr(2*f[0],d):""))).join(" ; ")+". Ordre croissant : "+s.map((f)=>M(Fr(f[0],f[1]))).join(" < ")+".",
{ctx:"ranger-fractions",canon:w[0]+"/"+w[1],guide:[GR("Écris "+M(Fr(hh[0],hh[1]))+" avec le dénominateur "+d+" : quel numérateur ?",2*hh[0],M(Fr(hh[0],hh[1])+" = "+Fr(2*hh[0],d))+".")],
traps:[byNum,dsc].filter((f)=>f[0]/ f[1]!==w[0]/ w[1]).map((f,i)=>TR(f[0]/ f[1],i===0&&f===byNum?"On ne compare pas les numérateurs seuls : mets d'abord tout sur le même dénominateur.":"Croissant : du plus petit au plus grand."))});};
add("fracrep",1,[gen("fracrep",1,"ranger-meme"),memeNum,encFr(1),gradFr(1),cmpUn7,gradPlace]);
add("fracrep",2,[gen("fracrep",2,"compare-multiple"),cmp1,gradFr(2),mixte,gradPlace,rangerFr]);
add("fracrep",3,[gen("fracrep",3,"encadrer-grand"),cmpDemi,rangerMixte,intercFr,rangerFr]);
T6.fracrep=[["Comparer deux fractions (même dénominateur, même numérateur, à 1, à ½)",["ranger-meme","meme-num","compare-*","comparer-1"]],["Encadrer par deux entiers, nombre mixte, intercaler",["encadrer*","mixte","intercaler"]],["Demi-droite graduée, ranger fractions et nombres mixtes",["graduee*","ranger-mixte","ranger-fractions"]]];
C6.fracrep=["Même dénominateur, même numérateur, encadrer, demi-droite graduée","Fractions égales à comparer, comparer à 1, nombre mixte, demi-droite","Encadrer, comparer à 1/2, ranger avec nombres mixtes, intercaler"];


const trouNum=()=>{const a=ri(1,6),b=ri(a+1,9),k=ri(2,9);if(gcd(a,b)>1)return null;
return V("Complète l'égalité : "+M(Fr(a,b)+" = "+Fr("\\ldots",b*k)),a*k,"On multiplie le dénominateur par "+k+" ("+M(b+" \\times "+k+" = "+b*k)+"), donc aussi le numérateur : "+M(a+" \\times "+k+" = "+a*k)+".","trou-num",[],[TR(a+b*k-b,"On multiplie (on n'ajoute pas) numérateur et dénominateur par le même nombre.")]);};
const trouDen=()=>{const a=ri(2,9),b=ri(2,9),k=ri(3,9);if(gcd(a,b)>1||a===b)return null;
return V("Complète l'égalité : "+M(Fr(a,b)+" = "+Fr(a*k,"\\ldots")),b*k,M(a+" \\times "+k+" = "+a*k)+", donc le dénominateur est "+M(b+" \\times "+k+" = "+b*k)+".","trou-den",[],[TR(b+a*k-a,"On multiplie par "+k+", on n'ajoute pas.")]);};
const simplifier=(lv)=>()=>{const a=ri(1,7),b=ri(a+1,9),k=lv===1?pk([2,3,4,5]):pk([6,7,12,14,21]);if(gcd(a,b)>1)return null;
return QN("Simplifie le plus possible la fraction "+M(Fr(a*k,b*k))+". (tape la fraction)",a/ b,"On divise le numérateur et le dénominateur par "+k+" : "+M(Fr(a*k,b*k)+" = "+Fr(a,b))+".",{ctx:lv===1?"simplifier":"simplifier3",canon:a+"/"+b,traps:[]});};
const den100=()=>{const[a,b]=pk([[3,4],[1,4],[2,5],[3,5],[7,20],[9,25],[3,50],[1,2],[7,10]]);
return V("Écris "+M(Fr(a,b))+" avec le dénominateur 100. Quel est le numérateur ?",a*100/ b,M(b+" \\times "+100/ b+" = 100")+" : "+M(Fr(a,b)+" = "+Fr(a*100/ b,100))+".","den100",[],[TR(a*10,"Multiplie numérateur et dénominateur par "+100/ b+".")]);};
const parmi=()=>{const[a,b]=pk([[7,4],[2,3],[3,5],[5,6],[4,9]]),good=[2,3,5,7,10].sort(()=>R.rand()-0.5).slice(0,ri(2,3)),bad=[[a*3+1,b*3],[a*2,b*2+1],[a+5,b+5]].sort(()=>R.rand()-0.5).slice(0,5-good.length);
const L=good.map((k)=>[a*k,b*k]).concat(bad).sort(()=>R.rand()-0.5);
return V("Parmi les fractions "+L.map((x)=>M(Fr(x[0],x[1]))).join(" ; ")+", combien sont égales à "+M(Fr(a,b))+" ?",good.length,"Sont égales à "+M(Fr(a,b))+" celles obtenues en multipliant numérateur et dénominateur par un même nombre : "+good.map((k)=>M(Fr(a*k,b*k))).join(", ")+".","parmi",[],[TR(good.length+1,M(Fr(a+5,b+5))+" : ajouter le même nombre ne donne pas une fraction égale.")]);};
const decFrac=()=>{const[n,d]=pk([[35,100],[25,100],[75,100],[4,10],[6,10],[8,10],[12,100],[45,100],[125,1000],[5,10]]),g=gcd(n,d);
return QN("Écris "+M(N(n/ d))+" sous forme de fraction, simplifiée le plus possible. (tape la fraction)",n/ d,M(N(n/ d)+" = "+Fr(n,N(d))+" = "+Fr(n/ g,d/ g))+".",{ctx:"dec-frac",canon:n/ g+"/"+d/ g,traps:[]});};
const chaineFr=()=>{const a=ri(1,4),b=ri(a+1,7),k=ri(2,4),m=ri(k+1,6);if(gcd(a,b)>1)return null;
return V("Complète : "+M(Fr(a*k,"\\ldots")+" = "+Fr(a,b)+" = "+Fr("\\ldots",b*m))+". Donne la somme des deux nombres manquants.",b*k+a*m,M(Fr(a*k,b*k)+" = "+Fr(a,b)+" = "+Fr(a*m,b*m))+" : "+M(b*k+" + "+a*m+" = "+(b*k+a*m))+".","chaine",[GR("Premier nombre manquant ?",b*k,M(b*k)+"."),GR("Second ?",a*m,M(a*m)+".")],[]);};
const compter=()=>{const[a,b]=pk([[2,3],[3,4],[2,5],[1,6]]),lo=ri(10,20),hi=lo+ri(15,30),v=Math.floor(hi/ b)-Math.floor((lo-1)/ b);
return V("Combien de fractions égales à "+M(Fr(a,b))+" ont un dénominateur compris entre "+lo+" et "+hi+" (bornes comprises) ?",v,"Les dénominateurs sont les multiples de "+b+" entre "+lo+" et "+hi+" : il y en a "+M(v)+".","compter",[],[TR(hi-lo+1,"Seuls les multiples de "+b+" conviennent.")]);};

const intrusFr7=()=>{const[a,b]=pk([[3,4],[2,3],[2,5],[3,5],[4,5],[5,6],[3,8]]),ks=sh([2,3,4,5,6]).slice(0,3),bad=pk([[a*ks[0]+1,b*ks[0]],[a*ks[1],b*ks[1]+1],[a+2,b+2],[a+ks[2],b+ks[2]]]);
const opts=sh(ks.map((k)=>[M(Fr(a*k,b*k)),false]).concat([[M(Fr(bad[0],bad[1])),true]]));
return choose("Trois de ces fractions sont égales à "+M(Fr(a,b))+". Laquelle n'est pas égale à "+M(Fr(a,b))+" ?",opts.map((o)=>[o[0],o[1],o[1]?"":"Multiplie le numérateur et le dénominateur de "+a+"/"+b+" par le même nombre : tu la retrouves."]),
M(Fr(bad[0],bad[1]))+" n'est pas égale à "+M(Fr(a,b))+" : on ne passe pas de "+a+" à "+bad[0]+" et de "+b+" à "+bad[1]+" en multipliant par le même nombre.","intrus");};
add("fracsimp",1,[gen("fracsimp",1,"amplifier"),trouNum,simplifier(1),den100,intrusFr7]);
add("fracsimp",2,[gen("fracsimp",2,"simplifier-par"),trouDen,parmi,decFrac]);
add("fracsimp",3,[gen("fracsimp",3,"dec-frac3"),chaineFr,simplifier(3),compter]);
T6.fracsimp=[["Égalités de fractions à compléter",["amplifier","trou-*","chaine"]],["Simplifier une fraction",["simplifier*"]],["Reconnaître des fractions égales ; décimal ↔ fraction",["den100","parmi","dec-frac*","compter","intrus"]]];
C6.fracsimp=["Amplifier, compléter le numérateur, simplifier, dénominateur 100","Simplifier en une étape, compléter le dénominateur, fractions égales, décimal en fraction","Décimal en fraction, double égalité, simplifier, compter"];


const trouMul=(lv)=>()=>{const b=ri(3,9),a=ri(1,lv===1?b-1:3*b);if(a%b===0||(lv>1&&a<b))return null;const g=gcd(a,b),left=R.rand()<0.5;
return QN("Complète : "+M(left?b+" \\times \\ldots = "+a:"\\ldots \\times "+b+" = "+a)+" (tape une fraction"+(lv>1?" simplifiée le plus possible":"")+")",a/ b,"Le nombre qui, multiplié par "+M(b)+", donne "+M(a)+" est le quotient "+M(Fr(a,b)+(g>1?" = "+FrS(a,b):""))+".",{ctx:lv===1?"trou":"trou2",canon:fS(a/ b),traps:[TR(b/ a,"C'est "+a+" ÷ "+b+", pas l'inverse."),TR(a*b,"Le produit doit valoir "+a+".")]});};
const heure=()=>{const[n,d]=pk([[3,4],[1,4],[2,3],[1,3],[5,6],[1,6],[3,10],[7,12]]),v=(60*n)/ d;
return V("Combien de minutes y a-t-il dans "+M(Fr(n,d))+" d'heure ?",v,M(Fr(n,d)+" \\times 60 = "+n+" \\times "+60/ d+" = "+v)+" min.","heure",[],[TR((100*n)/ d,"Une heure fait 60 minutes.")].filter((t)=>Number.isInteger(t.v)));};
const grandeur=()=>{const[n,d]=pk([[3,4],[2,5],[3,8],[5,6],[2,3],[7,10]]),u=pk([["g",40,20],["€",12,5],["km",6,3],["L",4,2]]),Q=d*ri(2,u[1]/ 1>10?10:u[1]),v=(Q*n)/ d;
return V("Calcule les "+M(Fr(n,d))+" de "+M(N(Q))+" "+u[0]+".",v,M(Fr(n,d)+" \\times "+N(Q)+" = "+n+" \\times "+Fr(N(Q),d)+" = "+n+" \\times "+Q/ d+" = "+N(v))+" "+u[0]+".","grandeur",[GR("Un "+(d===4?"quart":d===3?"tiers":d+"e")+" de "+Q+" ?",Q/ d,M(Q/ d)+".")],[TR(Q/ d,"Il faut "+n+" fois un "+d+"e."),TR((Q*d)/ n,"On multiplie par "+n+" et on divise par "+d+".")]);};
const nonEntier=()=>{const d=pk([3,4,5,7]),n=ri(d+1,2*d+3),x=ri(2,6);if(n%d===0||(n*x)%d===0)return null;const g=gcd(n*x,d);
return QN("Calcule les "+M(Fr(n,d))+" de "+M(x)+". (tape une fraction)",(n*x)/ d,M(Fr(n,d)+" \\times "+x+" = "+Fr(n+" \\times "+x,d)+" = "+FrS(n*x,d))+".",{ctx:"non-entier",canon:fS((n*x)/ d),traps:[TR(n/(d*x),"On multiplie la fraction par "+x+", le dénominateur ne change pas."),TR((n*x)/(d*x),"Seul le numérateur est multiplié par "+x+".")]});};
const classe=()=>{const T=pk([24,28,30,32,36]),A=pk([[1,4],[1,3],[3,8],[1,6],[5,12],[2,9]].filter(([a,b])=>T%b===0)),B=pk([[1,4],[1,3],[1,6],[1,2],[3,10]].filter(([a,b])=>T%b===0&&a/ b+A[0]/ A[1]<1));
if(!A||!B)return null;const na=(T*A[0])/ A[1],nb=(T*B[0])/ B[1],v=T-na-nb;if(v<=0)return null;
return V("Dans une classe de "+T+" élèves, les "+M(Fr(A[0],A[1]))+" viennent à pied, les "+M(Fr(B[0],B[1]))+" en bus et les autres à vélo. Combien d'élèves viennent à vélo ?",v,"À pied : "+M(Fr(A[0],A[1])+" \\times "+T+" = "+na)+" ; en bus : "+M(Fr(B[0],B[1])+" \\times "+T+" = "+nb)+" ; à vélo : "+M(T+" - "+na+" - "+nb+" = "+v)+".","classe",[GR("À pied ?",na,M(na)+"."),GR("En bus ?",nb,M(nb)+".")],[TR(na+nb,"On demande ceux qui viennent à vélo."),TR(T-na,"Enlève aussi ceux qui viennent en bus.")]);};
const deuxFois=()=>{const[a,b]=pk([[3,4],[2,3],[4,5],[5,6]]),[c,d]=pk([[1,2],[2,5],[1,3],[3,4]]),Q=b*d*ri(2,6),x=(Q*a)/ b,v=(x*c)/ d;
return V("Un club a "+Q+" membres. Les "+M(Fr(a,b))+" des membres font de la compétition, et les "+M(Fr(c,d))+" de ceux-ci sont des filles. Combien de filles font de la compétition ?",v,"En compétition : "+M(Fr(a,b)+" \\times "+Q+" = "+x)+" ; filles : "+M(Fr(c,d)+" \\times "+x+" = "+v)+".","deux-fois",[GR("Combien de membres en compétition ?",x,M(x)+".")],[TR((Q*c)/ d,"C'est une fraction des membres en compétition, pas de tout le club."),TR(x,"Ce sont tous les membres en compétition.")].filter((t)=>Number.isInteger(t.v)));};
add("fractout",1,[gen("fractout",1,"fraction-de"),trouMul(1),heure,grandeur,tiersQuart7]);
add("fractout",2,[gen("fractout",2,"gateau"),old("fractout",2,["erreur"]),nonEntier,trouMul(2)]);
add("fractout",3,[gen("fractout",3,"nombre-cherche"),classe,trouMul(2),deuxFois]);
T6.fractout=[["Fraction d'un nombre, d'une grandeur",["fraction-de","tiers-quart","grandeur","non-entier","erreur","deux-fois"]],["Égalités à trou multiplicatives (quotient)",["trou*"]],["Problèmes avec des fractions (durées, parts, effectifs)",["gateau","nombre-cherche","classe","heure"]]];
C6.fractout=["Fraction d'un nombre, b × … = a, fraction d'heure, fraction d'une grandeur","Parts restantes, erreur, fraction d'un entier non entière, égalité à trou","Retrouver le nombre, classe, égalité à trou, fraction d'une fraction de groupe"];


const gateau=()=>{const[a,b]=pk([[1,4],[1,3],[1,5],[2,5]]),[c,d]=pk([[1,6],[1,8],[1,10],[1,12],[1,4]].filter(([x,y])=>y!==b)),l=(b*d)/ gcd(b,d),u=(a*l)/ b+(c*l)/ d;if(u>=l)return null;const r=l-u;
return QN("Un gâteau est partagé en parts de tailles différentes. Léa prend "+M(Fr(a,b))+" du gâteau et Noé "+M(Fr(c,d))+" du gâteau. Quelle fraction du gâteau reste-t-il ? (tape la fraction simplifiée)",r/ l,M(Fr(a,b)+" + "+Fr(c,d)+" = "+Fr((a*l)/ b,l)+" + "+Fr((c*l)/ d,l)+" = "+Fr(u,l))+" ; il reste "+M("1 - "+Fr(u,l)+" = "+FrS(r,l))+".",{ctx:"gateau",canon:fS(r/ l),guide:[GR("Fraction mangée (tape la fraction) ?",u/ l,M(FrS(u,l))+".")],traps:[TR(u/ l,"C'est la part mangée ; on demande ce qui reste."),TR((a+c)/(b+d),"On n'additionne pas les dénominateurs.")]});};
const quelc=()=>{const[a,b]=pk([[5,4],[7,2],[2,3],[3,4],[5,6],[4,3]]),[c,d]=pk([[2,3],[3,5],[1,4],[2,5],[1,6]].filter(([x,y])=>y!==b&&b%y&&y%b)),s=R.rand()<0.5&&a/ b>c/ d?-1:1,l=b*d,n=a*d+s*c*b;
return QN("Calcule et donne le résultat sous forme d'une fraction simplifiée : "+M(Fr(a,b)+(s>0?" + ":" - ")+Fr(c,d)),n/ l,M(Fr(a,b)+(s>0?" + ":" - ")+Fr(c,d)+" = "+Fr(a*d,l)+(s>0?" + ":" - ")+Fr(c*b,l)+" = "+Fr(n,l)+(gcd(n,l)>1?" = "+FrS(n,l):""))+".",{ctx:"quelconques",canon:fS(n/ l),guide:[GR("Dénominateur commun (produit des dénominateurs) ?",l,M(l)+".")],traps:[TR((a+s*c)/(b+d),"On n'additionne pas les dénominateurs.")].filter((t)=>t.v>0)});};
const mixteAdd=()=>{const e=ri(1,3),[a,b]=pk([[3,4],[1,2],[2,3],[1,4]]),[c,d]=pk([[5,6],[3,8],[1,3],[5,12]].filter(([x,y])=>y!==b)),l=(b*d)/ gcd(b,d),n=e*l+(a*l)/ b-(c*l)/ d;if(n<=0)return null;
return QN("Calcule : "+M(e+" + "+Fr(a,b)+" - "+Fr(c,d))+" (fraction simplifiée)",n/ l,"Au dénominateur "+M(l)+" : "+M(Fr(e*l,l)+" + "+Fr((a*l)/ b,l)+" - "+Fr((c*l)/ d,l)+" = "+FrS(n,l))+".",{ctx:"mixte",canon:fS(n/ l),traps:[TR(e+(a*l)/ b/ l-(c*l)/ d/ l+1,"Vérifie l'entier écrit en fraction.")]});};
add("fracadd",1,[old("fracadd",1,["meme"]),old("fracadd",1,["multiple"]),old("fracadd",1,["entier"]),old("fracadd",1,["fete","reservoir","trajet"])]);
add("fracadd",2,[old("fracadd",2,["trois"]),old("fracadd",2,["erreur"]),quelc,old("fracadd",2,["jardin","budget","pied"])]);
add("fracadd",3,[old("fracadd",3,["manquant"]),gateau,quelc,mixteAdd]);
T6.fracadd=[["Même dénominateur ; avec un entier",["meme","entier","erreur","mixte"]],["Dénominateurs différents (multiples, cas simples)",["multiple","trois","quelconques","manquant"]],["Problèmes (partage, ce qui reste)",["fete","reservoir","trajet","jardin","budget","pied","gateau"]]];
C6.fracadd=["Même dénominateur, dénominateurs multiples, entier moins fraction, problème","Trois fractions, erreur, dénominateurs quelconques, problème","Fraction manquante, gâteau, dénominateurs quelconques, entier + fractions"];


const choose=(q,opts,sol,ctx)=>{const k=opts.findIndex((x)=>x[1])+1;
const x=QN(q+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",{ctx,canon:String(k),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]||"Relis la situation."))).filter(Boolean)});
return Object.assign(x,{choix:opts.length,shownOk:true});};
const sh=(a)=>a.map((x)=>[R.rand(),x]).sort((p,q)=>p[0]-q[0]).map((x)=>x[1]);


const divPosee=(lv)=>()=>{const d=ri(3,9),q=lv===1?ri(11,99)/ 10:lv===2?ri(1001,1999)/ 2:ri(10001,39999)/ 100;const a=r6(q*d);if(lv===2&&Number.isInteger(q))return null;if(lv===3&&Number.isInteger(r6(q*10)))return null;if(String(a).split(".")[1]&&String(a).split(".")[1].length>2)return null;
return V("Calcule sans calculatrice (division posée) : "+M(N(a)+" \\div "+d),q,"On pose la division : "+M(N(a)+" \\div "+d+" = "+N(q))+". Vérification : "+M(N(q)+" \\times "+d+" = "+N(a))+".",lv===1?"calcul":lv===2?"division-posee":"posee3",[GR("Ordre de grandeur : "+M(N(a)+" \\div "+d)+" est proche de ? (arrondis à l'unité)",Math.round(a/ d),M(Math.round(a/ d))+".",1.01)],[TR(r6(q*10),"Place bien la virgule : vérifie avec l'ordre de grandeur."),TR(r6(q/ 10),"Place bien la virgule.")]);};
const entParEnt=()=>{const[a,b]=pk([[7,8],[3,4],[9,4],[5,8],[3,8],[7,4],[11,8],[1,8],[13,4],[9,8]]);
return V("Calcule le quotient exact "+M(a+" \\div "+b)+" (nombre décimal).",a/ b,M(a+" \\div "+b+" = "+Fr(a,b)+" = "+N(a/ b))+".","entier-par-entier",[],[TR(r6(b/ a),"C'est "+a+" ÷ "+b+", pas l'inverse."),TR(Math.floor(a/ b),"La division continue après la virgule.")]);};
const div1000=()=>{const x=ri(1001,99999)/ 10,k=pk([10,100,1000]),v=r6(x/ k);
return V("Calcule : "+M(N(x)+" \\div "+N(k)),v,"Diviser par "+M(N(k))+" : chaque chiffre prend une valeur "+N(k)+" fois plus petite : "+M(N(v))+".","div1000",[],[TR(r6(x*k),"Diviser rend le nombre plus petit."),TR(r6(v/ 10),"Compte les zéros de "+k+".")]);};
const prixUnite=()=>{const n=pk([4,5,6,8]),u=ri(25,189)/ 100,t=r6(n*u);if(String(t).split(".")[1]&&String(t).split(".")[1].length>2)return null;
return V("Un lot de "+n+" yaourts coûte "+M(N(t))+" €. Quel est le prix d'un yaourt (en €) ?",u,M(N(t)+" \\div "+n+" = "+N(u))+" €.","prix-unite",[],[TR(r6(t*n),"Prix d'UN yaourt : on divise."),TR(r6(t-n),"On partage : division.")]);};
const combienFois=()=>{const x=ri(12,99)/ 10,k=pk([[0.1,"0{,}1",10],[0.01,"0{,}01",100]]),v=Math.round(x*k[2]);
return V("Combien de fois "+M(k[1])+" y a-t-il dans "+M(N(x))+" ?",v,"Dans 1 il y a "+k[2]+" fois "+M(k[1])+", donc dans "+M(N(x))+" il y en a "+M(N(x)+" \\times "+k[2]+" = "+v)+".","combien-fois",[],[TR(r6(x*k[0]),"On cherche un NOMBRE de fois : le résultat est plus grand que "+N(x).replace("{,}",",")+"."),TR(Math.round(x*k[2]/ 10),"Combien de "+k[1].replace("{,}",",")+" dans 1 ?")]);};
const partage2=()=>{const n=ri(3,6),a=ri(30,90),b=ri(105,995)/ 100,t=r6(a+b);if(!Number.isInteger(r6(t*100/ n)))return null;const v=r6(t/ n);
return V(n+" amis partagent équitablement une addition : "+a+" € de pizzas et "+M(N(b))+" € de boissons. Combien paie chacun (en €) ?",v,"Total : "+M(a+" + "+N(b)+" = "+N(t))+" € ; part de chacun : "+M(N(t)+" \\div "+n+" = "+N(v))+" €.","partage2",[GR("Total (€) ?",t,M(N(t))+" €.")],[TR(r6(a/ n+b),"Les boissons aussi sont partagées."),TR(t,"C'est le total ; chacun paie une part.")]);};
add("decdiv",1,[divPosee(1),old("decdiv",1,["puissance10"]),old("decdiv",1,["cadeau","dépense","facture"]),prixUnite]);
add("decdiv",2,[divPosee(2),entParEnt,div1000,old("decdiv",2,["verres"]),prixUnite]);
add("decdiv",3,[divPosee(3),combienFois,partage2,entParEnt]);
T6.decdiv=[["Division posée (décimal ÷ entier inférieur à 10, quotient décimal)",["calcul","division-posee","posee3","entier-par-entier"]],["Diviser par 10, 100, 1 000 ; combien de fois 0,1",["puissance10","div1000","combien-fois"]],["Problèmes de partage",["cadeau","dépense","facture","verres","prix-unite","partage2"]]];
C6.decdiv=["Division posée, diviser par 10 ou 100, partage, prix d'une unité","Quotient décimal, a ÷ b exact, ÷ 1 000, verres, prix d'une unité","Division posée au centième, combien de fois 0,1, partage en deux étapes, a ÷ b"];


const PCTS=[[10,1,10],[25,1,4],[50,1,2],[75,3,4],[20,1,5]];
const applique=(lv)=>()=>{if(lv===1){const[p]=pk(PCTS),c=pk([40,60,80,120,200,360]);const v=(p*c)/ 100;if(!Number.isInteger(v))return null;
return V("Calcule "+M(p+"\\,\\%")+" de "+M(c)+" €.",v,M(p+"\\,\\% = "+Fr(p,100))+" ; "+M(Fr(p,100)+" \\times "+c+" = "+v)+" €.","applique",[],[TR(c-v,"C'est ce qui reste ; on demande le pourcentage de "+c+"."),TR(p,"On applique le pourcentage à "+c+".")]);}
const p=pk([5,15,30,35,45,60,12]),c=pk([20,40,60,80,120,140,300,250]),v=r6((p*c)/ 100);
return V("Calcule "+M(p+"\\,\\%")+" de "+M(c)+" €.",v,M(Fr(p,100)+" \\times "+c+" = "+N(v))+" € ("+M("10\\,\\%")+" de "+c+" = "+N(c/ 10)+").","applique2",[GR("Combien font "+M("10\\,\\%")+" de "+c+" ?",c/ 10,M(N(c/ 10))+".")],[TR(r6(c-v),"On demande le pourcentage, pas ce qui reste.")]);};
const fracPct=()=>{const[p,n,d]=pk(PCTS);
return V("Quel pourcentage représente la fraction "+M(Fr(n,d))+" ? (donne seulement le nombre)",p,M(Fr(n,d)+" = "+Fr(p,100)+" = "+p+"\\,\\%")+".","frac-pct",[],[TR(d,"\\(a\\,\\% = \\frac{a}{100}\\) : écris la fraction sur 100."),TR(n*10,"Écris la fraction avec le dénominateur 100.")]);};
const boules=()=>{const b=ri(1,9),t=pk([10,20,25,50]),nn=t-b;if(nn<=0)return null;const v=(b*100)/ t;
return V("Un sac contient "+b+" boules blanches et "+nn+" boules noires. Quel est le pourcentage de boules blanches ? (donne seulement le nombre)",v,"Proportion : "+M(Fr(b,t)+" = "+Fr(v,100))+", soit "+M(v+"\\,\\%")+".","boules",[GR("Nombre total de boules ?",t,M(t)+".")],[TR((b*100)/ nn,"On divise par le nombre TOTAL de boules ("+t+")."),TR(b,"Il faut rapporter au total.")]);};
const demiPension=()=>{const T=pk([200,300,400,500,600,800]),p=pk([15,20,30,35,40,45,60,65]),n=(T*p)/ 100;if(!Number.isInteger(n))return null;
return V("Un collège de "+M(N(T))+" élèves compte "+M(n)+" demi-pensionnaires. Quel pourcentage des élèves cela représente-t-il ? (donne seulement le nombre)",p,M(Fr(n,N(T))+" = "+Fr(p,100))+" (on divise numérateur et dénominateur par "+T/ 100+") : "+M(p+"\\,\\%")+".","demi-pension",[],[TR(n,"C'est un nombre d'élèves ; on demande le pourcentage."),TR(Math.round((T/ n)*100)/ 100,"Proportion = partie ÷ tout.")]);};
const glucides=()=>{const p=pk([12,24,36,42,58,64,8]),m=pk([200,50,150,300,250]),v=r6((p*m)/ 100);
return V("Un aliment contient "+M(p+"\\,\\%")+" de glucides. Quelle masse de glucides y a-t-il dans "+m+" g de cet aliment (en g) ?",v,"Pour 100 g, il y a "+p+" g de glucides ; pour "+m+" g : "+M(p+" \\times "+N(m/ 100)+" = "+N(v))+" g.","glucides",[GR("Glucides dans 100 g ?",p,M(p)+" g.")],[TR(p,"C'est pour 100 g ; ici on en a "+m+" g."),TR(r6(m-v),"On demande la masse de glucides.")]);};
const decPct=()=>{const p=ri(2,99),x=p/ 100,k=R.rand()<0.5;
return V(k?"Écris "+M(N(x))+" sous forme de pourcentage. (donne seulement le nombre)":"Écris "+M(p+"\\,\\%")+" sous forme d'un nombre décimal.",k?p:x,k?M(N(x)+" = "+Fr(p,100)+" = "+p+"\\,\\%")+".":M(p+"\\,\\% = "+Fr(p,100)+" = "+N(x))+".","dec-pct",[],[TR(k?x*10:p/ 10,"\\(a\\,\\% = \\frac{a}{100}\\) : deux rangs."),TR(k?x:p,"\\(a\\,\\% = \\frac{a}{100}\\).")]);};
const classePct=()=>{const t=pk([20,25,50]),n=ri(3,t-3),v=(n*100)/ t;
return V("Dans une classe de "+t+" élèves, "+n+" portent des lunettes. Quel pourcentage de la classe cela représente-t-il ? (donne seulement le nombre)",v,M(Fr(n,t)+" = "+Fr(v,100))+" : "+M(N(v)+"\\,\\%")+".","classe-pct",[GR("Par combien multiplier "+t+" pour obtenir 100 ?",100/ t,M(100/ t)+".")],[TR(n,"Il faut rapporter à 100."),TR(t-n,"Ce sont ceux qui n'en portent pas.")]);};
const restePct=()=>{const T=pk([200,300,400,500]),a=pk([35,40,45,25]),b=pk([10,15,20]),v=(T*(100-a-b))/ 100;
return V("Dans un collège de "+T+" élèves, "+M(a+"\\,\\%")+" mangent à la cantine tous les jours, "+M(b+"\\,\\%")+" certains jours et les autres jamais. Combien d'élèves ne mangent jamais à la cantine ?",v,"Jamais : "+M("100\\,\\% - "+a+"\\,\\% - "+b+"\\,\\% = "+(100-a-b)+"\\,\\%")+" ; "+M(Fr(100-a-b,100)+" \\times "+T+" = "+v)+" élèves.","reste",[GR("Quel pourcentage ne mange jamais à la cantine ?",100-a-b,M((100-a-b)+"\\,\\%")+".")],[TR(100-a-b,"C'est un pourcentage ; on demande un nombre d'élèves."),TR((T*(a+b))/ 100,"Ce sont ceux qui mangent à la cantine.")]);};
const comparerPct=()=>{const A=pk([[120,300],[90,200],[60,150],[140,400],[45,100],[36,80]]),B=pk([[70,200],[80,250],[33,50],[27,60],[150,500],[56,140]]),pa=(A[0]*100)/ A[1],pb=(B[0]*100)/ B[1];if(pa===pb||!Number.isInteger(pa)||!Number.isInteger(pb))return null;
return V("Au collège A, "+A[0]+" élèves sur "+A[1]+" font du sport en club ; au collège B, "+B[0]+" sur "+B[1]+". Quel est le plus grand de ces deux pourcentages ? (donne seulement le nombre)",Math.max(pa,pb),"A : "+M(Fr(A[0],A[1])+" = "+pa+"\\,\\%")+" ; B : "+M(Fr(B[0],B[1])+" = "+pb+"\\,\\%")+". Le plus grand : "+M(Math.max(pa,pb)+"\\,\\%")+".","comparer-pct",[GR("Pourcentage du collège A ?",pa,M(pa+"\\,\\%")+".")],[TR(Math.min(pa,pb),"On demande le PLUS GRAND."),TR(Math.max(A[0],B[0]),"Compare des pourcentages, pas des effectifs.")]);};
const remiseMontant=()=>{const c=pk([40,60,80,120,150,90]),p=pk([10,15,20,25,30]),v=r6((p*c)/ 100);
return V("Un jeu coûte "+c+" €. Le magasin fait une remise de "+M(p+"\\,\\%")+". Quel est le prix après la remise (en €) ?",r6(c-v),"Remise : "+M(Fr(p,100)+" \\times "+c+" = "+N(v))+" € ; prix : "+M(c+" - "+N(v)+" = "+N(r6(c-v)))+" €.","remise-montant",[GR("Montant de la remise (€) ?",v,M(N(v))+" €.")],[TR(v,"C'est le montant de la remise ; on demande le prix payé."),TR(c-p,p+" % n'est pas "+p+" €.")]);};
add("pct",1,[gen("pct",1,"pour100"),applique(1),fracPct,boules]);
add("pct",2,[glucides,demiPension,applique(2),classePct,decPct]);
const ecritures=()=>{const L=sh([[ri(51,69),"p"],[pk([3,7,11,13]),"f20"],[ri(51,69),"d"]]),vals=L.map(([x,t])=>(t==="f20"?x*5:x));if(new Set(vals).size<3)return null;const T=L.map(([x,t])=>(t==="p"?M(x+"\\,\\%"):t==="d"?M(N(x/ 100)):M(Fr(x,20)))),mx=Math.max(...vals);
return V("Quel est le plus grand de ces nombres : "+T.join(" ; ")+" ? Donne-le sous forme de pourcentage (seulement le nombre).",mx,"En pourcentage : "+vals.map((v)=>M(v+"\\,\\%")).join(" ; ")+" ("+M(Fr(1,20)+" = "+Fr(5,100))+").","ecritures",[],[TR(Math.min(...vals),"On demande le PLUS GRAND."),TR(Math.max(...L.map(([x])=>x)),"Écris d'abord chaque nombre en pourcentage.")]);};
add("pct",3,[restePct,comparerPct,remiseMontant,glucides,ecritures]);
T6.pct=[["Appliquer un pourcentage (a % de c)",["pour100","applique*","glucides","reste","remise-montant"]],["Exprimer une proportion en pourcentage",["boules","demi-pension","classe-pct","comparer-pct"]],["Écritures d'un pourcentage (fraction, décimal)",["frac-pct","dec-pct","ecritures"]]];
C6.pct=["Pourcentage d'une grandeur, 25 % de 80, fraction en pourcentage, proportion de boules","Glucides pour 100 g, demi-pensionnaires, 15 % de 60, proportion d'une classe, écritures","Ce qui reste, comparer deux proportions, prix après remise, glucides"];


const linMult=()=>{const n=pk([5,10,4]),p=ri(12,48),k=pk([2,3,4]),v=p*k;
return V("Si "+n+" objets identiques coûtent "+p+" €, combien coûtent "+n*k+" de ces objets (en €) ?",v,M(n*k)+" objets, c'est "+k+" fois plus : "+M(p+" \\times "+k+" = "+v)+" €.","lin-mult",[],[TR(p+n*(k-1),"Le prix est multiplié par "+k+".")]);};
const linAdd=()=>{const a=pk([2,3,4]),b=a+pk([1,2,3]),u=ri(12,45)/ 10,pa=r6(a*u),pb=r6(b*u);
return V(a+" kg de pommes coûtent "+M(N(pa))+" € et "+b+" kg coûtent "+M(N(pb))+" €. Combien coûtent "+(a+b)+" kg (en €) ?",r6(pa+pb),M((a+b)+" = "+a+" + "+b)+" : "+M(N(pa)+" + "+N(pb)+" = "+N(r6(pa+pb)))+" €.","lin-add",[],[TR(r6(pa*pb),"On ADDITIONNE les prix quand on additionne les masses.")]);};
const linMoitie=()=>{const n=pk([10,20,4,6]),p=pk([22,36,18,14,30]),m=n+n/ 2,v=r6((p*m)/ n);
return V("Si "+n+" objets identiques coûtent "+p+" €, combien coûtent "+m+" de ces objets (en €) ?",v,M(m+" = "+n+" + "+n/ 2)+" : "+M(p+" + "+N(p/ 2)+" = "+N(v))+" €.","lin-moitie",[GR("Prix de "+n/ 2+" objets ?",p/ 2,M(N(p/ 2))+" €.")],[TR(p+n/ 2,"Ajoute le prix de "+n/ 2+" objets (la moitié).")]);};
const pdt=()=>{const m=pk([2.5,2,1.5]),p=pk([5,4,3,6]),k=pk([5,4,3]),M2=r6(m*k),v=r6(p*k+p/ 2*0);return V("Un cultivateur vend des pommes de terre au poids : "+M(N(m))+" kg coûtent "+p+" €. Combien coûtent "+M(N(M2))+" kg (en €) ?",r6(p*k),M(N(M2)+" = "+k+" \\times "+N(m))+" : "+M(k+" \\times "+p+" = "+p*k)+" €.","pdt",[],[TR(r6(p*M2),"Ce n'est pas le prix d'un kilo : "+N(m).replace("{,}",",")+" kg coûtent "+p+" €.")]);};
const inverseProp=()=>{const m=pk([2.5,2,1.5]),p=pk([5,4,3,6]),k=pk([3,4,6]);
return V(M(N(m))+" kg de pommes de terre coûtent "+p+" €. Quelle masse de pommes de terre peut-on acheter avec "+p*k+" € (en kg) ?",r6(m*k),M(p*k+" = "+k+" \\times "+p)+" : on achète "+M(k+" \\times "+N(m)+" = "+N(r6(m*k)))+" kg.","inverse",[],[TR(r6((p*k)/ m),"On cherche une masse : "+k+" fois "+N(m).replace("{,}",",")+" kg.")]);};
const pommes35=()=>{const m=5,p=pk([10.5,12,9.5,8.5]),x=pk([3.5,2.5,1.5,4.5]),v=r6((p/ m)*x);
return V("Des pommes sont vendues au poids : "+m+" kg coûtent "+M(N(p))+" €. Quel est le prix de "+M(N(x))+" kg (en €) ?",v,"Prix d'un kilo : "+M(N(p)+" \\div 5 = "+N(r6(p/ 5)))+" € ; "+M(N(x)+" \\times "+N(r6(p/ 5))+" = "+N(v))+" €.","pommes35",[GR("Prix d'un kilo (€) ?",r6(p/ 5),M(N(r6(p/ 5)))+" €.")],[TR(r6(p*x),"Ce n'est pas le prix d'un kilo : "+m+" kg coûtent "+N(p).replace("{,}",",")+" €."),TR(r6(p/ m),"C'est le prix d'un kilo.")]);};
const SIT=[["Un paquet de gâteaux coûte 1,20 € ; le magasin vend un lot de 4 paquets à 4 €.",false,"Avec la promotion, le prix n'est plus proportionnel."],["Des marches mesurent toutes 18 cm de haut ; on gravit plusieurs marches.",true],["La taille d'un enfant selon son âge.",false,"On ne grandit pas d'autant chaque année."],["Le prix de l'essence selon le nombre de litres (même prix au litre).",true],["Le prix d'une course de taxi avec une prise en charge fixe, selon la distance.",false,"La prise en charge fixe empêche la proportionnalité."],["Le nombre de feuilles imprimées selon la durée (20 pages par minute).",true],["Le nombre de voitures au péage entre 7 h et 7 h 15, puis entre 12 h et 12 h 30.",false,"Le trafic change selon l'heure."],["Le périmètre d'un carré selon la longueur de son côté.",true],["L'aire d'un carré selon la longueur de son côté.",false,"Côté doublé : aire quadruplée."]];
const modele=()=>{const ok=pk(SIT.filter((s)=>s[1])),no=sh(SIT.filter((s)=>!s[1])).slice(0,2);
return choose("Laquelle de ces situations relève de la proportionnalité ?",sh([[ok[0],true]].concat(no.map((s)=>[s[0],false,s[2]]))),"« "+ok[0]+" » : les grandeurs sont proportionnelles.","modele");};
const modeleNon=()=>{const no=pk(SIT.filter((s)=>!s[1])),ok=sh(SIT.filter((s)=>s[1])).slice(0,2);
return choose("Laquelle de ces situations NE relève PAS de la proportionnalité ?",sh([[no[0],true]].concat(ok.map((s)=>[s[0],false,"Cette situation est proportionnelle."]))),no[2],"modele2");};

const unite7=()=>{const[o,un1]=pk([["stylos","un seul stylo"],["croissants","un seul croissant"],["cahiers","un seul cahier"],["gommes","une seule gomme"],["baguettes","une seule baguette"]]),n=pk([2,4,5,10]),pu=pk([0.6,0.8,1.2,1.5,2.5,3.5,0.9,1.1]),T=r6(n*pu);
return V(n+" "+o+" identiques coûtent "+M(N(T)+U("€"))+". Combien coûte "+un1+" (en €) ?",pu,M(N(T)+" \\div "+n+" = "+N(pu))+" : "+un1+" coûte "+M(N(pu)+U("€"))+".","unite-prix",[],
[TR(r6(T*n),"On cherche le prix d'UN objet : on divise le prix total par le nombre d'objets."),TR(r6(T-n),"On divise le prix par le nombre d'objets, on ne soustrait pas.")]);};
const recette7=()=>{const[ing,q,u]=pk([["farine",300,"g"],["lait",50,"cL"],["sucre",120,"g"],["beurre",80,"g"],["chocolat",200,"g"]]),p=pk([4,6,8]),p2=pk(p===4?[2,6,10,12]:p===6?[3,9,12,2]:[2,4,12,6]),v=(q*p2)/ p;if(v%1)return null;
return V("Pour une recette prévue pour "+p+" personnes, il faut "+M(q+U(u))+" de "+ing+". Quelle quantité de "+ing+" faut-il pour "+p2+" personnes (en "+u+") ?",v,
"La quantité est proportionnelle au nombre de personnes : "+M(q+" \\div "+p+" \\times "+p2+" = "+N(v))+" "+u+".","recette",[],
[TR(q+(p2-p),"Ajouter des personnes ne revient pas à ajouter autant de "+u+" : la quantité est proportionnelle au nombre de personnes."),TR(q*p2,"Il faut "+q+" "+u+" pour "+p+" personnes, pas pour une seule.")].filter((t)=>t.v!==v));};
const coteReg7=()=>{const[fig,k]=pk([["triangle équilatéral",3],["losange",4],["carré",4],["hexagone régulier",6],["pentagone régulier",5]]),c=ri(3,18)+pk([0,0,0.5]),P=r6(k*c);
return V("Un "+fig+" a un périmètre de "+M(N(P)+U("cm"))+". Combien mesure un de ses côtés (en cm) ?",c,"Le "+fig+" a "+k+" côtés de même longueur : "+M(N(P)+" \\div "+k+" = "+N(c))+" cm.","cote-regulier",[],
[TR(r6(P*k),"On cherche un côté : on divise le périmètre par le nombre de côtés."),TR(r6(P/(k===3?4:3)),"Compte bien les côtés : un "+fig+" en a "+k+".")].filter((t)=>t.v!==c));};
const cmpLong7=()=>{const v1=ri(90,160),v2=v1+pk([-15,-8,6,12]),v3=v1+pk([-5,3,9,20]);if(new Set([v1,v2,v3]).size<3)return null;
const L=[[M(N(r6(v1/ 100))+U("m")),v1],[M(N(v2)+U("cm")),v2],[M(N(v3*10)+U("mm")),v3]],mx=Math.max(v1,v2,v3);
return choose("Laquelle de ces longueurs est la plus grande ?",sh(L.map(([t,v])=>[t,v===mx,"Convertis les trois longueurs dans la même unité (en cm, par exemple) avant de comparer."])),
"En cm : "+M(N(r6(v1/ 100))+U("m")+" = "+v1+U("cm"))+", "+M(N(v2)+U("cm"))+" et "+M(N(v3*10)+U("mm")+" = "+v3+U("cm"))+" : la plus grande mesure "+mx+" cm.","comparer-longueurs");};

const comp1_7=()=>{const d=pk([10,100]),a=ri(1,d-1);if(a%10===0&&d===100)return null;const x=r6(a/ d),v=r6(1-x);
return V("Combien faut-il ajouter à "+M(N(x))+" pour obtenir "+M(1)+" ?",v,M(N(x)+" + "+N(v)+" = 1")+" : on complète les "+(d===10?"dixièmes jusqu'à 10 dixièmes":"centièmes jusqu'à 100 centièmes")+".","complement-1",[],
[TR(r6((d===100?100:10)-a),"Le complément à 1 d'un nombre décimal est lui aussi plus petit que 1."),TR(d===100&&a%10?r6(1.1-x):-1,"Attention à la retenue : vérifie que la somme fait exactement 1.")].filter((t)=>t.v!==v&&t.v>0));};
const fois5_7=()=>{const n=2*ri(11,99),v=n*5;
return V("Calcule mentalement "+M(n+" \\times 5")+".",v,"Multiplier par 5, c'est multiplier par 10 puis diviser par 2 : "+M(n+" \\times 10 = "+N(n*10))+", puis "+M(N(n*10)+" \\div 2 = "+N(v))+".","astuce-5",
[GR(M(n+" \\times 10")+" = ?",n*10,M(N(n*10))+".")],[TR(n*10,"Tu as multiplié par 10 : il reste à diviser par 2."),TR(n/ 2,"× 5, c'est × 10 puis ÷ 2.")]);};
const pyrMul7=()=>{const b=[ri(2,5),ri(2,5),ri(2,5)],m=[b[0]*b[1],b[1]*b[2]],t=m[0]*m[1];
return V("Dans une pyramide de nombres, chaque brique est le PRODUIT des deux briques posées juste en dessous. La rangée du bas est "+b.map((x)=>M(x)).join(" ; ")+". Quel nombre est au sommet ?",t,
"Rangée du milieu : "+M(b[0]+" \\times "+b[1]+" = "+m[0])+" et "+M(b[1]+" \\times "+b[2]+" = "+m[1])+" ; sommet : "+M(m[0]+" \\times "+m[1]+" = "+N(t))+".","pyramide-mult",
[GR("Première brique du milieu : "+M(b[0]+" \\times "+b[1])+" = ?",m[0],M(m[0])+".")],[TR(m[0]+m[1],"Ici, on multiplie (pyramide multiplicative), on n'additionne pas."),TR(b[0]*b[1]*b[2],"Le nombre du milieu de la base compte deux fois.")].filter((x)=>x.v!==t));};


const SV6=(w,h,b,lab)=>'<svg class="fig" viewBox="0 0 '+w+" "+h+'" role="img" aria-label="'+lab+'">'+b+"</svg>";
const Ln6=(a,b,w=1.6,cls="f-line")=>'<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" class="'+cls+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const Tx6=(p,s,sz=14)=>'<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+sz*0.35).toFixed(1)+'" class="f-txt" text-anchor="middle" font-size="'+sz+'">'+s+"</text>";
const cadran6=(h,m)=>{const c=[110,105],r=86,P=(ang,d)=>[c[0]+d*Math.sin((ang*Math.PI)/ 180),c[1]-d*Math.cos((ang*Math.PI)/ 180)];let b='<circle cx="110" cy="105" r="86" class="f-line" stroke-width="2.2"/>';
for(let i=0;i<60;i++)b+=Ln6(P(i*6,r-(i%5?5:10)),P(i*6,r),i%5?1:2);
for(let k=1;k<=12;k++)b+=Tx6(P(k*30,r-22),k,15);
b+=Ln6(c,P(((h%12)+m/ 60)*30,38),6)+Ln6(c,P(m*6,54),3)+'<circle cx="110" cy="105" r="4" class="f-dot"/>';
return SV6(220,210,b,"horloge à aiguilles");};
const sub6=(a,b)=>[a[0]-b[0],a[1]-b[1]],nrm6=(v)=>{const l=Math.hypot(v[0],v[1]);return[v[0]/ l,v[1]/ l];};
const ticks6=(P,Q,n)=>{const M0=[(P[0]+Q[0])/ 2,(P[1]+Q[1])/ 2],d=nrm6(sub6(Q,P)),o=[-d[1],d[0]];let b="";
for(let i=0;i<n;i++){const k=(i-(n-1)/ 2)*5,X=[M0[0]+k*d[0],M0[1]+k*d[1]];b+=Ln6([X[0]-7*o[0],X[1]-7*o[1]],[X[0]+7*o[0],X[1]+7*o[1]],1.8);}return b;};
const droit6=(V,P,Q)=>{const u=nrm6(sub6(P,V)),w=nrm6(sub6(Q,V)),s=12,A=[V[0]+s*u[0],V[1]+s*u[1]],B=[A[0]+s*w[0],A[1]+s*w[1]],C=[V[0]+s*w[0],V[1]+s*w[1]];
return'<polyline points="'+[A,B,C].map((p)=>p.map((v)=>v.toFixed(1)).join(",")).join(" ")+'" class="f-line" stroke-width="1.4" fill="none"/>';};

const poly6=(pts,noms,tk,dr,lab)=>{const g=[pts.reduce((s,p)=>s+p[0],0)/ pts.length,pts.reduce((s,p)=>s+p[1],0)/ pts.length],n=pts.length;
let b='<polygon points="'+pts.map((p)=>p.map((v)=>v.toFixed(1)).join(",")).join(" ")+'" class="f-line" stroke-width="1.8"/>';
pts.forEach((p,i)=>{if(tk[i])b+=ticks6(p,pts[(i+1)%n],tk[i]);if(dr.includes(i))b+=droit6(p,pts[(i+n-1)%n],pts[(i+1)%n]);const d=nrm6(sub6(p,g));b+=Tx6([p[0]+15*d[0],p[1]+15*d[1]],noms[i],15);});
return'<svg class="fig" viewBox="-5 -10 310 235" role="img" aria-label="'+lab+'">'+b+"</svg>";};
const rot6=(pts,a)=>{const g=[150,105],c=Math.cos(a),s=Math.sin(a);return pts.map(([x,y])=>[g[0]+(x-g[0])*c-(y-g[1])*s,g[1]+(x-g[0])*s+(y-g[1])*c]);};


const MOTS={2:["le double","la moitié"],3:["le triple","le tiers"],4:["le quadruple","le quart"]};
const relMult=()=>{const k=pk([2,3,4]),b=ri(7,29),x=k*b,up=R.rand()<0.5,ok=MOTS[k][up?0:1];
const all=[2,3,4].flatMap((j)=>MOTS[j]),dis=sh(all.filter((w)=>w!==ok)).slice(0,3);
const q=choose("Complète : "+M(up?N(x):N(b))+" est … de "+M(up?N(b):N(x))+".",sh([[ok,true]].concat(dis.map((w)=>[w,false,up?"Calcule "+N(x)+" ÷ "+N(b)+" : c'est le nombre de fois que "+N(b)+" est contenu dans "+N(x)+".":N(b)+" est plus petit que "+N(x)+" : c'est une partie (moitié, tiers ou quart), et "+N(x)+" ÷ "+N(b)+" = "+k+"."]))),
M(N(x)+" = "+k+" \\times "+N(b))+" : "+(up?M(N(x))+" est "+ok+" de "+M(N(b)):M(N(b))+" est "+ok+" de "+M(N(x)))+".","relation-mult");
return Object.assign(q,{guide:[GR("Combien de fois "+M(N(b))+" est-il contenu dans "+M(N(x))+" ?",k,M(N(x)+" \\div "+N(b)+" = "+k)+".")]});};
const relInv=()=>{const k=pk([2,3,4]),up=R.rand()<0.5,n=up?ri(13,48):k*ri(9,31),v=up?n*1:n,w=MOTS[k][up?0:1];

const giv=up?k*n:n/ k,ans=up?n:n;if(!Number.isInteger(giv))return null;
return V(w.charAt(0).toUpperCase()+w.slice(1)+" d'un nombre vaut "+M(N(giv))+". Quel est ce nombre ?",ans,
up?"Le nombre multiplié par "+k+" donne "+N(giv)+" : "+M(N(giv)+" \\div "+k+" = "+N(ans))+".":"Le nombre est "+k+" fois plus grand que "+N(giv)+" : "+M(N(giv)+" \\times "+k+" = "+N(ans))+".","relation-inverse",
[GR("Le nombre cherché est-il plus grand (1) ou plus petit (0) que "+M(N(giv))+" ?",up?0:1,up?"Plus petit : "+w+" d'un nombre est plus grand que lui.":"Plus grand : "+w+" d'un nombre est une partie de ce nombre.")],
[TR(up?giv*k:giv/ k,up?N(giv)+" est "+w+" du nombre : on divise par "+k+".":N(giv)+" est "+w+" du nombre : on multiplie par "+k+".")].filter((t)=>Number.isInteger(t.v)));};
const relChaine=()=>{const[k1,k2]=sh([2,3,4]).slice(0,2),d1=R.rand()<0.5,d2=!d1,m=ri(3,12),n=m*k1*k2;
const op=(v,k,d)=>(d?v/ k:v*k),a=op(n,k2,d2),v=op(a,k1,d1),w1=MOTS[k1][d1?1:0],w2=MOTS[k2][d2?1:0];
if(!Number.isInteger(a)||!Number.isInteger(v)||v===n)return null;
return V("Quel nombre est "+w1+" "+(w2.startsWith("le ")?"du "+w2.slice(3):"de "+w2)+" de "+M(N(n))+" ?",v,
"D'abord "+w2+" de "+N(n)+" : "+M(N(n)+(d2?" \\div ":" \\times ")+k2+" = "+N(a))+" ; puis "+w1+" : "+M(N(a)+(d1?" \\div ":" \\times ")+k1+" = "+N(v))+".","relation-chaine",
[GR(w2.charAt(0).toUpperCase()+w2.slice(1)+" de "+M(N(n))+" ?",a,M(N(a))+"."),GR(w1.charAt(0).toUpperCase()+w1.slice(1)+" de "+M(N(a))+" ?",v,M(N(v))+".")],
[TR(a,"Ce n'est que la première étape : il reste à prendre "+w1+"."),TR(op(op(n,k2,!d2),k1,!d1),"Double, triple, quadruple : on multiplie ; moitié, tiers, quart : on divise.")].filter((t)=>t.v!==v&&Number.isInteger(t.v)));};
const FOIS=[["Tom a {b} cartes à collectionner. Léa en a {k} fois plus.","Combien de cartes Léa a-t-elle ?","cartes"],["Un piéton parcourt {b} m en une minute. Un cycliste roule {k} fois plus vite.","Quelle distance le cycliste parcourt-il en une minute (en m) ?","m"],
["Un cahier coûte {b} centimes. Un classeur coûte {k} fois plus cher.","Combien coûte le classeur (en centimes) ?","centimes"],["Une tour de bureaux mesure {b} m. Un immeuble voisin est {k} fois moins haut.","Quelle est la hauteur de l'immeuble (en m) ?","m"],
["Un scooter coûte {b} €. Un vélo coûte {k} fois moins cher.","Combien coûte le vélo (en €) ?","€"],["Une baleine bleue peut peser {b} kg. Un éléphant pèse environ {k} fois moins.","Combien pèse l'éléphant (en kg) ?","kg"]];
const foisPlus=(lv)=>()=>{const i=ri(0,FOIS.length-1),[t1,t2]=FOIS[i],moins=/moins/.test(t1),k=i===5?pk([20,25,30]):i===1?pk([3,4,5]):pk([3,4,5,6,8]);
const base=moins?k*pk(i===5?[4000,4500,5000]:i===4?[90,120,150,180,230]:[12,15,16,18,24]):pk(i===0?[23,37,46,58]:i===1?[70,75,80,85]:[85,95,120,135]);
if(lv===1){const v=moins?base/ k:base*k;
return V(t1.replace("{b}",N(base)).replace("{k}",k)+" "+t2,v,"« "+k+" fois "+(moins?"moins":"plus")+" » : on "+(moins?"divise":"multiplie")+" par "+k+" : "+M(N(base)+(moins?" \\div ":" \\times ")+k+" = "+N(v))+".",moins?"fois-moins":"fois-plus",
[GR("« "+k+" fois "+(moins?"moins":"plus")+" » : multiplier (1) ou diviser (2) par "+k+" ?",moins?2:1,moins?"Diviser.":"Multiplier.")],
[TR(moins?base*k:base/ k,"« "+k+" fois "+(moins?"moins":"plus")+" » : on "+(moins?"divise":"multiplie")+" par "+k+"."),TR(moins?base-k:base+k,"« "+k+" fois » : c'est une multiplication ou une division, pas une addition ou une soustraction.")].filter((t)=>Number.isInteger(t.v)&&t.v>0));}

if(lv===2){const kk2=pk([3,4,5,6,8]),small=moins?pk([90,120,150,180,230]):ri(12,48),big=kk2*small,k=kk2;const S=[["Léa a "+k+" fois plus de cartes que Tom. Léa en a "+N(big)+". Combien Tom en a-t-il ?",small],["Un vélo coûte "+k+" fois moins cher qu'un scooter. Le vélo coûte "+N(small)+" €. Combien coûte le scooter (en €) ?",big]][moins?1:0];
return V(S[0],S[1],moins?"Le scooter coûte "+k+" fois PLUS que le vélo : "+M(N(small)+" \\times "+k+" = "+N(big))+" €.":"Tom a "+k+" fois MOINS de cartes que Léa : "+M(N(big)+" \\div "+k+" = "+N(small))+".","fois-inverse",
[GR("Le nombre cherché est-il plus grand (1) ou plus petit (0) que "+M(N(moins?small:big))+" ?",moins?1:0,moins?"Plus grand : le vélo est le moins cher.":"Plus petit : Léa en a plus que Tom.")],
[TR(moins?small/ k:big*k,"Relis : on connaît "+(moins?"le prix le plus petit":"le plus grand nombre")+" ; le mot « "+(moins?"moins":"plus")+" » ne dit pas ici quelle opération faire.")].filter((t)=>Number.isInteger(t.v)));}
const[A,d,B,kk]=pk([["Paris–Marseille",775,"Paris–Orléans",6],["Lille–Nice",1150,"Lille–Reims",6],["Brest–Strasbourg",1060,"Brest–Rennes",4],["Bordeaux–Lille",800,"Bordeaux–La Rochelle",4]]),dd=Math.round(d/ kk/ 5)*5;
const q=choose("Le trajet "+A+" ("+M(N(d)+U("km"))+" environ) est à peu près "+kk+" fois plus long que le trajet "+B+". Quel calcul donne la longueur du trajet "+B+" ?",sh([[M(N(d)+" \\div "+kk),true],[M(N(d)+" \\times "+kk),false,"Le trajet "+B+" est le plus court : on divise."],[M(N(d)+" - "+kk),false,"« "+kk+" fois » : c'est une division, pas une soustraction."],[M(kk+" \\div "+N(d)),false,"On divise la longueur du grand trajet par "+kk+", pas l'inverse."]]),
"Le trajet "+B+" est "+kk+" fois plus court : "+M(N(d)+" \\div "+kk+" \\approx "+N(dd))+" km.","fois-calcul");
return Object.assign(q,{guide:[GR("Le trajet "+B+" est-il plus long (1) ou plus court (0) que le trajet "+A+" ?",0,"Plus court : c'est l'autre qui est "+kk+" fois plus long.")]});};

const un6=(...fs)=>()=>pk(fs)();
const HM=(h,m)=>h+" h "+(m<10?"0":"")+m;
const horlogeLire=()=>{const h=ri(1,11),m=pk([5,10,20,25,35,40,50,55]),H2=h===12?1:h+1,Hm=h===1?12:h-1;
const o=[[HM(h,m),true],[HM(m>=30?H2:Hm,m),false,"Lis la petite aiguille : elle a dépassé le "+h+(m>=30?" mais n'est pas encore sur le "+H2:"")+"."],[HM(h,m/ 5),false,"La grande aiguille sur le "+m/ 5+" indique "+m+" minutes (5 min par nombre)."],[HM(m/ 5,h*5%60),false,"La petite aiguille (courte) donne les heures, la grande (longue) les minutes."]];
if(new Set(o.map((x)=>x[0])).size<4)return null;
const q=choose("Quelle heure indique cette horloge (le matin) ?",sh(o),"La petite aiguille a dépassé le "+h+" : il est "+h+" h ; la grande aiguille est sur le "+m/ 5+" : "+m+" min. Il est "+HM(h,m)+".","horloge-lire");
return Object.assign(q,{fig:cadran6(h,m),guide:[GR("La grande aiguille pointe sur le "+m/ 5+". Combien de minutes cela fait-il ?",m,M(m/ 5+" \\times 5 = "+m)+" min.")]});};
const horlogeGrande=()=>{const h=ri(1,11),m=pk([10,15,20,25,35,40,45,50,55]),dig=R.rand()<0.5,H=dig?h+12:h;
return V((dig?"Un affichage digital indique "+H+":"+(m<10?"0":"")+m+". On règle une horloge à aiguilles sur la même heure.":"On veut qu'une horloge à aiguilles indique "+HM(h,m)+".")+" Sur quel nombre du cadran doit pointer la grande aiguille ?",m/ 5,
"La grande aiguille compte les minutes : 5 minutes par nombre. "+M(m+" \\div 5 = "+m/ 5)+" : elle pointe sur le "+m/ 5+".",dig?"horloge-digital":"horloge-grande",
[GR("Combien de minutes la grande aiguille compte-t-elle d'un nombre au suivant ?",5,"5 minutes.")],[TR(h,"C'est la petite aiguille qui indique les heures ; la grande indique les minutes."),TR(m,"Il y a 12 nombres sur le cadran : divise les minutes par 5.")].filter((t)=>t.v!==m/ 5&&t.v<=60));};
const horlogePetite=()=>{const h=ri(1,11),m=pk([0,10,15,20,40,45,50]),H2=h+1;
const o=[["exactement sur le "+h,m===0],["entre le "+h+" et le "+H2+", plus près du "+h,m>0&&m<30],["entre le "+h+" et le "+H2+", plus près du "+H2,m>30],["exactement sur le "+H2,false,"La petite aiguille n'arrive sur le "+H2+" qu'à "+H2+" h 00."]];
const q=choose("On règle une horloge à aiguilles sur "+HM(h,m)+". Où doit se trouver la petite aiguille ?",o.map((x)=>[x[0],x[1],x[2]||"La petite aiguille avance lentement : en "+m+" min, elle parcourt "+(m===0?"0":m+"/60")+" de l'écart entre deux nombres."]),
m===0?"À "+h+" h pile, la petite aiguille est exactement sur le "+h+".":"En une heure, la petite aiguille va du "+h+" au "+H2+". À "+HM(h,m)+", "+m+" minutes sont passées sur 60 : elle est "+(m<30?"plus près du "+h:"plus près du "+H2)+".","horloge-petite");
return Object.assign(q,{guide:[GR("Combien de minutes sont passées depuis "+h+" h ?",m,M(m)+" min.")]});};
const horlogeAngle=()=>{const h=ri(1,11),m=pk([0,30,30]),a=Math.abs(((h%12)+m/ 60)*30-m*6),v=Math.min(a,360-a);if(v===0||v===180&&m)return null;
return V("Quel angle (en degrés) forment les deux aiguilles de l'horloge à "+HM(h,m)+" ? (le plus petit des deux angles)",v,
"Entre deux nombres du cadran : "+M("360° \\div 12 = 30°")+". "+(m?"À "+HM(h,m)+", la grande aiguille est sur le 6 et la petite à mi-chemin entre le "+h+" et le "+(h+1)+" : ":"La petite aiguille est sur le "+h+", la grande sur le 12 : ")+M(N(v)+"°")+".","horloge-angle",
[GR("Angle (en degrés) entre deux nombres consécutifs du cadran ?",30,M("360 \\div 12 = 30")+"."),GR("Angle des aiguilles ?",v,M(N(v)+"°")+".")],[TR(360-v,"On demande le plus petit des deux angles."),TR(m?Math.abs(h-6)*30:h*5,m?"À la demie, la petite aiguille n'est plus sur le "+h+" : elle est à mi-chemin.":"Un nombre du cadran = 30°, pas 5°.")].filter((t)=>t.v!==v));};
const dureeUnites=(lv)=>()=>{const t=lv===1?pk([0,1,2]):pk([2,3,4]);
if(t===0){const k=ri(2,6);return V("Combien de minutes y a-t-il dans "+k+" heures ?",60*k,M("1\\ \\text{h} = 60\\ \\text{min}")+" : "+M(k+" \\times 60 = "+60*k)+" min.","unites-duree",[GR("Combien de minutes dans une heure ?",60,"60.")],[TR(100*k,"Une heure fait 60 minutes, pas 100.")]);}
if(t===1){const k=ri(2,5);return V("Combien d'heures y a-t-il dans "+k+" jours ?",24*k,M("1\\ \\text{jour} = 24\\ \\text{h}")+" : "+M(k+" \\times 24 = "+24*k)+" h.","unites-duree",[GR("Combien d'heures dans un jour ?",24,"24.")],[TR(12*k,"Un jour (jour et nuit) dure 24 heures."),TR(60*k,"Ici on compte des heures : 24 h par jour.")]);}
if(t===2){const k=pk([2,3]);return V("Combien d'heures y a-t-il dans "+k+" semaines ?",168*k,"Une semaine = 7 jours = "+M("7 \\times 24 = 168")+" h ; "+M(k+" \\times 168 = "+168*k)+" h.","unites-duree",[GR("Combien d'heures dans une semaine ?",168,M("7 \\times 24 = 168")+".")],[TR(7*k,"Ce sont des jours ; convertis-les en heures."),TR(24*k,"Une semaine compte 7 jours.")]);}
if(t===3){const k=ri(2,4);return V("Combien de secondes y a-t-il dans "+k+" heures ?",3600*k,M("1\\ \\text{h} = 60\\ \\text{min} = 60 \\times 60 = 3\\,600\\ \\text{s}")+" ; "+M(k+" \\times 3\\,600 = "+N(3600*k))+" s.","unites-duree",[GR("Combien de secondes dans une heure ?",3600,M("60 \\times 60 = 3\\,600")+".")],[TR(60*k,"Ça, ce sont des minutes ; une minute fait encore 60 secondes."),TR(100*k,"Les durées ne se comptent pas par 100.")]);}
const j=ri(2,4);return V("Combien de minutes y a-t-il dans "+j+" jours ?",1440*j,"Un jour = 24 h = "+M("24 \\times 60 = 1\\,440")+" min ; "+M(j+" \\times 1\\,440 = "+N(1440*j))+" min.","unites-duree",[GR("Combien de minutes dans un jour ?",1440,M("24 \\times 60 = 1\\,440")+".")],[TR(24*j,"Ce sont des heures : il faut encore multiplier par 60.")]);};
const anneeJours=(lv)=>()=>{const t=lv===2?pk([0,1,2]):pk([1,2,3]);
if(t===0){const s=ri(2,9),d=ri(1,9);return V("Combien d'années y a-t-il dans "+s+" siècles et "+d+" décennies ?",100*s+10*d,"Un siècle = 100 ans, une décennie = 10 ans : "+M(s+" \\times 100 + "+d+" \\times 10 = "+(100*s+10*d))+" ans.","siecle",[GR("Combien d'années dans "+s+" siècles ?",100*s,M(100*s)+".")],[TR(10*s+d,"Un siècle dure 100 ans, pas 10."),TR(100*s+d,"Une décennie dure 10 ans.")]);}
if(t===1){const k=ri(2,5);return V("Combien de siècles y a-t-il dans "+k+" millénaires et demi ?",10*k+5,"Un millénaire = 1 000 ans = 10 siècles ; un demi-millénaire = 5 siècles : "+M(k+" \\times 10 + 5 = "+(10*k+5))+" siècles.","millenaire",[GR("Combien de siècles dans un millénaire ?",10,"10 (1 000 ans = 10 × 100 ans).")],[TR(100*k+50,"On demande des siècles : 1 millénaire = 10 siècles (et non 100)."),TR(k*10,"N'oublie pas le demi-millénaire (5 siècles).")]);}
if(t===2){const y=pk([2027,2029,2030,2031]),bis=y+(4-(y%4))%4,n=bis-y+1;if(n<2||n>4)return null;return V("Combien de jours y a-t-il en tout dans les années "+y+" à "+bis+" ("+n+" années complètes) ? L'année "+bis+" est bissextile.",365*n+1,(n===2?"Une année":(n-1)+" années")+" de 365 jours et une année bissextile de 366 jours : "+M((n-1)+" \\times 365 + 366 = "+N(365*n+1))+" jours.","annee-jours",[GR("Combien de jours compte une année bissextile ?",366,"366 (29 février).")],[TR(365*n,"L'année bissextile compte un jour de plus (le 29 février)."),TR(366*n,"Seule l'année "+bis+" est bissextile.")]);}
const y=pk([2028,2032,2036]),[fin,L]=pk([["29 février",[31,29]],["31 mars",[31,29,31]],["30 avril",[31,29,31,30]]]),v=L.reduce((a,b)=>a+b,0);
return V("L'année "+y+" est bissextile. Combien de jours y a-t-il du 1er janvier au "+fin+" "+y+" (inclus) ?",v,"Janvier (31 jours) + février (29 jours, année bissextile)"+(L.length>2?" + mars (31 jours)":"")+(L.length>3?" + avril (30 jours)":"")+" = "+M(L.join(" + ")+" = "+v)+" jours.","annee-bissextile",[GR("Combien de jours compte février une année bissextile ?",29,"29.")],[TR(v-1,"L'année est bissextile : février compte 29 jours."),TR(v+2,"Février n'a jamais 31 jours.")]);};
const quartHeure=(lv)=>()=>{const t=lv===1?pk([0,1]):pk([0,1,2]);
if(t===0){const[txt,v,s]=pk([["une demi-heure et un quart d'heure",45,"30 + 15"],["trois quarts d'heure et une demi-heure",75,"45 + 30"],["deux heures et quart",135,"120 + 15"],["une heure et trois quarts",105,"60 + 45"],["trois quarts d'heure et un quart d'heure",60,"45 + 15"]]);
return V("Combien de minutes font "+txt+" ?",v,"Demi-heure = 30 min, quart d'heure = 15 min, trois quarts d'heure = 45 min : "+M(s+" = "+v)+" min.","quart-heure",[GR("Combien de minutes dans un quart d'heure ?",15,"15 (60 ÷ 4).")],[TR(v===45?55:v+10,"Un quart d'heure = 15 min, pas 25 ; une demi-heure = 30 min.")]);}
if(t===1){const h=ri(8,17),m=pk([10,20,25,40]),[w,d]=pk([["un quart d'heure",15],["trois quarts d'heure",45],["une demi-heure",30],["une heure et quart",75]]),tot=h*60+m+d,H=Math.floor(tot/ 60),Mi=tot%60;
return V("Un cours commence à "+HM(h,m)+" et dure "+w+". À quelle heure se termine-t-il ? Donne les minutes de l'heure de fin (il se termine à "+H+" h …).",Mi,HM(h,m)+" + "+d+" min = "+HM(H,Mi)+".","quart-heure-fin",[GR(w.charAt(0).toUpperCase()+w.slice(1)+", c'est combien de minutes ?",d,M(d)+" min.")],[TR((m+25)%60,"Un quart d'heure = 15 min, trois quarts d'heure = 45 min.")].filter((t)=>t.v!==Mi));}
const k=pk([3,5,6,7]);return V("Une séance de sport compte "+k+" exercices de trois quarts d'heure chacun. Combien de temps dure-t-elle en minutes ?",45*k,"Trois quarts d'heure = 45 min : "+M(k+" \\times 45 = "+45*k)+" min (soit "+Math.floor(45*k/ 60)+" h "+(45*k%60)+" min).","quart-heure-fois",[GR("Trois quarts d'heure, c'est combien de minutes ?",45,"45 (3 × 15).")],[TR(75*k,"Trois quarts d'heure = 3 × 15 = 45 min.")]);};

const QUAD={carre:[[90,50],[210,50],[210,170],[90,170]],rect:[[60,55],[240,55],[240,160],[60,160]],presque:[[75,50],[215,50],[215,168],[75,168]],losange:[[150,25],[235,105],[150,185],[65,105]]};
const NAT={carre:"un carré",rect:"un rectangle",losange:"un losange",rien:"un quadrilatère dont on ne connaît pas la nature"};
const codeQuad=(kind,look)=>{const noms=pk([["A","B","C","D"],["E","F","G","H"],["M","N","P","Q"],["R","S","T","U"]]),pts=rot6(QUAD[look],(ri(-10,10)*Math.PI)/ 180);
const tk=kind==="carre"||kind==="losange"?[1,1,1,1]:kind==="rect"?[1,2,1,2]:[0,0,0,0],dr=kind==="carre"?[0]:kind==="rect"?[0,1,2]:kind==="droits"?[0,1,2]:[];
return{noms,fig:poly6(pts,noms,tk,dr,"quadrilatère codé")};};
const codageNature=(lv)=>()=>{const kind=lv===1?pk(["carre","rect","losange"]):pk(["droits","losange4","carre"]);
const real=kind==="droits"?"rect":kind==="losange4"?"losange":kind,look=lv===1?(kind==="rect"?pk(["rect","presque"]):kind==="carre"?"carre":"losange"):(kind==="carre"?pk(["carre","presque"]):"carre");
const{noms,fig}=codeQuad(kind==="losange4"?"losange":kind,look),nm=noms.join("");
const why={carre:"Quatre côtés codés égaux ET un angle droit : c'est un carré.",rect:kind==="droits"?"Trois angles droits codés (donc quatre) : c'est un rectangle ; aucun codage ne dit que les côtés sont égaux.":"Trois angles droits codés et côtés opposés égaux : c'est un rectangle ; deux côtés voisins n'ont pas le même codage.",losange:lv===1?"Quatre côtés codés égaux, aucun angle droit codé : c'est un losange.":"Quatre côtés codés égaux, mais aucun angle droit codé : on peut seulement affirmer que c'est un losange, même s'il a l'air d'un carré."};
const o=["carre","rect","losange","rien"].map((k)=>[NAT[k],k===real,k==="carre"?"Pour un carré, il faut à la fois des côtés égaux ET un angle droit codés.":k==="rien"?"Le codage permet de conclure : lis les traits et les angles droits.":"Lis le codage : traits identiques = longueurs égales ; petit carré = angle droit."]);
const q=choose((lv===1?"D'après le codage de la figure, "+M(nm)+" est :":"La figure est codée (traits = longueurs égales, petit carré = angle droit). En utilisant SEULEMENT le codage, que peut-on affirmer de "+M(nm)+" ?"),o,why[real],lv===1?"codage-nature":"codage-nature-seul");
return Object.assign(q,{fig,guide:[GR("Combien d'angles droits sont codés ?",kind==="carre"?1:kind==="rect"||kind==="droits"?3:0,"Compte les petits carrés dans les coins.")]});};
const codageAxes=()=>{const kind=pk(["carre","rect","losange"]),look=kind==="rect"?"presque":kind==="carre"?"carre":"losange",{noms,fig}=codeQuad(kind,look),v=kind==="carre"?4:2;
return Object.assign(V("D'après le codage, combien d'axes de symétrie a le quadrilatère "+M(noms.join(""))+" ?",v,
"Le codage indique "+NAT[kind]+" : "+(kind==="carre"?"4 axes (les 2 diagonales et les 2 médiatrices des côtés).":kind==="rect"?"2 axes (les médiatrices des côtés), pas les diagonales.":"2 axes (ses diagonales)."),"codage-axes",
[GR("Combien de côtés sont codés égaux à un même côté (lui compris) ?",kind==="rect"?2:4,kind==="rect"?"2 : seuls les côtés opposés sont égaux.":"4 : tous les côtés.")],[TR(4,"Un rectangle ou un losange qui n'est pas un carré n'a que 2 axes."),TR(2,"Le carré a 4 axes : ses 2 diagonales et les 2 médiatrices de ses côtés."),TR(1,"Plie la figure en pensée : il y a plus d'un axe.")].filter((t)=>t.v!==v)),{fig});};
const TRI={iso:[[150,22],[72,180],[228,180]],equi:[[150,30],[64,178],[236,178]],rect:[[70,40],[70,180],[250,180]],rectiso:[[80,30],[80,180],[230,180]]};
const codageTri=()=>{const kind=pk(["iso","equi","rect","rectiso"]),noms=sh(["A","B","C"]),S=noms[0],pts=rot6(TRI[kind],(ri(-12,12)*Math.PI)/ 180);
const tk=kind==="iso"?[1,0,1]:kind==="equi"?[1,1,1]:kind==="rectiso"?[1,1,0]:[0,0,0],dr=kind==="rect"||kind==="rectiso"?[1]:[];
const top=kind==="rect"||kind==="rectiso"?noms[1]:S,ok={iso:"isocèle en "+S,equi:"équilatéral",rect:"rectangle en "+noms[1],rectiso:"rectangle isocèle en "+noms[1]}[kind];
const vrai={iso:["isocèle en "+S],equi:["équilatéral","isocèle en "+noms[0],"isocèle en "+noms[1],"isocèle en "+noms[2]],rect:["rectangle en "+noms[1]],rectiso:["rectangle isocèle en "+noms[1],"rectangle en "+noms[1],"isocèle en "+noms[1]]}[kind];
const pool=["isocèle en "+noms[0],"isocèle en "+noms[1],"isocèle en "+noms[2],"équilatéral","rectangle en "+noms[1],"rectangle isocèle en "+noms[1],"rectangle en "+noms[0]].filter((x)=>!vrai.includes(x));
const q=choose("D'après le codage, le triangle "+M(noms.join(""))+" est :",sh([[ok,true]].concat(sh(pool).slice(0,3).map((x)=>[x,false,/isocèle en/.test(x)&&!/rectangle/.test(x)?"Le sommet principal d'un triangle isocèle est le sommet commun aux deux côtés codés égaux.":"Lis le codage : traits = côtés égaux, petit carré = angle droit."]))),
{iso:"Les deux côtés codés égaux se rejoignent en "+S+" : isocèle en "+S+".",equi:"Trois côtés codés égaux : équilatéral.",rect:"Angle droit codé en "+noms[1]+" : rectangle en "+noms[1]+".",rectiso:"Angle droit en "+noms[1]+" et les deux côtés de l'angle droit codés égaux : rectangle isocèle en "+noms[1]+"."}[kind],"codage-triangle");
return Object.assign(q,{fig:poly6(pts,noms,tk,dr,"triangle codé"),guide:[GR("Combien de côtés portent le même codage ?",{iso:2,equi:3,rect:0,rectiso:2}[kind],"Compte les traits identiques.")]});};
const codageAngle=()=>{const iso=R.rand()<0.6,noms=sh(["A","B","C"]),[S,P,Q]=noms;
if(iso){const base=R.rand()<0.5,a=base?ri(28,75):2*ri(11,59),v=base?180-2*a:(180-a)/ 2;if(a===v)return null;
return Object.assign(V("D'après le codage, "+(base?M("\\widehat{"+P+"} = "+a+"°")+". Combien mesure l'angle "+M("\\widehat{"+S+"}"):M("\\widehat{"+S+"} = "+a+"°")+". Combien mesure l'angle "+M("\\widehat{"+P+"}"))+" (en degrés) ?",v,
"Les côtés codés égaux se rejoignent en "+S+" : le triangle est isocèle en "+S+", ses angles en "+P+" et "+Q+" sont égaux. "+(base?M("180° - 2 \\times "+a+"° = "+v+"°"):M("(180° - "+a+"°) \\div 2 = "+v+"°"))+".","codage-angle",
[GR("Combien d'angles égaux ce triangle isocèle a-t-il ?",2,"2 : les angles à la base, en "+P+" et "+Q+".")],[TR(base?(180-a)/ 2:180-2*a,"Repère le sommet principal sur le codage : c'est le sommet commun aux deux côtés codés égaux."),TR(base?a:180-a,base?"L'angle en "+S+" n'est pas un angle à la base.":"Il reste deux angles égaux à se partager.")].filter((t)=>t.v!==v&&t.v>0)),
{fig:poly6(rot6(TRI.iso,(ri(-12,12)*Math.PI)/ 180),[S,P,Q],[1,0,1],[],"triangle isocèle codé")});}
const a=ri(23,67),v=90-a;
return Object.assign(V("D'après le codage, le triangle "+M(noms.join(""))+" a un angle droit. On sait que "+M("\\widehat{"+S+"} = "+a+"°")+". Combien mesure "+M("\\widehat{"+Q+"}")+" (en degrés) ?",v,
"Angle droit codé en "+P+" : "+M("180° - 90° - "+a+"° = "+v+"°")+".","codage-angle",[GR("Combien mesure l'angle codé en "+P+" ?",90,"90° (angle droit).")],[TR(180-a,"N'oublie pas l'angle droit (90°)."),TR(a,"Les deux angles aigus ne sont égaux que si le triangle est aussi isocèle.")].filter((t)=>t.v!==v)),
{fig:poly6(rot6(TRI.rect,(ri(-12,12)*Math.PI)/ 180),[S,P,Q],[0,0,0],[1],"triangle rectangle codé")});};
add("prop",1,[gen("prop",1,"unite1"),linMult,linAdd,modele,unite7,recette7,relMult,foisPlus(1)]);
add("prop",2,[gen("prop",2,"robinet"),pdt,linMoitie,modeleNon,relInv,foisPlus(2)]);
add("prop",3,[gen("prop",3,"imprimante"),inverseProp,pommes35,modeleNon,pdt,relChaine,foisPlus(3)]);
T6.prop=[["Linéarité (multiplier, additionner)",["lin-*","pdt","inverse","recette"]],["Retour à l'unité",["unite1","unite-prix","robinet","imprimante","pommes35"]],["Reconnaître une situation de proportionnalité",["modele*"]],["Double, triple, moitié, tiers, quart",["relation-*"]],["« n fois plus », « n fois moins » : × ou ÷",["fois-*"]]];
C6.prop=["Prix de 8 kg, 10 → 30 objets, additionner, reconnaître, double et moitié, « n fois plus »","Robinet, sacs de pommes de terre, une fois et demie, situation non proportionnelle, le tiers d'un nombre vaut…, « n fois plus » à l'envers","Imprimante, masse pour un prix, 5 kg → 3,5 kg, situation non proportionnelle, le quart du triple, quel calcul ?"];


const complete=(lv)=>()=>{const a=ri(2,6),k=lv===1?ri(2,9):ri(11,39)/ 10,b=lv===1?ri(7,12):pk([10,15,12]),v=r6(b*k);if(lv>1&&Number.isInteger(k))return null;
return V("Tableau de proportionnalité : "+M(N(a)+" \\to "+N(r6(a*k)))+" et "+M(N(b)+" \\to \\; ?")+". Quel nombre manque ?",v,"Coefficient : "+M(N(r6(a*k))+" \\div "+a+" = "+N(k))+" ; "+M(N(b)+" \\times "+N(k)+" = "+N(v))+".",lv===1?"complete":"complete-dec",[GR("Coefficient de proportionnalité ?",k,M(N(k))+".")],[TR(r6(b+a*k-a),"On multiplie par un même nombre, on n'ajoute pas.")]);};
const completeAdd=()=>{const a=pk([2.5,1.5,3.5]),k=pk([2,4,3]),b=pk([10,6,7]),c=r6(a+b);
return V("Tableau de proportionnalité : "+M(N(a)+" \\to "+N(r6(a*k)))+" et "+M(N(b)+" \\to "+N(b*k))+". Que correspond-il à "+M(N(c))+" ?",r6(c*k),M(N(c)+" = "+N(a)+" + "+N(b))+" : "+M(N(r6(a*k))+" + "+N(b*k)+" = "+N(r6(c*k)))+".","complete-add",[],[TR(r6(a*k*b*k),"On ADDITIONNE (linéarité additive).")]);};
const reconnaitre=(lv)=>()=>{const k=lv===1?ri(2,6):ri(12,35)/ 10,xs=sh([ri(2,4),ri(5,7),ri(8,11)]),prop=R.rand()<0.5,ys=xs.map((x)=>r6(x*k));if(!prop)ys[ri(0,2)]=r6(ys[ri(0,2)]+pk([1,2,-1]));const isP=xs.every((x,i)=>Math.abs(ys[i]-x*k)<1e-9);
return choose("Ce tableau est-il un tableau de proportionnalité ? "+M("\\begin{array}{|c|c|c|} \\hline "+xs.map(N).join(" & ")+" \\\\ \\hline "+ys.map(N).join(" & ")+" \\\\ \\hline \\end{array}"),[["Oui",isP,"Calcule chaque quotient (deuxième ligne ÷ première)."],["Non",!isP,"Les quotients sont tous égaux à "+N(k).replace("{,}",",")+"."]],isP?"Chaque nombre de la 2e ligne vaut "+N(k).replace("{,}",",")+" fois celui de la 1re.":"Les quotients (2e ligne ÷ 1re ligne) ne sont pas tous égaux.",lv===1?"reconnaitre":"reconnaitre2");};
const coefUnite=()=>{const m=pk([2.5,1.5,4,0.5]),u=ri(12,48)/ 10,p=r6(m*u);if(String(p).split(".")[1]&&String(p).split(".")[1].length>2)return null;
return V("Masse (kg) et prix (€) sont proportionnels : "+M(N(m)+"\\ \\text{kg} \\to "+N(p)+"\\ €")+". Quel est le prix d'un kilogramme (en €) ?",u,M(N(p)+" \\div "+N(m)+" = "+N(u))+" € (prix au kilo = coefficient).","coef-unite",[],[TR(r6(m/ p),"Prix ÷ masse, pas l'inverse.")]);};
const coefDec=()=>{const a=pk([1.5,2.5,0.5]),k=ri(12,39)/ 10,b=r6(a*k);
return V("Dans un tableau de proportionnalité, "+M(N(a))+" correspond à "+M(N(b))+". Quel est le coefficient de proportionnalité ?",k,M(N(b)+" \\div "+N(a)+" = "+N(k))+" (vérifie : "+M(N(a)+" \\times "+N(k)+" = "+N(b))+").","coef-dec",[],[TR(r6(a/ b),"On cherche le nombre par lequel on multiplie "+N(a).replace("{,}",",")+".")]);};
const intrus=()=>{const k=ri(3,8),xs=[2,3,5,7],ys=xs.map((x)=>x*k),j=ri(1,3);ys[j]+=pk([1,2]);
return V("Dans ce tableau, une seule valeur de la 2e ligne empêche la proportionnalité : "+M("\\begin{array}{|c|c|c|c|} \\hline "+xs.join(" & ")+" \\\\ \\hline "+ys.join(" & ")+" \\\\ \\hline \\end{array}")+". Quelle devrait être cette valeur ?",xs[j]*k,"Coefficient : "+M(ys[0]+" \\div 2 = "+k)+" ; "+M(xs[j]+" \\times "+k+" = "+xs[j]*k)+" (et non "+ys[j]+").","intrus",[GR("Coefficient ?",k,M(k)+".")],[TR(ys[j],"C'est la valeur fausse ; donne la bonne.")]);};

const addCol7=()=>{const k=pk([1.5,2.5,3,4,5,6,0.5]),a=ri(2,8),b=ri(2,9);if(a===b)return null;const[it,un,ph]=pk([["kg de pommes","€","Le prix payé est proportionnel à la masse de pommes"],["paquets de gâteaux","€","Le prix payé est proportionnel au nombre de paquets"],["litres de peinture","m²","La surface peinte est proportionnelle à la quantité de peinture"],["tours de piste","km","La distance parcourue est proportionnelle au nombre de tours"]]);
return V(ph+" : "+a+" "+it+" → "+M(N(r6(a*k)))+" "+un+" ; "+b+" "+it+" → "+M(N(r6(b*k)))+" "+un+". Sans calculer le coefficient, combien pour "+(a+b)+" "+it+" (en "+un+") ?",r6((a+b)*k),
M((a+b)+" = "+a+" + "+b)+" : on additionne les deux valeurs, "+M(N(r6(a*k))+" + "+N(r6(b*k))+" = "+N(r6((a+b)*k)))+" "+un+".","addition-colonnes",
[GR(M(a+" + "+b)+" = ?",a+b,M(a+b)+".")],[TR(r6(a*k*b*k),"On additionne les colonnes, on ne multiplie pas."),TR(r6(Math.abs(b-a)*k),"Il s'agit de "+(a+b)+" = "+a+" + "+b+".")]);};
add("proptab",1,[gen("proptab",1,"coef-prix"),complete(1),reconnaitre(1),gen("proptab",3,"complete-g"),addCol7]);
add("proptab",2,[gen("proptab",2,"coef"),completeAdd,reconnaitre(2),coefUnite]);
add("proptab",3,[complete(3),intrus,coefDec,reconnaitre(3)]);
T6.proptab=[["Coefficient de proportionnalité",["coef*"]],["Compléter un tableau (coefficient, linéarité)",["complete*","intrus","addition-colonnes"]],["Reconnaître un tableau de proportionnalité",["reconnaitre*"]]];
C6.proptab=["Prix d'un kilo, compléter, reconnaître","Coefficient, linéarité additive, reconnaître avec décimaux, prix au kilo","Compléter avec un coefficient décimal, valeur intruse, coefficient décimal, linéarité"];


const U=(u)=>"\\ \\text{"+u+"}";
const rectA=(lv)=>()=>{const a=lv===1?ri(4,15):ri(21,59)/ 10,b=lv===1?ri(2,a-1>2?a-1:3):ri(11,39)/ 10;if(a===b)return null;const v=r6(a*b),u=lv===1?"cm":"m";
return V("Calcule l'aire d'un rectangle de "+M(N(a)+U(u))+" sur "+M(N(b)+U(u))+" (en "+u+"²).",v,M("A = L \\times l = "+N(a)+" \\times "+N(b)+" = "+N(v))+" "+u+"².",lv===1?"rect":"rect-dec",[],[TR(r6(2*(a+b)),"C'est le périmètre."),TR(r6(a+b),"L'aire est un PRODUIT.")]);};
const coteCarre=()=>{const c=ri(4,12),A=c*c;
return V("Un carré a une aire de "+M(A+U("cm")+"^2")+". Combien mesure son côté (en cm) ?",c,M(c+" \\times "+c+" = "+A)+" : le côté mesure "+c+" cm.","cote",[],[TR(A/ 2,"Aire = côté × côté (pas 2 × côté)."),TR(A/ 4,"A ÷ 4 donne le côté à partir du PÉRIMÈTRE.")]);};
const largeur=()=>{const L=ri(3,9),l=ri(11,49)/ 10,A=r6(L*l);
return V("Un rectangle a une aire de "+M(N(A)+U("m")+"^2")+" et une longueur de "+M(L+U("m"))+". Quelle est sa largeur (en m) ?",l,M("l = A \\div L = "+N(A)+" \\div "+L+" = "+N(l))+" m.","largeur",[],[TR(r6(A*L),"Aire \\(= L \\times l\\), donc \\(l = A \\div L\\)."),TR(r6(A-L),"On divise l'aire par la longueur.")]);};
const composeL=(lv)=>()=>{const a=ri(6,12),b=ri(5,10),c=ri(2,a-2),d=ri(2,b-2),v=a*b-c*d;
return V("Une pièce a la forme d'un rectangle de "+M(a+U("m"))+" sur "+M(b+U("m"))+" auquel on a retiré, dans un coin, un rectangle de "+M(c+U("m"))+" sur "+M(d+U("m"))+". Quelle est l'aire de la pièce (en m²) ?",v,M(a+" \\times "+b+" - "+c+" \\times "+d+" = "+a*b+" - "+c*d+" = "+v)+" m².",lv===1?"compose-simple":"compose",[GR("Aire du grand rectangle ?",a*b,M(a*b)+" m².")],[TR(a*b,"Il faut retirer le petit rectangle."),TR(a*b+c*d,"Le coin est RETIRÉ.")]);};
const comparerA=()=>{const c=ri(5,9),a=c+ri(2,5),b=ri(2,c-1);if(a*b===c*c)return null;const v=Math.abs(c*c-a*b);if(v===a*b||v===c*c)return null;
return V("Quelle est la différence entre l'aire d'un carré de "+c+" cm de côté et celle d'un rectangle de "+a+" cm sur "+b+" cm (en cm²) ?",v,"Carré : "+M(c+" \\times "+c+" = "+c*c)+" cm² ; rectangle : "+M(a+" \\times "+b+" = "+a*b)+" cm² ; différence : "+M(v)+" cm².","comparer",[GR("Aire du carré ?",c*c,M(c*c)+" cm².")],[TR(Math.abs(4*c-2*(a+b)),"Ce sont les périmètres ; on compare les aires.")].filter((t)=>t.v>0));};
const perimAire=()=>{const L=ri(6,12),l=ri(2,L-1),P=2*(L+l);
return V("Un rectangle a un périmètre de "+P+" cm et une longueur de "+L+" cm. Quelle est son aire (en cm²) ?",L*l,"Largeur : "+M("("+P+" - 2 \\times "+L+") \\div 2 = "+l)+" cm ; aire : "+M(L+" \\times "+l+" = "+L*l)+" cm².","perimetre-aire",[GR("Largeur (cm) ?",l,M(l)+" cm.")],[TR(L*(P/ 2),"Demi-périmètre = longueur + largeur : calcule d'abord la largeur."),TR(L*(P-2*L),"Le périmètre compte DEUX largeurs.")]);};
const carrePerim=()=>{const c=pk([7.5,4.5,2.5,6.5,8.5]),P=c*4,v=r6(c*c);
return V("Un carré a un périmètre de "+M(N(P)+U("cm"))+". Quelle est son aire (en cm²) ?",v,"Côté : "+M(N(P)+" \\div 4 = "+N(c))+" cm ; aire : "+M(N(c)+" \\times "+N(c)+" = "+N(v))+" cm².","carre-perim",[GR("Côté (cm) ?",c,M(N(c))+" cm.")],[TR(r6((P/ 2)*(P/ 2)),"Côté = périmètre ÷ 4."),TR(r6(c*2),"Aire = côté × côté.")]);};
const cadre=()=>{const a=pk([15,20,24,18]),b=pk([10,12,13,9]),e=pk([2,3]),v=(a+2*e)*(b+2*e)-a*b;
return V("Une photo de "+a+" cm sur "+b+" cm est entourée d'un cadre de "+e+" cm de large tout autour. Quelle est l'aire du cadre seul (en cm²) ?",v,"Grand rectangle : "+M((a+2*e)+" \\times "+(b+2*e)+" = "+(a+2*e)*(b+2*e))+" cm² ; photo : "+M(a*b)+" cm² ; cadre : "+M(v)+" cm².","cadre",[GR("Dimensions extérieures : longueur (cm) ?",a+2*e,M(a+2*e)+" cm.")],[TR((a+e)*(b+e)-a*b,"Le cadre ajoute "+e+" cm de CHAQUE côté."),TR((a+2*e)*(b+2*e),"Retire l'aire de la photo.")]);};
const agrandir=()=>{const k=pk([2,3]),c=ri(3,8);
return V("On multiplie par "+k+" la longueur du côté d'un carré de "+c+" cm. Par combien son aire est-elle multipliée ?",k*k,"Ancienne aire : "+M(c*c)+" ; nouvelle : "+M((k*c)+" \\times "+(k*c)+" = "+k*k*c*c)+" : "+M(k*k)+" fois plus.","agrandir",[],[TR(k,"Les DEUX dimensions sont multipliées par "+k+"."),TR(2*k,"Calcule les deux aires.")]);};

const carreaux7=()=>{const c=ri(5,14),h=2*ri(1,4),u=pk([1,1,2]),v=(c+h/ 2)*u*u;
return V("Sur un quadrillage dont les carreaux ont "+u+" cm de côté, une figure recouvre exactement "+c+" carreaux entiers et "+h+" demi-carreaux. Quelle est son aire (en cm²) ?",v,
"Deux demi-carreaux font un carreau : "+M(c+" + "+h+" \\div 2 = "+(c+h/ 2))+" carreaux"+(u>1?", chacun de "+M(u+" \\times "+u+" = "+u*u)+" cm² : "+M((c+h/ 2)+" \\times "+u*u+" = "+v)+" cm².":", soit "+M(v)+" cm² (un carreau = 1 cm²)."),"carreaux",
[GR("Combien de carreaux entiers font les "+h+" demi-carreaux ?",h/ 2,M(h/ 2)+".")],[TR((c+h)*u*u,"Un demi-carreau compte pour une moitié."),TR(c+h/ 2,"Un carreau mesure "+u*u+" cm², pas 1 cm².")].filter((t)=>t.v!==v));};
const cmpAires7=()=>{let a,b,c;do{a=ri(3,12);b=ri(2,9);c=ri(3,10);}while(a===b||a*b===c*c||Math.abs(a*b-c*c)>12);
const r=a*b>c*c?1:2;
return choose("Un rectangle de "+a+" cm sur "+b+" cm et un carré de "+c+" cm de côté : lequel a la plus grande aire ?",[["Le rectangle",r===1,"Calcule les deux aires."],["Le carré",r===2,"Calcule les deux aires."]],
"Rectangle : "+M(a+" \\times "+b+" = "+a*b)+" cm² ; carré : "+M(c+" \\times "+c+" = "+c*c)+" cm². "+(r===1?"Le rectangle":"Le carré")+" a la plus grande aire.","comparer-aires");};
add("aire1",1,[gen("aire1",1,"carre",/carré/),rectA(1),coteCarre,composeL(1),carreaux7,cmpAires7]);
add("aire1",2,[rectA(2),largeur,composeL(2),comparerA]);
add("aire1",3,[gen("aire1",3,"parquet",/€/,/triangle|disque|cercle/),perimAire,carrePerim,cadre,agrandir]);
T6.aire1=[["Aire du carré, du rectangle",["carre","rect*","comparer","agrandir","comparer-aires","carreaux"]],["Retrouver une dimension",["cote","largeur","perimetre-aire","carre-perim"]],["Figures composées, problèmes",["compose*","parquet","cadre"]]];
C6.aire1=["Aire du carré, du rectangle, côté d'un carré, figure en L","Rectangle à côtés décimaux, largeur, figure composée, comparer","Prix du parquet, périmètre puis aire, carré de périmètre donné, cadre, agrandir"];


const poly=(lv)=>()=>{const n=pk([[5,"pentagone"],[6,"hexagone"],[8,"octogone"]]),c=lv===1?ri(21,59)/ 10:ri(11,29),P=r6(n[0]*c);
if(lv===1)return V("Calcule le périmètre d'un "+n[1]+" régulier de côté "+M(N(c)+U("cm"))+" (en cm).",P,M(n[0]+" \\times "+N(c)+" = "+N(P))+" cm.","polygone",[],[TR(r6(4*c),"Un "+n[1]+" a "+n[0]+" côtés.")]);
return V("Un "+n[1]+" régulier a un périmètre de "+M(N(P)+U("cm"))+". Combien mesure un côté (en cm) ?",c,M(N(P)+" \\div "+n[0]+" = "+c)+" cm.","polygone2",[],[TR(r6(P/ 4),"Un "+n[1]+" a "+n[0]+" côtés.")]);};
const carreCote=()=>{const c=ri(25,95)/ 10*1,P=r6(4*c);
return V("Un carré a un périmètre de "+M(N(P)+U("cm"))+". Combien mesure son côté (en cm) ?",c,M(N(P)+" \\div 4 = "+N(c))+" cm.","carre-cote",[],[TR(r6(P/ 2),"Un carré a 4 côtés égaux.")]);};
const unitesP=()=>{const L=pk([1.2,1.5,2.4,1.8]),l=pk([45,60,35,75]),v=r6(2*(L*100+l));
return V("Calcule le périmètre d'un rectangle de "+M(N(L)+U("m"))+" sur "+M(l+U("cm"))+" (en cm).",v,M(N(L))+" m = "+M(N(L*100))+" cm ; "+M("2 \\times ("+N(L*100)+" + "+l+") = "+N(v))+" cm.","unites",[GR(N(L).replace("{,}",",")+" m en cm ?",L*100,M(N(L*100))+" cm.")],[TR(r6(2*(L+l)),"Convertis d'abord dans la même unité.")]);};
const demiCercle=()=>{const c=pk([4,6,8,10]),v=r6(3*c+3.14*c/ 2);
return V("Une figure est formée d'un carré de côté "+M(c+U("cm"))+" et d'un demi-disque construit sur l'un de ses côtés (à l'extérieur). Calcule le périmètre de la figure (en cm), avec "+M("\\pi \\approx 3{,}14")+".",v,"Trois côtés du carré : "+M(3*c)+" cm ; demi-cercle de diamètre "+c+" : "+M("\\pi \\times "+c+" \\div 2 \\approx "+N(r6(3.14*c/ 2)))+" cm ; total "+M("\\approx "+N(v))+" cm.","demi-cercle",[GR("Longueur du demi-cercle (cm) ?",r6(3.14*c/ 2),M(N(r6(3.14*c/ 2)))+" cm.",0.01)],[TR(r6(4*c+3.14*c/ 2),"Le côté commun n'est pas sur le contour."),TR(r6(3*c+3.14*c),"C'est un DEMI-cercle."),TR(r6(3*c+3.14*c),"Demi-cercle : π × D ÷ 2.")]);};
const rectLargeur=()=>{const L=ri(6,15),l=ri(2,L-1),P=2*(L+l);
return V("Un rectangle a un périmètre de "+P+" cm et une longueur de "+L+" cm. Quelle est sa largeur (en cm) ?",l,"Demi-périmètre : "+M(P/ 2)+" cm ; largeur : "+M(P/ 2+" - "+L+" = "+l)+" cm.","rect-largeur",[],[TR(P-2*L,"Il y a DEUX largeurs : divise par 2."),TR(P/ 2,"Retire la longueur au demi-périmètre.")]);};
const piste=()=>{const L=pk([80,85,90,100]),D=pk([60,64,70,72]),v=r6(2*L+3.14*D);
return V("Une piste est formée de deux lignes droites de "+L+" m et de deux demi-cercles de "+D+" m de diamètre. Quelle est la longueur d'un tour (en m), avec "+M("\\pi \\approx 3{,}14")+" ?",v,"Les deux demi-cercles forment un cercle : "+M("3{,}14 \\times "+D+" = "+N(r6(3.14*D)))+" m ; tour : "+M("2 \\times "+L+" + "+N(r6(3.14*D))+" = "+N(v))+" m.","piste",[GR("Longueur des deux demi-cercles (m) ?",r6(3.14*D),M(N(r6(3.14*D)))+" m.",0.01)],[TR(r6(2*L+2*3.14*D),"Deux DEMI-cercles = un cercle."),TR(r6(L+3.14*D),"Il y a deux lignes droites.")]);};
const rectRel=()=>{const l=ri(3,9),k=pk([2,3,4]),P=2*(k*l+l);
return V("La longueur d'un rectangle est "+(k===2?"le double":k===3?"le triple":"le quadruple")+" de sa largeur. Son périmètre mesure "+P+" cm. Quelle est sa longueur (en cm) ?",k*l,"Le demi-périmètre "+M(P/ 2)+" vaut "+(k+1)+" largeurs : largeur "+M(P/ 2+" \\div "+(k+1)+" = "+l)+" cm, longueur "+M(k+" \\times "+l+" = "+k*l)+" cm.","rect-relation",[GR("Largeur (cm) ?",l,M(l)+" cm.")],[TR(l,"C'est la largeur."),TR(P/(2*k),"Le demi-périmètre vaut "+(k+1)+" largeurs.")]);};
const triP=()=>{const a=ri(31,79)/ 10,b=ri(31,79)/ 10,c=ri(31,79)/ 10;if(a+b<=c||a+c<=b||b+c<=a)return null;const v=r6(a+b+c);
return V("Un triangle a des côtés de "+M(N(a))+" cm, "+M(N(b))+" cm et "+M(N(c))+" cm. Calcule son périmètre (en cm).",v,M(N(a)+" + "+N(b)+" + "+N(c)+" = "+N(v))+" cm.","triangle",[],[TR(r6(a*b*c),"Le périmètre est une SOMME.")]);};
add("perim",1,[gen("perim",1,"rect"),poly(1),carreCote,gen("perim",3,"compose-g"),coteReg7]);
add("perim",2,[gen("perim",2,"isocele",/isocèle/),old("perim",2,["erreur"]),demiCercle,rectLargeur,unitesP]);
add("perim",3,[piste,rectRel,gen("perim",3,"compose-g"),triP,demiCercle]);
T6.perim=[["Périmètre d'un polygone (somme, formules)",["rect","polygone*","triangle","erreur","unites"]],["Retrouver une longueur",["carre-cote","cote-regulier","isocele","rect-largeur","rect-relation"]],["Figures composées (carrés accolés, coin découpé, demi-cercles, piste)",["compose-g","demi-cercle","piste"]]];
C6.perim=["Rectangle, polygone régulier, côté d'un carré, carrés accolés","Isocèle, erreur, demi-cercle, largeur, unités différentes","Piste, longueur = k × largeur, carrés accolés, triangle, demi-cercle"];


const conv=(from,to,ctx)=>()=>{const f={"m":0,"dm":1,"cm":2},e=2*(f[to]-f[from]),x=e>0?ri(11,999)/ 100:ri(120,98000)/(e<-2?1:10),v=r6(x*10**e);
if(String(v).split(".")[1]&&String(v).split(".")[1].length>4)return null;
return V("Convertis "+M(N(x)+U(from)+"^2")+" en "+M(U(to).trim()+"^2")+".",v,M("1"+U(e>0?from:to)+"^2 = "+N(10**Math.abs(e))+U(e>0?to:from)+"^2")+" : "+M(N(x)+U(from)+"^2 = "+N(v)+U(to)+"^2")+".",ctx,[],[TR(r6(x*10**(e/ 2)),"En aire, on multiplie (ou divise) par 100 à chaque unité, pas par 10."),TR(r6(x*10**-e),"Dans quel sens ? Une unité plus petite donne un nombre plus grand.")]);};
const comparerU=()=>{const a=ri(21,89)/ 10,b=Math.round(a*100)+pk([-15,-5,5,15]);const vA=a*100,mx=Math.max(vA,b);
return V("Quelle est la plus grande de ces deux aires : "+M(N(a)+U("m")+"^2")+" ou "+M(b+U("dm")+"^2")+" ? Donne-la en dm².",mx,M(N(a)+U("m")+"^2 = "+N(vA)+U("dm")+"^2")+" ; la plus grande vaut "+M(N(mx))+" dm².","comparer",[],[TR(Math.min(vA,b),"On demande la PLUS GRANDE."),TR(a*10,"1 m² = 100 dm².")]);};
const carreaux=(lv)=>()=>{if(lv===2){const A=ri(12,48)/ 10;return V("Combien de carreaux carrés de 1 dm de côté faut-il pour couvrir une surface de "+M(N(A)+U("m")+"^2")+" ?",Math.round(A*100),"Un carreau couvre 1 dm² ; "+M(N(A)+U("m")+"^2 = "+Math.round(A*100)+U("dm")+"^2")+".","carreaux",[],[TR(Math.round(A*10),"1 m² = 100 dm².")]);}
const c=pk([[20,4],[10,1],[50,25]]),A=pk([1.2,3.6,2.4,4.8,6]),n=r6((A*100)/ c[1]);if(!Number.isInteger(n))return null;
return V("Combien de carreaux carrés de "+c[0]+" cm de côté faut-il pour couvrir une surface de "+M(N(A)+U("m")+"^2")+" ?",n,"Un carreau : "+M(c[0]+" \\times "+c[0]+" = "+c[0]*c[0])+" cm² = "+M(N(c[1]))+" dm² ; surface : "+M(N(A*100))+" dm² ; "+M(N(A*100)+" \\div "+c[1]+" = "+n)+" carreaux.","carreaux2",[GR("Aire d'un carreau en dm² ?",c[1],M(N(c[1]))+" dm².")],[TR(r6((A*100)/ c[0]*10),"Calcule l'aire d'un carreau.")]);};
const sommeU=()=>{const a=ri(11,29)/ 10,b=ri(15,85),c=pk([200,500,300,800]),v=r6(a*100+b+c/ 100);
return V("Calcule en dm² : "+M(N(a)+U("m")+"^2 + "+b+U("dm")+"^2 + "+c+U("cm")+"^2"),v,M(N(a*100)+" + "+b+" + "+N(c/ 100)+" = "+N(v))+" dm².","somme",[],[TR(r6(a*10+b+c/ 10),"En aire : 1 m² = 100 dm² et 1 dm² = 100 cm²."),TR(r6(a+b+c),"Convertis d'abord en dm².")]);};
const rectConv=()=>{const L=pk([1.5,1.2,2.5,0.8]),l=pk([40,30,60,25]),v=r6(L*10*(l/ 10));
return V("Un rectangle mesure "+M(N(L)+U("m"))+" sur "+M(l+U("cm"))+". Calcule son aire en dm².",v,M(N(L))+" m = "+M(N(L*10))+" dm ; "+l+" cm = "+M(N(l/ 10))+" dm ; "+M(N(L*10)+" \\times "+N(l/ 10)+" = "+N(v))+" dm².","rect-conv",[GR("Longueur en dm ?",L*10,M(N(L*10))+" dm.")],[TR(r6(L*l),"Mets les deux longueurs dans la même unité.")]);};
add("uaire",1,[conv("m","dm","m2-dm2"),conv("dm","cm","dm2-cm2"),conv("dm","m","dm2-m2"),conv("cm","dm","cm2-dm2"),comparerU]);
add("uaire",2,[conv("m","cm","m2-cm2"),carreaux(2),conv("cm","m","cm2-m2"),comparerU]);
add("uaire",3,[sommeU,rectConv,carreaux(3),conv("cm","m","cm2-m2"),conv("m","cm","m2-cm2")]);
T6.uaire=[["Convertir entre m² et dm²",["m2-*","dm2-m2"]],["Convertir entre dm² et cm²",["dm2-cm2","cm2-*"]],["Comparer, additionner, paver une surface",["comparer","carreaux*","somme","rect-conv"]]];
C6.uaire=["m² en dm², dm² en cm² et inversement, comparer","m² en cm², carreaux d'un décimètre, cm² en m², comparer","Somme d'aires, aire en dm², carreaux, cm² en m²"];


const lconv=(lv)=>()=>{const T=lv===1?[["m","km",0.001],["cL","L",0.01],["g","kg",0.001],["cm","m",0.01]]:[["mL","L",0.001],["dm","km",0.0001],["kg","g",1000],["hm","m",100]],t=pk(T),x=t[2]<1?ri(105,9500):ri(11,99)/ 10,v=r6(x*t[2]);
return V("Convertis "+M(N(x)+U(t[0]))+" en "+t[1]+".",v,M(N(x)+U(t[0])+" = "+N(v)+U(t[1]))+".",lv===1?"conv1":"conv2",[],[TR(r6(x/ t[2]),"Dans quel sens ? Une unité plus grande donne un nombre plus petit."),TR(r6(x*t[2]*10),"Compte les rangs entre les unités.")]);};
const pieces=()=>{const n=ri(3,6),c=ri(35,85),v=r6((n*c)/ 100);
return V("On met bout à bout "+n+" baguettes de "+c+" cm. Quelle longueur obtient-on, en mètres ?",v,M(n+" \\times "+c+" = "+n*c)+" cm = "+M(N(v))+" m.","probleme-simple",[],[TR(n*c,"La réponse est demandée en mètres."),TR(r6((n*c)/ 10),"1 m = 100 cm.")]);};
const masses=()=>{const a=ri(150,950),b=ri(11,39)/ 10,v=r6(a/ 1000+b);
return V("Un sac contient "+a+" g de farine et un autre "+M(N(b)+U("kg"))+". Quelle est la masse totale, en kg ?",v,M(a+U("g")+" = "+N(a/ 1000)+U("kg"))+" ; "+M(N(a/ 1000)+" + "+N(b)+" = "+N(v))+" kg.","g-kg",[],[TR(r6(a+b),"Convertis d'abord dans la même unité."),TR(r6(a/ 100+b),"1 kg = 1 000 g.")]);};
const ruban=()=>{const L=pk([2.4,3,1.8,3.6,4.5]),p=pk([30,20,15,45]),n=Math.round((L*100)/ p);if(Math.abs(n*p-L*100)>1e-6)return null;
return V("On coupe un ruban de "+M(N(L)+U("m"))+" en morceaux de "+p+" cm. Combien de morceaux obtient-on ?",n,M(N(L))+" m = "+M(N(L*100))+" cm ; "+M(N(L*100)+" \\div "+p+" = "+n)+".","ruban",[GR(N(L).replace("{,}",",")+" m en cm ?",L*100,M(N(L*100))+" cm.")],[TR(r6((L*10)/ p),"1 m = 100 cm.")]);};
const sommeL=()=>{const a=ri(11,29)/ 10,b=ri(150,850),c=pk([4500,2500,7000,3200]),v=r6(a*1000+b+c/ 100);
return V("Calcule en mètres : "+M(N(a)+U("km")+" + "+b+U("m")+" + "+N(c)+U("cm")),v,M(N(a*1000)+" + "+b+" + "+N(c/ 100)+" = "+N(v))+" m.","somme-unites",[],[TR(r6(a*100+b+c/ 100),"1 km = 1 000 m."),TR(r6(a*1000+b+c/ 10),"1 m = 100 cm.")]);};
const sachets=()=>{const n=pk([250,125,400,500]),g=pk([40,80,25,60]),v=r6((n*g)/ 1000);
return V("Une usine remplit "+n+" sachets de "+g+" g de thé. Quelle masse de thé faut-il, en kg ?",v,M(n+" \\times "+g+" = "+N(n*g))+" g = "+M(N(v))+" kg.","masse-pieces",[],[TR(n*g,"Réponse en kg : 1 kg = 1 000 g."),TR(r6((n*g)/ 100),"1 kg = 1 000 g.")]);};
const plusLong=()=>{const m=ri(42,48)*10,L=sh([[m/ 1000,"km"],[(m+10)*100,"cm"],[m-20,"m"],[(m-5)*10,"dm"]]),vs=L.map(([x,u])=>x*{km:1000,cm:0.01,m:1,dm:0.1}[u]),mx=Math.max(...vs);
return V("Quelle est la plus grande de ces longueurs : "+L.map(([x,u])=>M(N(x)+U(u))).join(" ; ")+" ? Donne-la en mètres.",mx,"En mètres : "+vs.map((v)=>M(N(v))).join(" ; ")+" : la plus grande vaut "+M(N(mx))+" m.","comparer",[],[TR(Math.max(...L.map(([x])=>x)),"Convertis toutes les longueurs en mètres avant de comparer.")]);};
add("ulong",1,[gen("ulong",1,"conv-g"),lconv(1),pieces,ruban,cmpLong7]);
add("ulong",2,[gen("ulong",2,"conv-g2"),masses,lconv(2),ruban]);
add("ulong",3,[gen("ulong",3,"tours"),sommeL,sachets,plusLong,lconv(2)]);
T6.ulong=[["Convertir des longueurs, des masses, des contenances",["conv*"]],["Additionner, comparer des mesures d'unités différentes",["probleme-simple","g-kg","somme-unites","comparer","comparer-longueurs"]],["Problèmes avec conversions (morceaux, sachets, masses)",["ruban","masse-pieces","tours"]]];
C6.ulong=["Conversions, baguettes bout à bout, ruban","Conversions, masses à additionner, ruban","Problème de masse, somme de longueurs, sachets, comparer, conversions"];


const rectTri=()=>{const a=ri(21,69);
return V("Dans un triangle rectangle, un des angles aigus mesure "+M(a+"°")+". Combien mesure l'autre angle aigu (en degrés) ?",90-a,M("180° - 90° - "+a+"° = "+(90-a)+"°")+".","rectangle-tri",[],[TR(180-a,"N'oublie pas l'angle droit (90°)."),TR(180-90,"Il faut retirer aussi "+a+"°.")]);};
const double=(lv)=>()=>{if(lv===1){const a=ri(20,50),b=2*a;if(a+b>=170)return null;return V("Dans un triangle, un angle mesure "+M(a+"°")+" et un autre le double. Combien mesure le troisième angle (en degrés) ?",180-3*a,"Le deuxième mesure "+M(b+"°")+" ; le troisième "+M("180° - "+a+"° - "+b+"° = "+(180-3*a)+"°")+".","double",[GR("Deuxième angle ?",b,M(b+"°")+".")],[TR(180-a-a,"Le deuxième angle est le DOUBLE de "+a+"°."),TR(b,"C'est le deuxième angle.")]);}
const a=ri(20,40),d=pk([10,15,20]),c=180-a-(a+d);if(c<=0)return null;
return V("Dans le triangle "+M("ABC")+", "+M("\\widehat{A} = "+a+"°")+" et "+M("\\widehat{B}")+" mesure "+d+"° de plus que "+M("\\widehat{A}")+". Combien mesure "+M("\\widehat{C}")+" (en degrés) ?",c,M("\\widehat{B} = "+(a+d)+"°")+" ; "+M("\\widehat{C} = 180° - "+a+"° - "+(a+d)+"° = "+c+"°")+".","double2",[GR(M("\\widehat{B}")+" ?",a+d,M(a+d+"°")+".")],[TR(180-a-d,"Calcule d'abord B̂ = Â + "+d+"°.")]);};
const isoBissec=()=>{const s=pk([20,30,40,50,60,80,100]),b=(180-s)/ 2,v=b/ 2;
return V("Le triangle "+M("ABC")+" est isocèle en "+M("A")+" avec "+M("\\widehat{BAC} = "+s+"°")+". La bissectrice de l'angle "+M("\\widehat{ABC}")+" coupe "+M("[AC]")+" en "+M("D")+". Combien mesure "+M("\\widehat{ABD}")+" (en degrés) ?",v,"Angles à la base : "+M("(180° - "+s+"°) \\div 2 = "+N(b)+"°")+" ; la bissectrice partage "+M("\\widehat{ABC}")+" en deux : "+M(N(v)+"°")+".","iso-bissec",[GR("Mesure de "+M("\\widehat{ABC}")+" ?",b,M(N(b)+"°")+".")],[TR(b,"La bissectrice partage l'angle en DEUX angles égaux."),TR(s/ 2,"C'est l'angle en B qu'on partage, pas l'angle en A.")]);};
const isoRel=()=>{const d=pk([15,30,45,60]),b=(180-d)/ 3;if(!Number.isInteger(b))return null;
return V("Dans un triangle isocèle, l'angle au sommet mesure "+d+"° de plus que chacun des angles à la base. Combien mesure l'angle au sommet (en degrés) ?",b+d,"Trois angles « base » et "+d+"° font 180° : base "+M("(180° - "+d+"°) \\div 3 = "+b+"°")+", sommet "+M(b+d+"°")+".","iso-relation",[GR("Angle à la base ?",b,M(b+"°")+".")],[TR(b,"C'est l'angle à la base."),TR((180-d)/ 2,"Il y a deux angles à la base et un au sommet.")]);};
const aligne=()=>{const a=ri(35,80),b=180-a+pk([0,0,2,-3,4]),ok=a+b===180;
return choose("On considère trois points "+M("E")+", "+M("F")+" et "+M("I")+", et la demi-droite "+M("[FA)")+". Elle forme avec "+M("[FE)")+" un angle "+M("\\widehat{EFA} = "+a+"°")+" et avec "+M("[FI)")+" un angle adjacent "+M("\\widehat{AFI} = "+b+"°")+". Les points "+M("E")+", "+M("F")+", "+M("I")+" sont-ils alignés ?",[["Oui",ok,"Calcule la somme des deux angles."],["Non",!ok,"La somme vaut 180° : angle plat."]],"Somme : "+M(a+"° + "+b+"° = "+(a+b)+"°")+(ok?" : angle plat, les points sont alignés.":" : ce n'est pas un angle plat, ils ne sont pas alignés."),"aligne");};
const rectDouble=()=>{const k=pk([2,3,4,5]),b=90/(k+1);if(!Number.isInteger(b))return null;
return V("Le triangle "+M("ABC")+" est rectangle en "+M("C")+" et "+M("\\widehat{A}")+" est "+(k===2?"le double":k===3?"le triple":k+" fois plus grand que")+(k<=3?" de ":" ")+M("\\widehat{B}")+". Combien mesure "+M("\\widehat{A}")+" (en degrés) ?",k*b,M("\\widehat{A} + \\widehat{B} = 90°")+" et "+M("\\widehat{A} = "+k+" \\times \\widehat{B}")+" : "+M("\\widehat{B} = 90° \\div "+(k+1)+" = "+b+"°")+", "+M("\\widehat{A} = "+k*b+"°")+".","rect-double",[GR(M("\\widehat{B}")+" ?",b,M(b+"°")+".")],[TR(b,"C'est B̂."),TR(180/(k+1)*k,"Les deux angles aigus font 90° (l'angle droit est en C).")]);};
add("angtri",1,[old("angtri",1,["triangle"]),old("angtri",1,["isocele"]),rectTri,double(1),codageTri]);
add("angtri",2,[old("angtri",2,["sommet"]),rectTri,old("angtri",3,["proportion"]),double(2),codageAngle]);


const constructible=()=>{const a=ri(25,80),b=ri(30,85),ok=R.rand()<0.5,c=ok?180-a-b:180-a-b+pk([-12,-8,6,10,15]);if(c<10||a+b>=160)return null;
return choose("Léa veut tracer un triangle dont les trois angles mesurent "+M(a+"°")+", "+M(b+"°")+" et "+M(c+"°")+". Est-ce possible ?",[["Oui",ok,"Additionne les trois mesures."],["Non",!ok,"Additionne les trois mesures : compare à 180°."]],
"Somme : "+M(a+"° + "+b+"° + "+c+"° = "+(a+b+c)+"°")+(ok?" : c'est bien 180°, le triangle existe.":" : ce n'est pas 180°, aucun triangle n'a ces trois angles."),"constructible");};
globalThis.ANG6X=Object.assign(globalThis.ANG6X||{},{aligne});
add("angtri",3,[isoBissec,isoRel,constructible,rectDouble,old("angtri",3,["proportion"])]);
T6.angtri=[["Somme des angles d'un triangle",["triangle","rectangle-tri","rect-double"]],["Triangles particuliers (isocèle, équilatéral)",["isocele","sommet","iso-bissec","iso-relation"]],["Problèmes en plusieurs étapes, triangle constructible",["double*","proportion","aligne","constructible"]],["Lire le codage d'un triangle",["codage-triangle","codage-angle"]]];
C6.angtri=["Troisième angle, isocèle, triangle rectangle, un angle double","Angle au sommet, triangle rectangle, angles proportionnels, B̂ = Â + d","Isocèle et bissectrice, relation sommet / base, triangle constructible, rectangle"];



const decompose=()=>{const a=ri(2,9),b=ri(2,9),k=pk([[0.1,0.1,"0{,}1 \\times 0{,}1",0.01],[0.1,1,"0{,}1",0.1],[0.01,1,"0{,}01",0.01]]),x=r6(a*k[0]),y=r6(b*k[1]),v=r6(x*y);
return V("Calcule sans calculatrice : "+M(N(x)+" \\times "+N(y)),v,M(N(x)+" \\times "+N(y)+" = "+a+" \\times "+b+" \\times "+k[2]+" = "+a*b+" \\times "+N(k[3])+" = "+N(v))+".","petit",[GR(M(a+" \\times "+b)+" ?",a*b,M(a*b)+".")],[TR(r6(v*10),"Compte les chiffres après la virgule des deux facteurs."),TR(r6(v/ 10),"Compte les chiffres après la virgule.")]);};
const aireSimple=()=>{const a=ri(3,9),b=ri(11,49)/ 10,v=r6(a*b);
return V("Une terrasse rectangulaire mesure "+M(a+U("m"))+" sur "+M(N(b)+U("m"))+". Quelle est son aire (en m²) ?",v,M(a+" \\times "+N(b)+" = "+N(v))+" m².","aire",[],[TR(r6(2*(a+b)),"C'est le périmètre.")]);};
const commut=()=>{const x=ri(11,99)/ 10,k=pk([["0{,}01",0.01],["0{,}1",0.1],["0{,}001",0.001]]),v=r6(x*k[1]),left=R.rand()<0.5;
return V("Calcule : "+M(left?k[0]+" \\times "+N(x):N(x)+" \\times "+k[0]),v,M(k[0]+" \\times "+N(x)+" = "+N(x)+" \\times "+k[0]+" = "+N(v))+" (multiplier par "+M(k[0])+", c'est diviser par "+M(N(Math.round(1/ k[1])))+").","commut",[],[TR(r6(x/ k[1]),"Multiplier par "+k[0].replace("{,}",",")+" rend plus petit.")]);};
add("decmul",1,[old("decmul",1,["calcul"]),old("decmul",1,["achat"]),old("decmul",1,["puissance10"]),aireSimple,ordreProd7]);
add("decmul",2,[old("decmul",2,["aire","tapis"]),old("decmul",2,["tissu","fromage"]),old("decmul",2,["calcul"]),old("decmul",2,["erreur"]),decompose]);
add("decmul",3,[old("decmul",3,["carre"]),old("decmul",3,["petit"]),old("decmul",3,["grammes"]),commut]);
T6.decmul=[["Calculer un produit (posé, décomposé, par 0,1 ou 0,01)",["calcul","puissance10","petit","erreur","commut","ordre-grandeur"]],["Prix et quantités",["achat","tissu","fromage","grammes"]],["Aires de rectangles et de carrés",["aire","tapis","carre"]]];
C6.decmul=["Produit posé, prix, × 100, aire d'une terrasse","Aire, prix au mètre ou au kilo, produit, erreur, 0,4 × 0,3","Carré, petits décimaux, prix pour des grammes, 0,01 × 8,2"];


add("decadd",1,[old("decadd",1,["monnaie"]),old("decadd",1,["calcul"]),old("decadd",1,["complete"]),old("decadd",2,["ruban","colis"])]);
add("decadd",2,[old("decadd",2,["ecart-*"]),old("decadd",2,["colis","ruban","bouteille"]),old("decadd",2,["calcul"]),old("decadd",3,["budget"])]);
add("decadd",3,[old("decadd",3,["budget"]),old("decadd",3,["enchainement"]),old("decadd",3,["temperature"]),old("decadd",3,["parenthese"])]);
T6.decadd=[["Calcul posé, égalité à trou, enchaînement",["calcul","complete","enchainement","parenthese"]],["Monnaie, budget",["monnaie","budget","achats"]],["Mesures (longueurs, masses, écarts, températures)",["ecart-*","colis","ruban","bouteille","temperature","relais","randonnee"]]];
C6.decadd=["Monnaie, addition posée, égalité à trou, ruban","Écart, masses et longueurs, calcul, budget","Budget, enchaînement, température, parenthèses"];


add("ordgr",1,[old("ordgr",1,["somme","difference"]),old("ordgr",1,["arrondir"]),old("ordgr",1,["achats"]),old("ordgr",2,["produit"])]);
add("ordgr",2,[old("ordgr",2,["verifier"]),old("ordgr",2,["produit"]),old("ordgr",2,["essence"]),old("ordgr",1,["difference","somme"])]);
add("ordgr",3,[old("ordgr",3,["fois-decimal"]),old("ordgr",3,["partage"]),old("ordgr",3,["quotient"]),old("ordgr",2,["verifier"]),old("ordgr",1,["difference"])]);
T6.ordgr=[["Arrondir, estimer une somme ou une différence",["somme","difference","arrondir"]],["Estimer un produit, un quotient ; contrôler un calcul",["produit","fois-decimal","quotient","verifier"]],["Problèmes (prix, partage)",["achats","essence","partage"]]];
C6.ordgr=["Somme, arrondir, achats, produit","Contrôler, produit, essence, différence","Facteur proche de 1, partage, quotient, contrôler, différence"];


add("utemps",1,[old("utemps",1,["match","train","car","course"]),old("utemps",1,["rando","jeu","musique"]),old("utemps",1,["cuisine","film","video"]),old("utemps",2,["gps","batterie"]),un6(horlogeLire,horlogeGrande),un6(dureeUnites(1),quartHeure(1))]);
add("utemps",2,[old("utemps",2,["conv","conv-s"]),old("utemps",2,["erreur"]),old("utemps",2,["batterie","appli","trajet"]),old("utemps",2,["natation","concert","gps"]),un6(horlogePetite,horlogePetite,horlogeGrande),un6(dureeUnites(2),quartHeure(2)),anneeJours(2)]);
add("utemps",3,[old("utemps",3,["hms"]),old("utemps",3,["serie","rando"]),old("utemps",3,["train","car","avion"]),old("utemps",3,["marathon","film","concert"]),horlogeAngle,anneeJours(3)]);
T6.utemps=[["Convertir entre heures, minutes et secondes",["musique","video","film","rando","concert","hms","marathon","jeu"]],["Écriture décimale d'une durée (0,5 h = 30 min)",["gps","erreur","conv","conv-s","batterie","serie","appli","natation"]],["Durées et horaires (somme de durées, durée d'un trajet)",["train","cuisine","match","car","course","avion","trajet"]],["Lire et régler une horloge (aiguilles, affichage digital)",["horloge-*"]],["Unités de durée : jour, heure, minute, seconde ; quarts d'heure",["unites-duree","quart-heure*"]],["Années, siècles, millénaires ; années bissextiles",["annee-*","siecle","millenaire"]]];
C6.utemps=["Durées en minutes ou en secondes, durée totale, écriture décimale, lire l'heure, grande aiguille, heures dans des jours, quarts d'heure","Écriture décimale d'une durée, erreur, conversions, trajet, petite aiguille, siècles, années bissextiles","Secondes en h min s, durée en heures décimales, horaires de trajet, conversions, angle des aiguilles, jours d'une année bissextile"];


const couches=()=>{const a=ri(3,6),b=ri(2,5),c=ri(2,4);
return V("Un assemblage de cubes de 1 cm d'arête forme "+c+" couches ; chaque couche compte "+a+" rangées de "+b+" cubes. Quel est son volume (en cm³) ?",a*b*c,"Une couche : "+M(a+" \\times "+b+" = "+a*b)+" cubes ; "+M(a*b+" \\times "+c+" = "+a*b*c)+" cubes de 1 cm³.","cubes",[GR("Cubes dans une couche ?",a*b,M(a*b)+".")],[TR(a*b,"Il y a "+c+" couches."),TR(a+b+c,"On multiplie : couches × rangées × cubes par rangée.")]);};
const cubeArete=()=>{const c=ri(3,9),v=c*c*c;
return V("Calcule le volume d'un cube de "+M(N(c)+U("cm"))+" d'arête (en cm³).",v,M(N(c)+" \\times "+N(c)+" \\times "+N(c)+" = "+N(v))+" cm³.","cube-arete",[],[TR(r6(c*c),"Un volume a trois dimensions."),TR(r6(3*c),"On multiplie, on n'additionne pas."),TR(r6(6*c*c),"C'est l'aire des six faces.")]);};
const cmpPave=(lv)=>()=>{const A=[ri(3,8),ri(2,6),ri(2,9)],B=[ri(3,8),ri(2,6),ri(2,9)],va=A[0]*A[1]*A[2],vb=B[0]*B[1]*B[2];if(va===vb)return null;const v=lv===1?Math.max(va,vb):Math.abs(va-vb);
return V("Le pavé A mesure "+A.join(" cm × ")+" cm et le pavé B "+B.join(" cm × ")+" cm. "+(lv===1?"Quel est le plus grand des deux volumes (en cm³) ?":"Quelle est la différence entre leurs volumes (en cm³) ?"),v,"A : "+M(A.join(" \\times ")+" = "+va)+" cm³ ; B : "+M(B.join(" \\times ")+" = "+vb)+" cm³. "+(lv===1?"Le plus grand volume : "+M(v)+" cm³.":"Différence : "+M(Math.max(va,vb)+" - "+Math.min(va,vb)+" = "+v)+" cm³."),lv===1?"comparer-simple":"comparer",[GR("Volume de A (cm³) ?",va,M(va)+" cm³.")],[TR(lv===1?Math.min(va,vb):Math.max(va,vb),lv===1?"On demande le PLUS GRAND volume.":"On demande la différence.")]);};
const cubesDans=()=>{const c=ri(3,6);
return V("Combien de petits cubes de 1 cm d'arête faut-il pour construire un grand cube plein de "+c+" cm d'arête ?",c**3,M(c+" \\times "+c+" \\times "+c+" = "+c**3)+" petits cubes.","cubes-dans",[],[TR(c*c,"Il y a "+c+" couches de "+c*c+" cubes."),TR(6*c*c,"C'est le nombre de faces de petits cubes visibles, pas le volume.")]);};
const escalier=()=>{const n=ri(3,6),p=ri(2,4),v=(p*n*(n+1))/ 2;
return V("Un escalier est fait de cubes de 1 cm d'arête : la 1re marche a 1 cube de haut, la 2e 2 cubes, …, la "+n+"e "+n+" cubes ; chaque colonne a une profondeur de "+p+" cubes. Quel est son volume (en cm³) ?",v,"Vu de face : "+M("1 + 2 + \\ldots + "+n+" = "+(n*(n+1))/ 2)+" cubes ; profondeur "+p+" : "+M(v)+" cm³.","escalier",[GR("Nombre de cubes vus de face ?",(n*(n+1))/ 2,M((n*(n+1))/ 2)+".")],[TR((n*(n+1))/ 2,"Il faut tenir compte de la profondeur ("+p+" cubes)."),TR(n*n*p,"Les marches n'ont pas toutes la même hauteur.")]);};
const hauteur=()=>{const a=ri(3,8),b=ri(2,6),h=ri(2,9),V0=a*b*h;
return V("Un pavé a un volume de "+M(V0+U("cm")+"^3")+" ; sa base est un rectangle de "+a+" cm sur "+b+" cm. Quelle est sa hauteur (en cm) ?",h,"Base : "+M(a+" \\times "+b+" = "+a*b)+" cm² ; hauteur "+M(V0+" \\div "+a*b+" = "+h)+" cm.","hauteur",[GR("Aire de la base (cm²) ?",a*b,M(a*b)+" cm².")],[TR(V0/ a,"Divise par l'aire de la base ("+a+" × "+b+")."),TR(V0-a-b,"On divise le volume par l'aire de la base.")]);};
const boiteCubes=()=>{const c=pk([2,3]),a=c*ri(3,6),b=c*ri(2,4),h=c*ri(2,3),n=(a/ c)*(b/ c)*(h/ c);
return V("Une boîte en forme de pavé mesure "+a+" cm × "+b+" cm × "+h+" cm. Combien de cubes de "+c+" cm d'arête peut-on y ranger, au maximum ?",n,"Dans chaque direction : "+M(a/ c+" \\times "+b/ c+" \\times "+h/ c+" = "+n)+" cubes.","boite-cubes",[GR("Combien de cubes sur la longueur ?",a/ c,M(a/ c)+".")],[TR(a*b*h,"Les cubes ont "+c+" cm d'arête, pas 1 cm."),TR((a*b*h)/ c,"Un cube de "+c+" cm a un volume de "+c**3+" cm³.")]);};
add("volpave",1,[gen("volpave",1,"pave"),couches,cubeArete,cmpPave(1)]);
add("volpave",2,[cubesDans,escalier,cmpPave(2),cubeArete,gen("volpave",1,"pave")]);
add("volpave",3,[hauteur,boiteCubes,escalier,cmpPave(2)]);
T6.volpave=[["Volume d'un assemblage de cubes (cm³)",["cubes","cubes-dans","escalier"]],["Volume du pavé et du cube",["pave","cube-arete","hauteur"]],["Comparer des volumes, ranger des cubes",["comparer*","boite-cubes"]]];
C6.volpave=["Volume d'un pavé, couches de cubes, cube, comparer","Cubes dans un cube, escalier, différence de volumes, cube, pavé","Hauteur d'un pavé, cubes dans une boîte, escalier, comparer"];


const PI=3.14;
const perimR=(lv)=>()=>{const r=lv===1?ri(2,9):ri(11,45)/ 2,isD=R.rand()<0.5,d=r6(2*r),v=r6(PI*d);
return V("Calcule le périmètre d'un cercle de "+(isD?"diamètre "+M(N(d)+U("cm")):"rayon "+M(N(r)+U("cm")))+", avec "+M("\\pi \\approx 3{,}14")+" (en cm).",v,M("P = \\pi \\times D \\approx 3{,}14 \\times "+N(d)+" = "+N(v))+" cm.","perim-rayon",isD?[]:[GR("Diamètre (cm) ?",d,M(N(d))+" cm.")],[TR(r6(PI*r),"\\(P = \\pi \\times D\\), et le diamètre est le DOUBLE du rayon."),TR(r6(PI*r*r),"C'est une aire ; on demande le périmètre."),TR(r6(PI*4*r),"\\(P = 2 \\times \\pi \\times R\\).")]);};
const rayonDiam=()=>{const d=ri(5,29),half=R.rand()<0.5;
return V(half?"Le diamètre d'un cercle mesure "+d+" cm. Combien mesure son rayon (en cm) ?":"Le rayon d'un cercle mesure "+M(N(d/ 2)+U("cm"))+". Combien mesure la plus longue corde de ce cercle (en cm) ?",half?d/ 2:d,half?"Le rayon est la moitié du diamètre : "+M(N(d/ 2))+" cm.":"La plus longue corde est un diamètre, le double du rayon : "+M(d)+" cm.",half?"diametre":"corde",[],[TR(half?2*d:d/ 2,half?"Rayon = diamètre ÷ 2.":"Diamètre = 2 × rayon.")]);};
const appartient=()=>{const r=ri(2,6),d=pk([r,r,r-1,r+1,r-0.5]),inC=d===r;
return choose("Le cercle "+M("\\mathcal{C}")+" a pour centre "+M("O")+" et pour rayon "+r+" cm. On sait que "+M("OA = "+N(d)+U("cm"))+". Où se trouve le point "+M("A")+" ?",[["Sur le cercle",inC,"OA = "+r+" cm exactement ?"],["À l'intérieur du disque, pas sur le cercle",d<r,"Compare OA au rayon."],["À l'extérieur du disque",d>r,"Compare OA au rayon."]],inC?"OA est égal au rayon : A est sur le cercle.":d<r?"OA est inférieur au rayon : A est dans le disque, pas sur le cercle.":"OA est supérieur au rayon : A est hors du disque.","appartient");};
const disquePts=()=>{const r=ri(3,6),L=[r-0.5,r,r+0.2,1,r+1,r-2].map(r6),v=L.filter((x)=>x<=r).length;
return V("Le disque "+M("\\mathcal{D}")+" a pour centre "+M("O")+" et pour rayon "+r+" cm. On connaît : "+L.map((x,i)=>M("O"+"ABCDEF"[i]+" = "+N(x)+U("cm"))).join(" ; ")+". Combien de ces points appartiennent au disque ?",v,"Un point appartient au disque si sa distance à "+M("O")+" est inférieure ou égale à "+r+" cm : "+v+" points (celui à exactement "+r+" cm compris).","disque-points",[],[TR(v-1,"Un point du cercle (distance égale au rayon) appartient au disque."),TR(v+1,"Une distance plus grande que le rayon : hors du disque.")]);};
const roue=()=>{const d=pk([50,60,70,40,65]),v=r6((PI*d)/ 100);
return V("Une roue de vélo a un diamètre de "+d+" cm. Quelle distance parcourt-elle en un tour (en m), avec "+M("\\pi \\approx 3{,}14")+" ?",v,M("3{,}14 \\times "+d+" = "+N(r6(PI*d)))+" cm, soit "+M(N(v))+" m.","roue",[GR("En cm ?",r6(PI*d),M(N(r6(PI*d)))+" cm.",0.01)],[TR(r6(PI*d),"Réponse en mètres : 1 m = 100 cm."),TR(r6((PI*d)/ 200),"En un tour, la roue parcourt π × D.")]);};
const diamFromP=()=>{const d=ri(3,25),P=r6(PI*d);
return V("Un cercle a un périmètre de "+M(N(P)+U("cm"))+" (avec "+M("\\pi \\approx 3{,}14")+"). Quel est son diamètre (en cm) ?",d,M("D = P \\div 3{,}14 = "+N(P)+" \\div 3{,}14 = "+d)+" cm.","diametre-p",[],[TR(d/ 2,"C'est le rayon ; on demande le diamètre."),TR(r6(P*PI),"On divise par π.")]);};
const toursRoue=()=>{const d=pk([50,60,40]),D=pk([100,200,50]),c=r6(PI*d),n=Math.floor((D*100)/ c);
return V("Une roue de "+d+" cm de diamètre roule sur "+D+" m. Combien de tours complets fait-elle (avec "+M("\\pi \\approx 3{,}14")+") ?",n,"Un tour : "+M("3{,}14 \\times "+d+" = "+N(c))+" cm ; "+M(D*100+" \\div "+N(c)+" \\approx "+N(+((D*100)/ c).toFixed(2)))+" : "+M(n)+" tours complets.","tours-roue",[GR("Longueur d'un tour (cm) ?",c,M(N(c))+" cm.",0.01)],[TR(n+1,"Le dernier tour n'est pas complet."),TR(Math.floor(D/ c),"Convertis "+D+" m en cm.")]);};
const chevre=()=>{const c=pk([4,5,6,8,10]),v=r6(2*PI*c);
return V("Une chèvre est attachée à un piquet par une corde de "+c+" m. Elle broute toute l'herbe qu'elle peut atteindre. Quelle est la longueur du bord de la zone broutée (en m), avec "+M("\\pi \\approx 3{,}14")+" ?",v,"La zone est un disque de rayon "+c+" m ; son bord est un cercle : "+M("2 \\times 3{,}14 \\times "+c+" = "+N(v))+" m.","chevre",[GR("Diamètre de la zone (m) ?",2*c,M(2*c)+" m.")],[TR(r6(PI*c),"La corde est un RAYON : "+M("D = 2 \\times "+c)+"."),TR(r6(PI*c*c),"On demande la longueur du bord, pas l'aire.")]);};
const couronne=()=>{const r1=ri(2,4),r2=r1+ri(2,3),L=[r1-1,r1+0.5,r2,r2+1,(r1+r2)/ 2,r1].map(r6),v=L.filter((x)=>x>r1&&x<=r2).length;
return V("Deux cercles ont le même centre "+M("O")+" et des rayons de "+r1+" cm et "+r2+" cm. Distances à "+M("O")+" : "+L.map((x,i)=>M("O"+"ABCDEF"[i]+" = "+N(x))).join(" ; ")+" (en cm). Combien de ces points sont dans le grand disque mais pas dans le petit ?",v,"Il faut une distance plus grande que "+r1+" cm et au plus "+r2+" cm : "+v+" points.","couronne",[],[TR(v+1,"Un point à exactement "+r1+" cm est dans le petit disque."),TR(v-1,"Un point à exactement "+r2+" cm est dans le grand disque.")]);};
const rayons=()=>{const D=pk([12,18,24,30,36]),k=pk([[2,"la moitié"],[3,"le tiers"]]),r=D/ k[0];
return V("Le rayon du cercle "+M("\\mathcal{C}_1")+" est "+k[1]+" du diamètre du cercle "+M("\\mathcal{C}_2")+", qui mesure "+D+" cm. Quel est le diamètre de "+M("\\mathcal{C}_1")+" (en cm) ?",2*r,"Rayon de "+M("\\mathcal{C}_1")+" : "+M(D+" \\div "+k[0]+" = "+r)+" cm ; diamètre : "+M("2 \\times "+r+" = "+2*r)+" cm.","rayons",[GR("Rayon de "+M("\\mathcal{C}_1")+" (cm) ?",r,M(r)+" cm.")],[TR(r,"C'est le rayon ; on demande le diamètre."),TR(D,"Le rayon de C₁ est "+k[1]+" de "+D+" cm.")]);};
add("disque",1,[roue,rayonDiam,appartient,perimR(1)]);
add("disque",2,[roue,rayonDiam,disquePts,diamFromP]);
add("disque",3,[toursRoue,chevre,couronne,rayons,perimR(3)]);
T6.disque=[["Périmètre d'un cercle (π ≈ 3,14)",["perim-*","roue","diametre-p","tours-roue","chevre"]],["Rayon, diamètre, corde",["diametre","corde","rayons"]],["Cercle et disque comme ensembles de points",["appartient","disque-points","couronne"]]];
C6.disque=["Périmètre, rayon et diamètre, point sur le cercle","Tour de roue, plus longue corde, points du disque, diamètre à partir du périmètre","Nombre de tours, chèvre, entre deux cercles, périmètre"];





const adjacentSec=()=>{const a=ri(25,85);
return V("Deux droites sécantes forment un angle de "+M(a+"°")+". Combien mesure un angle qui lui est adjacent (en degrés) ?",180-a,"Deux angles adjacents formés par deux droites sécantes sont supplémentaires : "+M("180° - "+a+"° = "+(180-a)+"°")+".","adjacent",[],[TR(a,"L'angle OPPOSÉ par le sommet a la même mesure ; l'angle adjacent est supplémentaire."),TR(90-a,"Supplémentaires : la somme vaut 180°.")].filter((t)=>t.v>0));};
const bissec=(lv)=>()=>{if(lv===2){const a=2*ri(26,84);return V("On trace la bissectrice d'un angle de "+M(a+"°")+". Combien mesure chacun des deux angles obtenus (en degrés) ?",a/ 2,"La bissectrice partage l'angle en deux angles adjacents égaux : "+M(a+"° \\div 2 = "+a/ 2+"°")+".","bissectrice",[],[TR(180-a,"La bissectrice partage l'angle en DEUX.")]);}
const z=ri(18,75)+pk([0,0.5]);return V(M("[Oz)")+" est la bissectrice de l'angle "+M("\\widehat{xOy}")+" et "+M("\\widehat{xOz} = "+N(z)+"°")+". Combien mesure "+M("\\widehat{xOy}")+" (en degrés) ?",r6(2*z),M("\\widehat{xOy} = 2 \\times \\widehat{xOz} = "+N(r6(2*z))+"°")+".","bissectrice2",[],[TR(z/ 2,"xOz est la MOITIÉ de xOy."),TR(r6(180-z),"La bissectrice partage xOy en deux angles égaux.")]);};
const quatre=()=>{const a=ri(25,85);
return V("Deux droites sécantes forment quatre angles. L'un d'eux mesure "+M(a+"°")+". Combien mesure le plus grand des quatre angles (en degrés) ?",180-a,"Les angles opposés par le sommet ont la même mesure ; deux angles adjacents sont supplémentaires : "+M(a+"°")+", "+M(180-a+"°")+", "+M(a+"°")+", "+M(180-a+"°")+".","quatre-angles",[],[TR(360-a,"Chaque angle est inférieur à 180°."),TR(a,"C'est le plus petit.")]);};
const supRel=()=>{const k=pk([2,3,4,5]),b=180/(k+1);if(!Number.isInteger(b))return null;
return V("Les angles "+M("\\widehat{AOB}")+" et "+M("\\widehat{BOC}")+" sont adjacents et supplémentaires, et "+M("\\widehat{AOB}")+" mesure "+k+" fois "+M("\\widehat{BOC}")+". Combien mesure "+M("\\widehat{AOB}")+" (en degrés) ?",k*b,M("\\widehat{AOB} + \\widehat{BOC} = 180°")+" : "+(k+1)+" parts égales, "+M("\\widehat{BOC} = "+b+"°")+", "+M("\\widehat{AOB} = "+k*b+"°")+".","sup-relation",[GR(M("\\widehat{BOC}")+" ?",b,M(b+"°")+".")],[TR(b,"C'est BOC."),TR((90/(k+1))*k,"Supplémentaires : 180°, pas 90°.")]);};
const horloge=()=>{const h=ri(1,6);
return V("Quel angle (le plus petit) forment les deux aiguilles d'une horloge à "+h+" h pile (en degrés) ?",30*h,"Le cadran (360°) est partagé en 12 heures de "+M("30°")+" : "+M(h+" \\times 30° = "+30*h+"°")+".","horloge",[GR("Angle entre deux chiffres consécutifs du cadran ?",30,M("360° \\div 12 = 30°")+".")],[TR(6*h,"Entre deux heures il y a 30°, pas 6°."),TR(360-30*h,"On demande le plus petit angle.")].filter((t)=>t.v!==30*h));};
const rapLect=()=>{let a,b;do{a=5*ri(1,12);b=5*ri(8,34);}while(b-a<25||b-a===90);
return V("On mesure l'angle "+M("\\widehat{AOB}")+" avec un rapporteur bien placé (centre en "+M("O")+") : sur la même graduation, la demi-droite "+M("[OA)")+" passe par "+M(a)+" et la demi-droite "+M("[OB)")+" par "+M(b)+". Combien mesure l'angle "+M("\\widehat{AOB}")+" (en degrés) ?",b-a,
"L'angle est l'écart entre les deux graduations : "+M(b+"° - "+a+"° = "+(b-a)+"°")+".","rapporteur-lecture",[GR("Écart entre "+b+" et "+a+" ?",b-a,M(b-a+"°")+".")],[TR(b,"[OA) ne passe pas par 0 : il faut retirer "+a+"°."),TR(a+b,"On fait la différence des deux graduations, pas la somme.")]);};
const rapFaux=()=>{const e=5*ri(3,16)+pk([0,2,3]),obt=R.rand()<0.5,v=180-e;
return V((obt?"L'angle "+M("\\widehat{xOy}")+" est obtus":"L'angle "+M("\\widehat{xOy}")+" est aigu")+", mais Inès lit "+M((obt?e:v)+"°")+" sur son rapporteur : elle s'est trompée de graduation (intérieure ou extérieure). Quelle est la vraie mesure de "+M("\\widehat{xOy}")+" (en degrés) ?",obt?v:e,
"Les deux graduations du rapporteur donnent deux nombres dont la somme fait 180°. "+(obt?"Un angle obtus mesure plus de 90° : "+M("180° - "+e+"° = "+v+"°"):"Un angle aigu mesure moins de 90° : "+M("180° - "+v+"° = "+e+"°"))+".","rapporteur-erreur",
[GR("Somme des deux nombres lus sur les deux graduations, pour une même demi-droite ?",180,M("180°")+".")],[TR(obt?e:v,"Un angle "+(obt?"obtus mesure plus":"aigu mesure moins")+" de 90° : cette lecture ne convient pas."),TR(obt?360-e:90-e,"Les deux graduations se complètent à 180°.")].filter((t)=>t.v>0));};
const aiguille=(lv)=>()=>{if(lv===2){const m=pk([10,15,20,25,35,40,45,50]);
return V("De combien de degrés tourne la grande aiguille d'une horloge en "+m+" minutes ?",6*m,"En 60 minutes, la grande aiguille fait un tour complet (360°) : 1 minute = "+M("360° \\div 60 = 6°")+", donc "+M(m+" \\times 6° = "+6*m+"°")+".","aiguille-minutes",
[GR("De combien de degrés tourne-t-elle en 1 minute ?",6,M("6°")+".")],[TR(360-6*m,"On demande l'angle parcouru par l'aiguille, pas ce qui reste du tour."),TR(m,"Une minute ne vaut pas 1° : 360° ÷ 60 = 6°.")]);}
const h=ri(8,16),a=5*ri(0,5),d=5*ri(5,9),b=a+d;
return V("Un cours commence à "+h+" h "+String(a).padStart(2,"0")+" et se termine à "+h+" h "+b+". De quel angle (en degrés) a tourné la grande aiguille de l'horloge de la classe ?",6*d,"Durée : "+M(b+" - "+a+" = "+d)+" min ; 1 minute = 6° : "+M(d+" \\times 6° = "+6*d+"°")+".","aiguille-duree",
[GR("Durée du cours (min) ?",d,M(d)+" min."),GR("Angle (°) ?",6*d,M(6*d+"°")+".")],[TR(6*b,"Calcule d'abord la DURÉE ("+b+" − "+a+")."),TR(d,"1 minute = 6° : multiplie la durée par 6.")]);};
const natureDouble=()=>{const a=pk([ri(30,44),ri(46,89),ri(91,120)].filter((x)=>x!==45)),k=pk([2,2,3]),v=k*a;
const typ=v<90?1:v===90?2:v<180?3:v===180?4:5;
return choose("Un angle mesure "+M(a+"°")+". On construit un angle "+(k===2?"deux":"trois")+" fois plus grand. De quelle nature est ce nouvel angle ?",[["aigu",typ===1,"Aigu : moins de 90°."],["droit",typ===2,"Droit : exactement 90°."],["obtus",typ===3,"Obtus : entre 90° et 180°."],["plat",typ===4,"Plat : exactement 180°."],["rentrant (plus grand qu'un angle plat)",typ===5,"Plus de 180°."]],
M(k+" \\times "+a+"° = "+v+"°")+" : "+(typ===1?"moins de 90°, angle aigu":typ===2?"angle droit":typ===3?"entre 90° et 180°, angle obtus":typ===4?"angle plat":"plus de 180°, angle rentrant")+".","nature-double");};
const fracTour=()=>{const[n,d,de]=pk([[1,4,"tour"],[1,3,"tour"],[1,6,"tour"],[3,4,"tour"],[2,3,"tour"],[1,8,"tour"],[1,3,"angle plat"],[2,3,"angle plat"],[1,4,"angle plat"],[2,5,"angle plat"],[1,3,"angle droit"],[2,3,"angle droit"]]),T=de==="tour"?360:de==="angle plat"?180:90,v=(T/ d)*n;
return V("Combien de degrés mesure un angle égal "+(n===1?"au "+(d===3?"tiers":d===4?"quart":d===6?"sixième":"huitième"):"aux "+(n===2?"deux":"trois")+" "+(d===3?"tiers":d===4?"quarts":"cinquièmes"))+" "+(de==="tour"?"d'un tour complet":de==="angle plat"?"d'un angle plat":"d'un angle droit")+" ?",v,
(de==="tour"?"Un tour complet":de==="angle plat"?"Un angle plat":"Un angle droit")+" mesure "+M(T+"°")+" : "+M(T+"° \\div "+d+(n>1?" \\times "+n:"")+" = "+v+"°")+".","fraction-tour",
[GR((de==="tour"?"Un tour complet":de==="angle plat"?"Un angle plat":"Un angle droit")+" mesure combien de degrés ?",T,M(T+"°")+".")],[TR(T/ d,n>1?"Il en faut "+n+" parts.":"Relis la fraction."),TR(de==="tour"?(180/ d)*n:(360/ d)*n,de==="tour"?"Un tour complet fait 360°, pas 180°.":"Relis : la fraction porte sur "+(de==="angle plat"?"180°":"90°")+".")].filter((t)=>t.v!==v));};
globalThis.ANG6X=Object.assign(globalThis.ANG6X||{},{adjacentSec,quatre,supRel});
add("angtype",1,[gen("angtype",1,"plat-partage"),rapLect,gen("angtype",3,"types"),fracTour]);
add("angtype",2,[gen("angtype",2,"tour"),bissec(2),rapFaux,aiguille(2),gen("angtype",3,"types")]);
add("angtype",3,[bissec(3),horloge,aiguille(3),natureDouble,rapFaux]);
T6.angtype=[["Types d'angles (aigu, obtus, droit, plat, plein)",["types","horloge"]],["Mesurer un angle au rapporteur (lecture, choix de la graduation)",["rapporteur-*","nature-double"]],["Partager un angle (bissectrice, angle plat, tour complet, aiguilles)",["plat-partage","tour","bissectrice*","aiguille-*","fraction-tour"]]];
C6.angtype=["Angle plat partagé, lecture au rapporteur, types d'angles, fraction de tour","Tour complet, bissectrice, erreur de graduation, grande aiguille, types d'angles","Bissectrice, horloge, durée et grande aiguille, nature du double, erreur de graduation"];


const mixteDec=()=>{const e=ri(1,9),[n,d]=pk([[1,4],[3,4],[1,2],[1,5],[3,5],[7,10],[1,8],[3,8],[9,20]]),v=r6(e+n/ d);
return V("Écris le nombre mixte "+M(e+" + "+Fr(n,d))+" sous forme d'un nombre décimal.",v,M(Fr(n,d)+" = "+N(n/ d))+", donc "+M(e+" + "+Fr(n,d)+" = "+N(v))+".","mixte-dec",[],[TR(r6(e+n/ 10),n+"/"+d+" n'est pas 0,"+n+"."),TR(r6(e*n/ d),"C'est une SOMME : "+e+" + …")]);};
const quotDec=()=>{const[n,d]=pk([[11,8],[7,8],[9,16],[13,20],[17,25],[5,16],[21,8],[3,40]]);
return V("Écris "+M(Fr(n,d))+" sous forme d'un nombre décimal (division posée).",r6(n/ d),M(n+" \\div "+d+" = "+N(r6(n/ d)))+".","f2d3",[],[TR(r6(d/ n),"C'est \\("+n+" \\div "+d+"\\)."),TR(+(n+"."+d),"Une fraction n'est pas « numérateur virgule dénominateur ».")]);};
const f2p3=()=>{const[n,d]=pk([[3,25],[7,20],[9,50],[13,25],[17,20],[3,5],[11,50],[1,25]]),v=(n*100)/ d;
return V("Écris "+M(Fr(n,d))+" sous forme de pourcentage. (donne seulement le nombre)",v,M(Fr(n,d)+" = "+Fr(v,100)+" = "+v+"\\,\\%")+" (on multiplie par "+100/ d+").","f2p3",[GR("Par combien multiplier "+d+" pour obtenir 100 ?",100/ d,M(100/ d)+".")],[TR(n,"Écris d'abord la fraction sur 100."),TR(r6(n/ d),"C'est l'écriture décimale ; on demande le pourcentage.")]);};
const compare3=()=>{const a=ri(11,19)/ 20,b=r6(Math.round(a*100+pk([-3,3,4,-4]))/ 100),c=Math.round(a*100)+pk([-2,2,6,-6]),L=[[M(Fr(Math.round(a*20),20)),a],[M(N(b)),b],[M(c+"\\,\\%"),c/ 100]];const vs=L.map((x)=>x[1]);if(new Set(vs).size<3)return null;const mx=Math.max(...vs);
return V("Quel est le plus grand de ces nombres : "+sh(L).map((x)=>x[0]).join(" ; ")+" ? Donne-le en nombre décimal.",mx,"En décimal : "+L.map((x)=>M(N(x[1]))).join(" ; ")+" : le plus grand est "+M(N(mx))+".","compare3",[],[TR(Math.min(...vs),"On demande le PLUS GRAND."),TR(c,"Écris le pourcentage en nombre décimal : "+c+" % = "+c+" ÷ 100.")]);};


const isDec=(n,d)=>{let q=d/ gcd(n,d);while(q%2===0)q/=2;while(q%5===0)q/=5;return q===1;};
const natureFr=()=>{const k=ri(0,2);let n,d;
if(k===0){d=pk([3,4,6,7,9]);n=d*ri(2,9);}else if(k===1)[n,d]=pk([[7,4],[3,5],[9,20],[11,8],[13,10],[17,25],[21,50],[5,8]]);else[n,d]=pk([[2,3],[5,7],[4,9],[7,6],[5,3],[11,12],[8,9],[10,7]]);
const sol=k===0?M(n+" \\div "+d+" = "+n/ d)+" : la division tombe juste, c'est un nombre entier.":k===1?M(n+" \\div "+d+" = "+N(n/ d))+" : la division s'arrête après la virgule, c'est un nombre décimal non entier.":"La division "+M(n+" \\div "+d)+" ne s'arrête jamais ("+M(N(Math.floor((n/ d)*1000)/ 1000))+"…) : "+M(Fr(n,d))+" n'est pas un nombre décimal.";
return choose("La fraction "+M(Fr(n,d))+" représente :",[["un nombre entier",k===0,"Fais la division "+n+" ÷ "+d+" : elle ne tombe pas juste."],["un nombre décimal non entier",k===1,k===0?"La division tombe juste, sans virgule : c'est un entier.":"Pose la division : elle ne s'arrête jamais."],["un nombre qui n'est pas décimal",k===2,"Pose la division : elle s'arrête, donc le quotient est décimal."]],sol,"nature-fraction");};
const natureCompte=()=>{const L=sh([[12,4],[18,6],[21,7],[7,4],[3,5],[9,20],[11,8],[2,3],[5,7],[4,9],[7,6],[5,3],[8,9]]).slice(0,5),D=L.filter((f)=>isDec(f[0],f[1])),E=L.filter((f)=>f[0]%f[1]===0),v=D.length;
if(!v||v===5||!E.length)return null;
return V("Combien de ces fractions représentent un nombre décimal (un entier est aussi un nombre décimal) : "+L.map((f)=>M(Fr(f[0],f[1]))).join(" ; ")+" ?",v,
"Décimaux : "+D.map((f)=>M(Fr(f[0],f[1])+" = "+N(f[0]/ f[1]))).join(" ; ")+". Pour "+L.filter((f)=>!isDec(f[0],f[1])).map((f)=>M(Fr(f[0],f[1]))).join(", ")+", la division ne s'arrête jamais.","nature-compte",
[GR("Combien de ces fractions sont des nombres entiers ?",E.length,E.map((f)=>M(Fr(f[0],f[1])+" = "+f[0]/ f[1])).join(" ; ")+"."),GR("Combien sont des décimaux non entiers ?",v-E.length,(D.filter((f)=>f[0]%f[1]).map((f)=>M(Fr(f[0],f[1])+" = "+N(f[0]/ f[1]))).join(" ; ")||"Aucune")+".")],
[TR(v-E.length,"Les entiers sont aussi des nombres décimaux : compte-les."),TR(5-v,"On compte les fractions qui SONT des nombres décimaux.")].filter((t)=>t.v!==v));};
add("fracconv",1,[old("fracconv",1,["test","sport","billes"]),old("fracconv",1,["f2d"]),old("fracconv",1,["p2d"]),old("fracconv",1,["d2f"])]);
add("fracconv",2,[old("fracconv",2,["p2f"]),old("fracconv",2,["compare"]),old("fracconv",2,["f2p"]),mixteDec,natureFr]);
add("fracconv",3,[mixteDec,f2p3,compare3,quotDec,natureCompte]);
T6.fracconv=[["Fraction ↔ nombre décimal (nombre mixte, quotient ; entier, décimal ou non décimal)",["f2d*","d2f","mixte-dec","nature-*"]],["Pourcentage ↔ fraction ↔ décimal",["p2d","p2f","f2p*"]],["Comparer des écritures ; proportion en situation",["test","sport","billes","compare*"]]];
C6.fracconv=["Proportion en situation, fraction en décimal, pourcentage en décimal, décimal en fraction","Pourcentage en fraction, comparer, fraction en pourcentage, nombre mixte","Nombre mixte, fraction en pourcentage, comparer trois écritures, quotient décimal"];




const pickRe=(id,lv,re,ctx,no)=>()=>{for(let t=0;t<60;t++){let q=null;try{q=GEN[id](lv);}catch(e){q=null;}if(q&&ok6(q)&&re.test(String(q.q))&&(!no||!no.test(String(q.q))))return Object.assign({},q,{ctx});}return null;};
const D6=(v)=>N(v).replace("{,}",",").replace(/\\,/g," ");


const distAxe=(lv)=>()=>{const d=ri(12,58)/ 10;
if(lv===1)return V("Le point "+M("A")+" est à "+M(N(d)+U("cm"))+" de la droite "+M("(d)")+". "+M("A'")+" est son symétrique par rapport à "+M("(d)")+". Combien mesure "+M("AA'")+" (en cm) ?",r6(2*d),M("(d)")+" est la médiatrice de "+M("[AA']")+" : "+M("AA' = 2 \\times "+N(d)+" = "+N(r6(2*d)))+" cm.","distance-axe",[],[TR(d,"C'est la distance de A à l'axe ; A' est aussi loin de l'autre côté.")]);
return V("Un point "+M("A")+" et son symétrique "+M("A'")+" par rapport à la droite "+M("(d)")+" sont à "+M(N(r6(2*d))+U("cm"))+" l'un de l'autre. À quelle distance de "+M("(d)")+" se trouve "+M("A")+" (en cm) ?",d,M("(d)")+" passe par le milieu de "+M("[AA']")+" : "+M(N(r6(2*d))+" \\div 2 = "+N(d))+" cm.","distance-axe2",[],[TR(r6(2*d),"C'est la distance AA' ; l'axe est au milieu."),TR(r6(4*d),"On partage AA' en deux.")]);};
const moitieInv=()=>{const a=ri(21,49)/ 10,b=ri(21,49)/ 10,c=ri(21,49)/ 10,P=r6(2*(a+b+c));
return V("Une figure est symétrique par rapport à la droite "+M("(d)")+" ; son périmètre est de "+M(N(P)+U("cm"))+". On n'en dessine que la moitié : un polygone dont un côté est posé sur "+M("(d)")+" ; deux de ses autres côtés mesurent "+M(N(a)+U("cm"))+" et "+M(N(b)+U("cm"))+". Combien mesure le dernier côté (ni sur l'axe, ni donné) (en cm) ?",c,
"Le contour de la figure entière est formé deux fois des trois côtés extérieurs : "+M(N(P)+" \\div 2 = "+N(r6(P/ 2)))+" cm ; "+M(N(r6(P/ 2))+" - "+N(a)+" - "+N(b)+" = "+N(c))+" cm.","moitie-inverse",[GR("Somme des trois côtés extérieurs d'une moitié (en cm) ?",r6(P/ 2),M(N(r6(P/ 2)))+" cm.")],[TR(r6(P-a-b),"Le périmètre compte DEUX fois chaque côté extérieur : divise d'abord par 2.")]);};
add("symax",1,[old("symax",1,["axes-*"]),old("symax",1,["conserve-longueur","conserve-angle"]),old("symax",1,["quadrillage-*"]),distAxe(1),codageNature(1)]);
add("symax",2,[old("symax",2,["droite-graduee"]),old("symax",2,["moitie-perimetre"]),old("symax",2,["isocele-axe"]),distAxe(2),old("symax",1,["axes-hexagone","axes-octogone","axes-pentagone","axes-losange"]),codageAxes]);
add("symax",3,[old("symax",3,["completer-cases"]),old("symax",3,["recoller-rectangle"]),old("symax",3,["deux-axes"]),moitieInv,codageNature(3)]);
T6.symax=[["Axes de symétrie d'une figure (compter, compléter)",["axes-*","completer-cases"]],["La symétrie conserve longueurs et angles",["conserve-*","moitie-*","recoller-rectangle","isocele-axe"]],["Symétrique d'un point (quadrillage, droite graduée, distance à l'axe)",["quadrillage-*","droite-graduee","deux-axes","distance-axe*"]],["Lire le codage : carré, rectangle, losange",["codage-nature*","codage-axes"]]];
C6.symax=["Axes d'une figure, longueurs et angles conservés, quadrillage, distance à l'axe","Droite graduée, moitié de figure, triangle isocèle, distance à l'axe, axes des polygones réguliers","Compléter une figure, rectangle recollé, deux axes, côté manquant d'une moitié"];


const isoSommet=()=>{const m=pk([36,44,52,64,76,82,96,104,112,128]),t=(180-m)/ 2;
return V("Le point "+M("M")+" est sur la médiatrice du segment "+M("[AB]")+" (et pas sur "+M("[AB]")+"). L'angle "+M("\\widehat{AMB}")+" mesure "+M(m+"°")+". Quelle est la mesure de l'angle "+M("\\widehat{MAB}")+" (en degrés) ?",t,M("MA = MB")+" : le triangle "+M("MAB")+" est isocèle en "+M("M")+", ses angles à la base sont égaux : "+M("(180° - "+m+"°) \\div 2 = "+t+"°")+".","isocele-sommet",[GR("Somme des deux angles à la base ?",180-m,M("180 - "+m+" = "+(180-m))+"°.")],[TR(180-m,"Les DEUX angles à la base se partagent "+(180-m)+"°."),TR(m/ 2,"On partage 180° − "+m+"°, pas "+m+"°.")]);};


const concPerim=()=>{const a=ri(25,69)/ 10,bc=ri(20,Math.floor(19*a))/ 10;if(bc>=2*a-0.2)return null;const P=r6(2*a+bc);
return V("Les médiatrices de "+M("[AB]")+" et de "+M("[AC]")+" du triangle "+M("ABC")+" se coupent au point "+M("O")+". On sait que "+M("OA = "+N(a))+" cm et "+M("BC = "+N(bc))+" cm. Quel est le périmètre du triangle "+M("OBC")+" (en cm) ?",P,
M("O")+" est sur la médiatrice de "+M("[AB]")+" : "+M("OB = OA = "+N(a))+" cm ; sur celle de "+M("[AC]")+" : "+M("OC = OA = "+N(a))+" cm. Périmètre : "+M(N(a)+" + "+N(a)+" + "+N(bc)+" = "+N(P))+" cm.","circonscrit-perimetre",
[GR("Combien mesure "+M("OB")+" (en cm) ?",a,M("OB = OA")+" (médiatrice de "+M("[AB]")+")."),GR("Combien mesure "+M("OC")+" (en cm) ?",a,M("OC = OA")+" (médiatrice de "+M("[AC]")+").")],
[TR(r6(a+bc),"Il faut "+M("OB")+" ET "+M("OC")+" : les deux valent "+M("OA")+"."),TR(r6(3*a),"Le troisième côté de "+M("OBC")+" est "+M("[BC]")+".")]);};
const concQcm=()=>{const[P,Q,S]=sh(["A","B","C"]),so=(a,b)=>[a,b].sort().join(""),x=so(P,Q),y=so(Q,S),z=so(P,S);
return choose("Dans le triangle "+M("ABC")+", les médiatrices des segments "+M("["+x+"]")+" et "+M("["+y+"]")+" se coupent au point "+M("O")+". Que peut-on dire de la médiatrice du segment "+M("["+z+"]")+" ?",
sh([["Elle passe aussi par "+M("O")+".",true,""],["Elle est parallèle à "+M("("+x+")")+".",false,"Les trois médiatrices d'un triangle sont concourantes."],["Elle passe par le milieu de "+M("["+x+"]")+".",false,"Elle passe par le milieu de "+M("["+z+"]")+", et par le point de concours des deux autres."],["Elle ne coupe aucune des deux autres.",false,"Les trois médiatrices d'un triangle se coupent en un même point."]]),
M("OA = OB = OC")+" : "+M("O")+" est à égale distance de "+M(P)+" et de "+M(S)+", donc il est sur la médiatrice de "+M("["+z+"]")+". Les trois médiatrices sont concourantes (centre du cercle circonscrit).","circonscrit-concours");};
add("mediatrice",1,[old("mediatrice",1,["milieu"]),old("mediatrice",1,["perimetre"]),old("mediatrice",1,["somme"]),old("mediatrice",2,["circonscrit-*"])]);
add("mediatrice",2,[old("mediatrice",2,["droite-graduee"]),old("mediatrice",2,["isocele-angle"]),old("mediatrice",2,["circonscrit-*"]),old("mediatrice",3,["perimetre-inverse"]),concQcm]);
add("mediatrice",3,[old("mediatrice",3,["perimetre-inverse"]),old("mediatrice",3,["cerf-volant"]),old("mediatrice",3,["graduee-inverse"]),isoSommet,concPerim]);
T6.mediatrice=[["Médiatrice et milieu (droite graduée)",["milieu","droite-graduee","graduee-inverse"]],["Équidistance : MA = MB (longueurs, périmètres)",["perimetre","somme","perimetre-inverse","cerf-volant"]],["Triangle isocèle, cercle circonscrit (médiatrices concourantes)",["isocele-*","circonscrit-*"]]];
C6.mediatrice=["Milieu, périmètre, MA + MB, centre du cercle circonscrit","Droite graduée, triangle isocèle, cercle circonscrit, périmètre","Périmètre, cerf-volant, retrouver B, angle au sommet"];


add("echelle6",1,[old("echelle6",1,["plan-*"]),old("echelle6",1,["carte-*"]),old("echelle6",1,["maquette-*"]),old("echelle6",2,["reel-plan-*"])]);
add("echelle6",2,[old("echelle6",2,["carte-km"]),old("echelle6",2,["reel-plan-*"]),old("echelle6",2,["trouver-echelle-*"]),old("echelle6",3,["perimetre-*"])]);
add("echelle6",3,[old("echelle6",3,["deux-cartes"]),old("echelle6",3,["deux-longueurs"]),old("echelle6",3,["perimetre-*"]),old("echelle6",2,["trouver-echelle-*"])]);
T6.echelle6=[["Du plan ou de la maquette à la réalité",["plan-*","maquette-*","perimetre-*","deux-longueurs"]],["Carte : distance réelle (km)",["carte-*","deux-cartes"]],["De la réalité au plan, trouver l'échelle",["reel-plan-*","trouver-echelle-*"]]];
C6.echelle6=["Plan, carte, maquette, longueur à tracer","Carte en km, longueur à tracer, trouver l'échelle, périmètre réel","Deux cartes, deux longueurs, périmètre réel, trouver l'échelle"];




const pasProba=()=>{const bad=pk([[Fr(5,4),"5/4 est plus grand que 1."],["1{,}2","1,2 est plus grand que 1."],[Fr(9,7),"9/7 est plus grand que 1."],["130\\,\\%","130 % = 1,3, plus grand que 1."]]);
const good=sh([["0","0 : c'est la probabilité d'un évènement impossible."],["1","1 : c'est la probabilité d'un évènement certain."],[Fr(3,8),"3/8 est entre 0 et 1."],["0{,}95","0,95 est entre 0 et 1."],["1\\,\\%","1 % = 0,01 : entre 0 et 1."]]).slice(0,3);
return choose("Lequel de ces nombres NE peut PAS être la probabilité d'un évènement ?",sh([[M(bad[0]),true,""]].concat(good.map((g)=>[M(g[0]),false,g[1]]))),"Une probabilité est toujours comprise entre 0 et 1 : "+bad[1],"pas-proba");};
const certImp=()=>{const C=sh([["rouges","rouge"],["bleues","bleue"],["vertes","verte"],["jaunes","jaune"]]),a=ri(3,9),b=ri(2,8),t=a+b,k=R.rand()<0.5;
const ev=k?"tirer une bille "+C[2][1]:"tirer une bille "+C[0][1]+" ou "+C[1][1];
return V("Un sac contient "+a+" billes "+C[0][0]+" et "+b+" billes "+C[1][0]+", indiscernables au toucher. On tire une bille au hasard. Quelle est la probabilité de l'évènement « "+ev+" » ?",k?0:1,
k?"Il n'y a aucune bille "+C[2][1]+" dans le sac : l'évènement est impossible, sa probabilité est "+M("0")+".":"Toutes les billes sont "+C[0][1]+"s ou "+C[1][1]+"s : l'évènement est certain, sa probabilité est "+M(Fr(t,t)+" = 1")+".","certain-impossible",
[GR("Combien de billes du sac réalisent l'évènement ?",k?0:t,k?"Aucune.":"Toutes : "+M(t)+".")],[TR(r6(a/ t),"Ce n'est pas la probabilité de tirer au hasard une bille "+C[0][1]+"."),TR(r6(b/ t),"Relis l'évènement.")]);};
add("proba6",1,[old("proba6",1,["sac"]),old("proba6",1,["de"]),old("proba6",1,["roue"]),old("proba6",2,["frequence-*"]),old("proba6",2,["retrouver-effectif"]),pasProba,certImp]);
add("proba6",2,[old("proba6",2,["frequence-*"]),old("proba6",2,["retrouver-effectif"]),old("proba6",2,["lettres-*"]),old("proba6",3,["attendu"]),pasProba]);
add("proba6",3,[old("proba6",3,["attendu"]),old("proba6",3,["comparer-sacs"]),old("proba6",3,["ajouter-*"]),old("proba6",2,["lettres-*"])]);
T6.proba6=[["Probabilité dans une situation d'équiprobabilité (entre 0 et 1 ; impossible, certain)",["sac","de","roue","lettres-*","pas-proba","certain-impossible"]],["Fréquence d'une expérience répétée, nombre attendu",["frequence-*","attendu"]],["Raisonner sur une urne (comparer, retrouver un effectif, modifier)",["retrouver-effectif","comparer-sacs","ajouter-*"]]];
C6.proba6=["Sac, dé, roue, fréquence, retrouver un effectif","Fréquence, retrouver un effectif, lettres d'un mot, nombre attendu","Nombre attendu, comparer deux sacs, ajouter des boules, lettres d'un mot"];


const SEQ6=[["On construit une rangée de maisons collées avec des allumettes","allumettes","maison","maisons",5,1],["On aligne des carrés collés, faits d'allumettes","allumettes","carré","carrés",3,1],
["Des tables carrées sont placées bout à bout ; on met une chaise à chaque côté libre","chaises","table","tables",2,2],["On aligne des triangles collés, faits d'allumettes","allumettes","triangle","triangles",2,1],["On fabrique un collier : un fermoir de 4 perles, puis des motifs de 3 perles","perles","motif","motifs",3,4]];
const sq=(S,n)=>S[4]*n+S[5];
const sqTxt=(S)=>S[0]+" : 1 "+S[2]+" → "+sq(S,1)+" "+S[1]+" ; 2 "+S[3]+" → "+sq(S,2)+" ; 3 "+S[3]+" → "+sq(S,3)+". ";
const suite6=(lv)=>()=>{const S=pk(SEQ6);
if(lv===1){const n=pk([5,6]);return V(sqTxt(S)+"Combien "+(S[1][0]==="a"?"d'":"de ")+S[1]+" faut-il pour "+n+" "+S[3]+" ?",sq(S,n),"On ajoute "+S[4]+" "+S[1]+" à chaque "+S[2]+" : "+M(sq(S,3)+" + "+(n-3)+" \\times "+S[4]+" = "+sq(S,n))+".","suite-proche",[GR("Combien en ajoute-t-on à chaque "+S[2]+" ?",S[4],M(sq(S,2)+" - "+sq(S,1)+" = "+S[4])+".")],[TR(sq(S,1)*n,"Le motif n'est pas proportionnel : on n'ajoute que "+S[4]+" à chaque fois.")]);}
if(lv===2){const n=ri(20,30);return V(sqTxt(S)+"Combien "+(S[1][0]==="a"?"d'":"de ")+S[1]+" faut-il pour "+n+" "+S[3]+" ?",sq(S,n),"1 "+S[2]+" : "+sq(S,1)+", puis "+(n-1)+" ajouts de "+S[4]+" : "+M(sq(S,1)+" + "+(n-1)+" \\times "+S[4]+" = "+sq(S,n))+".","suite-25",[GR("Combien d'ajouts de "+S[4]+" après le premier "+S[2]+" ?",n-1,M(n-1)+".")],[TR(sq(S,1)*n,"Le motif n'est pas proportionnel."),TR(sq(S,1)+n*S[4],"De 1 à "+n+" "+S[3]+", il y a "+(n-1)+" ajouts.")]);}
const X=ri(120,260),n=Math.floor((X-S[5])/ S[4]);if(sq(S,n)===X)return null;
return V(sqTxt(S)+"On dispose de "+X+" "+S[1]+". Combien de "+S[3]+" peut-on construire au plus (une seule rangée) ?",n,"Avec "+n+" "+S[3]+" : "+M(sq(S,1)+" + "+(n-1)+" \\times "+S[4]+" = "+sq(S,n))+" ; avec "+(n+1)+" il en faudrait "+sq(S,n+1)+", trop.","suite-max",[GR("Combien en faut-il pour "+n+" "+S[3]+" ?",sq(S,n),M(sq(S,n))+".")],[TR(n+1,"Il en faudrait "+sq(S,n+1)+" : il n'y en a pas assez."),TR(Math.floor(X/ S[4]),"Retire d'abord ce qui ne change pas.")]);};
const etape100=()=>{const S=pk(SEQ6),n=pk([50,100,200]);
return V(sqTxt(S)+"Combien "+(S[1][0]==="a"?"d'":"de ")+S[1]+" faudrait-il pour "+n+" "+S[3]+" ?",sq(S,n),"Le premier "+S[2]+" en demande "+sq(S,1)+", chacun des "+(n-1)+" suivants en ajoute "+S[4]+" : "+M(sq(S,1)+" + "+(n-1)+" \\times "+S[4]+" = "+N(sq(S,n)))+".","etape-100",[GR("Combien d'ajouts après le premier "+S[2]+" ?",n-1,M(n-1)+".")],[TR(sq(S,1)*n,"Le motif n'est pas proportionnel."),TR(S[4]*n,"Il manque ce qui ne change pas.")]);};
const ecart=(lv)=>()=>{const S=pk(SEQ6);
if(lv===2){const a=ri(8,15),b=a+ri(3,9);return V(sqTxt(S)+"Combien "+(S[1][0]==="a"?"d'":"de ")+S[1]+" de plus faut-il pour "+b+" "+S[3]+" que pour "+a+" "+S[3]+" ?",S[4]*(b-a),(b-a)+" "+S[3]+" de plus, "+S[4]+" "+S[1]+" chacun : "+M((b-a)+" \\times "+S[4]+" = "+S[4]*(b-a))+".","ecart",[],[TR(sq(S,b-a),"On ajoute seulement "+S[4]+" par "+S[2]+" supplémentaire.")]);}
const a=pk([3,4,5]),r=ri(4,6),b0=ri(1,5),e1=ri(6,9),e2=e1+pk([4,5,10]),u1=a*e1+b0,u2=a*e2+b0,v=a+b0;
return V("Dans une suite de motifs de jetons, on ajoute toujours le même nombre de jetons d'une étape à la suivante. Il faut "+u1+" jetons à l'étape "+e1+" et "+u2+" jetons à l'étape "+e2+". Combien de jetons faut-il à l'étape 1 ?",v,"De l'étape "+e1+" à l'étape "+e2+" : "+(e2-e1)+" ajouts pour "+M(u2+" - "+u1+" = "+(u2-u1))+" jetons, soit "+a+" par étape. Étape 1 : "+M(u1+" - "+(e1-1)+" \\times "+a+" = "+v)+".","ecart-inverse",[GR("Jetons ajoutés à chaque étape ?",a,M((u2-u1)+" \\div "+(e2-e1)+" = "+a)+".")],[TR(u1-e1*a,"De l'étape 1 à l'étape "+e1+", il y a "+(e1-1)+" ajouts."),TR(a,"C'est l'ajout ; on demande l'étape 1.")]);};
const comparerMotifs=()=>{const a1=pk([3,4,5]),a2=a1-pk([1,2]),b2=ri(6,12),b1=ri(1,3),n=Math.floor((b2-b1)/(a1-a2))+1;if(n<3)return null;const u=(a,b,k)=>a*k+b;
return V("Motif A : "+u(a1,b1,1)+", "+u(a1,b1,2)+", "+u(a1,b1,3)+" carreaux aux étapes 1, 2, 3 ; motif B : "+u(a2,b2,1)+", "+u(a2,b2,2)+", "+u(a2,b2,3)+" carreaux. Chaque motif augmente toujours du même nombre. À partir de quelle étape le motif A a-t-il plus de carreaux que le motif B ?",n,"On poursuit : étape "+(n-1)+" : A "+u(a1,b1,n-1)+", B "+u(a2,b2,n-1)+" ; étape "+n+" : A "+u(a1,b1,n)+", B "+u(a2,b2,n)+". C'est l'étape "+n+".","comparer-motifs",[GR("Ajout du motif A à chaque étape ?",a1,M(a1)+"."),GR("Ajout du motif B ?",a2,M(a2)+".")],[TR(n-1,"À l'étape "+(n-1)+", A n'a pas PLUS de carreaux que B ("+u(a1,b1,n-1)+" et "+u(a2,b2,n-1)+").")]);};
add("motifs",2,[pickRe("motifs",2,/faut-il pour l'étape/,"etape-lointaine"),pickRe("motifs",2,/Quelle étape utilise/,"quelle-etape"),pickRe("motifs",2,/plus grande étape/,"plus-grande-etape"),suite6(2),ecart(2),comparerMotifs]);
add("motifs",3,[suite6(3),pickRe("motifs",3,/carreaux en/,"non-regulier"),etape100,comparerMotifs,ecart(3)]);
T6.motifs=[["Ce qu'on ajoute d'une étape à la suivante",["ajout","ecart*"]],["Poursuivre un motif, nombre d'éléments à une étape donnée",["etape-*","total-trois","suite-*","quelle-etape","plus-grande-etape"]],["Motifs non réguliers, comparer deux motifs",["non-regulier","comparer-motifs"]]];
C6.motifs=["Étape suivante, ajout, total, rangée de 5 ou 6","Étape lointaine, numéro d'étape, écart entre deux étapes, comparer deux motifs","Nombre maximal, motif non régulier, étape 100, retrouver l'étape 1"];
add("motifs",1,[pickRe("motifs",1,/pour l'étape 4/,"etape-suivante"),pickRe("motifs",1,/ajoute-t-on/,"ajout"),pickRe("motifs",1,/en tout pour construire/,"total-trois"),suite6(1),comparerMotifs]);







globalThis.YOHAKU=(o)=>{
const n=o.n,mul=o.op==="×",lin=!!o.lin,den=o.den||1,shf=(a)=>a.map((x)=>[R.rand(),x]).sort((p,q)=>p[0]-q[0]).map((x)=>x[1]);
const plus=(a,b)=>(lin?[a[0]+b[0],a[1]+b[1]]:a+b),moins=(a,b)=>(lin?[a[0]-b[0],a[1]-b[1]]:a-b),same=(a,b)=>(lin?a[0]===b[0]&&a[1]===b[1]:a===b);
const g=Array.from({length:n},()=>Array.from({length:n},()=>o.val()));
if(o.ok&&!o.ok(g.flat()))return null;
const red=(vs)=>vs.reduce((s,v)=>(mul?s*v:plus(s,v)));
const RW=g.map((r)=>red(r)),CL=g[0].map((_,j)=>red(g.map((r)=>r[j])));
const cells=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)cells.push(i*n+j);
const giv=new Set(shf(cells).slice(0,o.given||(n===2?1:4))),known=new Set(giv),steps=[];
while(known.size<n*n){let st=null;
for(let i=0;i<n&&!st;i++){const m=[...Array(n).keys()].filter((j)=>!known.has(i*n+j));if(m.length===1)st=["l",i,i*n+m[0]];}
for(let j=0;j<n&&!st;j++){const m=[...Array(n).keys()].filter((i)=>!known.has(i*n+j));if(m.length===1)st=["c",j,m[0]*n+j];}
if(!st)return null;known.add(st[2]);steps.push(st);}
const at=(k)=>g[Math.floor(k/ n)][k%n],ask=steps[steps.length-1][2],v=at(ask);

const red0=(k)=>{let a=Math.abs(k),b=den;const gg=(x,y)=>(y?gg(y,x%y):x),d=gg(a,b)||1;return[k/ d,b/ d];};
const tex=(x)=>{if(lin){const[a,b]=x;return(a===1?"":a===-1?"-":N(a))+"x"+(b?(b<0?" - "+N(-b):" + "+N(b)):"");}
if(den>1&&!o.dec){const[p,q]=red0(x);return q===1?N(p):(p<0?"-":"")+"\\frac{"+Math.abs(p)+"}{"+q+"}";}return N(r6(x/ den));};
const txt=(x)=>(lin?tex(x).replace(/ - /g," − ").replace(/^-/,"−"):String(tex(x)).replace(/\{,\}/g,",").replace(/\\,/g," ").replace(/^-/,"−"));
const shown=[...giv].map(at).concat(RW,CL);
if(shown.some((x)=>same(x,v))||(!lin&&(v===0||(mul&&Math.abs(v)===1)))||(lin&&v[0]===0))return null;
if(mul&&[...giv].some((k)=>Math.abs(at(k))===1))return null;

const c=lin?78:n===2?60:54,x0=16,y0=12,gap=8,W=x0+(n+1)*c+gap+16,H=y0+(n+1)*c+gap+12,fs=lin?15:18;
const num=(x,cx,cy,cls)=>{if(!lin&&den>1&&!o.dec){const[p,q]=red0(x);if(q>1)return`<text x="${cx}" y="${cy-5}" class="${cls}" text-anchor="middle" font-size="15">${p<0?"−":""}${Math.abs(p)}</text><line x1="${cx-13}" y1="${cy}" x2="${cx+13}" y2="${cy}" class="f-line" stroke-width="1.3"/><text x="${cx}" y="${cy+16}" class="${cls}" text-anchor="middle" font-size="15">${q}</text>`;}
return`<text x="${cx}" y="${cy+6}" class="${cls}" text-anchor="middle" font-size="${fs}">${txt(x)}</text>`;};
let s="";
for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const X=x0+j*c+(j===n?gap:0),Y=y0+i*c+(i===n?gap:0),res=i===n||j===n,cx=X+c/ 2,cy=Y+c/ 2;
s+=`<rect x="${X}" y="${Y}" width="${c}" height="${c}" class="${res?"f-soft":"f-line"}" stroke-width="${res?1.2:2}"/>`;
if(i===n&&j===n)s+=`<text x="${cx}" y="${cy+8}" class="f-txt" text-anchor="middle" font-size="24" font-weight="700">${mul?"×":"+"}</text>`;
else if(j===n)s+=num(RW[i],cx,cy,"f-txt");
else if(i===n)s+=num(CL[j],cx,cy,"f-txt");
else if(giv.has(i*n+j))s+=num(g[i][j],cx,cy,"f-txt");
else if(i*n+j===ask)s+=`<text x="${cx}" y="${cy+8}" class="f-accent f-txt" text-anchor="middle" font-size="24">?</text>`;}
const fig=`<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="grille Yohaku ${n} × ${n}">${s}</svg>`;

const nom=(st)=>(st[0]==="l"?"la ligne "+(st[1]+1):"la colonne "+(st[1]+1)),ks=(st)=>(st[0]==="l"?[...Array(n).keys()].map((j)=>st[1]*n+j):[...Array(n).keys()].map((i)=>i*n+st[1]));
const one=(st)=>{const tot=st[0]==="l"?RW[st[1]]:CL[st[1]],oth=ks(st).filter((k)=>k!==st[2]).map(at),so=oth.length>1?(mul?oth.reduce((a,b)=>a*b):red(oth)):oth[0],x=at(st[2]);
const pa=(y)=>(lin||y<0?"("+tex(y)+")":tex(y));
return{x,tot,so,t:mul?M(tex(tot)+" \\div "+(oth.length>1?"("+oth.map(pa).join(" \\times ")+")":pa(so))+" = "+tex(x)):M(tex(tot)+" - "+oth.map(pa).join(" - ")+" = "+tex(x))};};
const P=steps.map(one),last=P[P.length-1];
const guide=steps.map((st,k)=>{const ask0=(k===steps.length-1?"Case « ? » : ":"")+"dans "+nom(st)+", il ne manque qu'une case. "+(lin?"Quelle expression ?":"Quel nombre ?");
return lin?{ask:ask0,spec:{kind:"expr",expr:(P[k].x[0]+"*x+"+P[k].x[1]).replace("+-","-")},sol:P[k].t+"."}:GR(ask0,P[k].x/ den,P[k].t+".");});
const sol="On avance de proche en proche, toujours dans une ligne ou une colonne où il ne manque qu'une case : "+steps.map((st,k)=>nom(st)+" : "+P[k].t).join(" ; ")+". La case « ? » vaut "+M(tex(v))+".";
const q="Yohaku : au bout de chaque ligne et en bas de chaque colonne, on a écrit "+(mul?"le produit":"la somme")+(lin?" des expressions":" des nombres")+" de cette ligne ou de cette colonne. "+(lin?"Quelle expression réduite faut-il écrire dans la case « ? » ?":"Quel nombre faut-il écrire dans la case « ? » ?")+(steps.length>1?" (Commence par une ligne ou une colonne où il ne manque qu'une case.)":"");
if(lin)return{q,spec:{kind:"expr",expr:(v[0]+"*x+"+v[1]).replace("+-","-")},sol,ctx:o.ctx,guide,traps:[],canon:txt(v).replace(/ /g,"").replace(/−/g,"-"),fig};
const traps=[];
const wrong=mul?last.tot-last.so:last.tot+last.so;if(!shown.some((x)=>x===wrong)&&wrong!==v)traps.push(TR(wrong/ den,mul?"Dans une grille de produits, on divise le résultat par le produit des autres cases.":"On retire les autres cases du total : c'est une soustraction."));
for(const st of steps.slice(0,-1)){const x=at(st[2]);if(x!==v&&!traps.some((t)=>t.v===x/ den))traps.push(TR(x/ den,"C'est le nombre d'une autre case vide ("+nom(st)+")."));;}
return QN(q,v/ den,sol,{ctx:o.ctx,guide,traps:traps.slice(0,3),canon:den>1&&!o.dec?fS(v/ den):String(r6(v/ den)).replace(".",","),fig});
};
const yo6=(lv)=>()=>{const t=R.rand();
if(lv===1)return YOHAKU({n:2,op:"+",val:()=>ri(5,49),ctx:"yohaku-somme"});
if(lv===2)return t<0.5?YOHAKU({n:2,op:"×",val:()=>ri(2,12),ctx:"yohaku-produit"}):YOHAKU({n:3,op:"+",given:5,val:()=>ri(2,25),ctx:"yohaku-somme"});
return t<0.5?YOHAKU({n:3,op:"+",given:4,den:10,dec:true,val:()=>ri(5,99),ctx:"yohaku-decimaux"}):YOHAKU({n:3,op:"×",given:5,val:()=>ri(2,6),ctx:"yohaku-produit"});};

const duree=()=>{const[h,m]=pk([[0.25,15],[0.75,45],[0.1,6],[0.2,12],[1.5,90],[2.25,135],[0.4,24],[1.75,105]]);
return V("Sans calculatrice : "+M(N(h)+U("h"))+", combien de minutes ?",m,M(N(h)+" \\times 60 = "+m)+" min.","duree",[],[TR(Math.round(h*100),"Une heure compte 60 minutes, pas 100."),TR(r6(h*10),"Multiplie par 60.")].filter((t)=>t.v!==m));};
const fois001=()=>{const a=pk([ri(120,980),ri(12,98)+ri(1,9)/ 10]),k=pk([[0.01,100],[0.1,10]]),v=r6(a*k[0]);
return V("Sans calculatrice : calcule "+M(N(a)+" \\times "+N(k[0]))+".",v,"Multiplier par "+M(N(k[0]))+", c'est diviser par "+k[1]+" : "+M(N(a)+" \\div "+k[1]+" = "+N(v))+".","fois"+k[1]+"b",[],[TR(r6(a*k[1]),"Multiplier par "+D6(k[0])+" rend le nombre plus PETIT.")]);};

const pyrAdd7=(lv)=>()=>{const b=[ri(3,19),ri(3,19),ri(3,19)],m=[b[0]+b[1],b[1]+b[2]],t=m[0]+m[1];
if(lv===1)return V("Dans une pyramide de nombres, chaque brique est la somme des deux briques posées juste en dessous. La rangée du bas est "+b.map((x)=>M(x)).join(" ; ")+". Quel nombre est au sommet ?",t,
"Rangée du milieu : "+M(b[0]+" + "+b[1]+" = "+m[0])+" et "+M(b[1]+" + "+b[2]+" = "+m[1])+" ; sommet : "+M(m[0]+" + "+m[1]+" = "+t)+".","pyramide",
[GR("Les deux briques du milieu : la première ?",m[0],M(m[0])+".")],[TR(b[0]+b[1]+b[2],"Le nombre du milieu de la base compte deux fois."),TR(m[0]+b[2],"Il faut d'abord la rangée du milieu.")]);
return V("Dans une pyramide de nombres, chaque brique est la somme des deux briques posées juste en dessous. Au sommet : "+t+" ; dans la rangée du bas, à gauche "+b[0]+" et à droite "+b[2]+". Quel nombre est au milieu de la rangée du bas ?",b[1],
"Si le milieu vaut "+M("m")+" : rangée du milieu "+M(b[0]+" + m")+" et "+M("m + "+b[2])+", sommet "+M(b[0]+" + "+b[2]+" + 2 \\times m = "+t)+", donc "+M("2 \\times m = "+(t-b[0]-b[2]))+" et "+M("m = "+b[1])+".","pyramide-trou",
[GR(M(t+" - "+b[0]+" - "+b[2])+" = ?",t-b[0]-b[2],M(t-b[0]-b[2])+" : c'est le double du nombre cherché.")],[TR(t-b[0]-b[2],"Le nombre du milieu compte deux fois : divise par 2."),TR(t-b[0]-b[2]-b[1],"Relis l'énoncé.")]);};
add("automat",1,[old("automat",1,["table"]),old("automat",1,["trou"]),old("automat",1,["complement","division"]),old("automat",2,["fois10","fois2"]),old("automat",2,["pourcent"]),pyrAdd7(1),comp1_7,fois5_7,yo6(1)]);
add("automat",2,[old("automat",2,["fracdec"]),old("automat",2,["quotient"]),old("automat",2,["pourcent"]),old("automat",2,["fois4","fois2","fois10"]),old("automat",3,["astuce"]),pyrAdd7(2),pyrMul7,yo6(2)]);
add("automat",3,[old("automat",3,["fracpct"]),old("automat",3,["astuce"]),old("automat",3,["distrib100"]),duree,fois001,yo6(3)]);
T6.automat=[["Tables : produit, facteur manquant, quotient, compléments",["table","trou","division","complement","complement-1"]],["Fractions, pourcentages, nombre quotient",["fracdec","quotient","fracpct","pourcent"]],["Multiplier par 0,5 ; 0,25 ; 0,1 ; 0,01",["fois*"]],["Astuces de calcul, durées",["astuce","astuce-5","distrib100","duree","pyramide*"]],["Grilles Yohaku : sommes et produits des lignes et des colonnes",["yohaku*"]]];
C6.automat=["Tables, facteur manquant, compléments, quotient, × 0,5 ou 0,1, pourcentage simple","Fraction en décimal, nombre quotient, pourcentage, × 0,25, astuce 25 × 4","Fraction en pourcentage, astuces (25 × 4, 102 × 7), durées décimales, × 0,01"];







if(typeof REF_FR!=="undefined"){
const F={
"6e.NC.01":{decread:["rang-chiffre","nb-centiemes","nb-dizaines","nb-milliemes","decompo","ecrire-chiffres"]},
"6e.NC.02":{decread:["nb-centiemes","nb-dizaines","nb-milliemes","unites-melangees","decompo","somme-fractions"]},
"6e.NC.03":{decread:["grands","milliards","milliards-conv"]},
"6e.NC.04":{decread:["frac-dec","frac-dec3","somme-fractions","ecrire-chiffres"]},
"6e.NC.05":{pct:["frac-pct","dec-pct","ecritures","pour100"]},
"6e.NC.06":{fracconv:["f2d","d2f","p2d","p2f","f2p","f2p3","f2d3","mixte-dec","compare","compare3"],pct:["frac-pct","dec-pct","ecritures"]},
"6e.NC.07":{deccomp:["graduee","graduee-centiemes","graduee3"]},
"6e.NC.08":{deccomp:["graduee","graduee-centiemes","graduee3"]},
"6e.NC.09":{deccomp:["comparer","plus-grand-liste","plus-rang","milieu","intercaler","intercaler-compte","intercaler-compte3"]},
"6e.NC.10":{deccomp:["ranger","ranger-decr","plus-grand-liste"]},
"6e.NC.11":{decarr:["arrondi","arrondi-grand","arrondi-min","centime"]},
"6e.NC.12":{decarr:["non-decimal","non-decimal2","encadrer-fraction"]},
"6e.NC.13":{decarr:["encadrer","encadrer-dixieme","encadrer-gen","encadrer-fraction"],deccomp:["milieu","intercaler","intercaler-compte","intercaler-compte3"]},
"6e.NC.15":{dec10:["x01","x001","trou01","equiv","chaine","inverse"]},
"6e.NC.16":{dec10:["equiv","inverse","paquet","fois-plus","prix-lot","par-quel","epaisseur"]},
"6e.NC.17":{decmul:["aire","tapis","carre","ordre-grandeur","erreur"]},
"6e.NC.18":{decmul:["calcul","puissance10","petit","commut","erreur"]},
"6e.NC.20":{decmul:["achat","tissu","fromage","grammes","tapis"],decprob:["fois","tissu","aire-dm","taxi","rendu","de-plus"]},
"6e.NC.21":{decdiv:["calcul","division-posee","posee3","entier-par-entier"]},
"6e.NC.22":{decdiv:["cadeau","dépense","facture","verres","prix-unite","partage2","combien-fois"],decprob:["part","nb-parts","verres-cl","coupon","prixkg","corde"]},
"6e.NC.23":{multdiv:["div-quotient","div-reste","dividende","mixte","multiple","diviseurs","criteres-2-5-10","multiples-compte"]},
"6e.NC.24":{multdiv:["bouquets-simple","bouquets","bus","minutes"]},
"6e.NC.25":{fracconv:["f2d","f2d3","mixte-dec","d2f"]},
"6e.NC.26":{decdiv:["entier-par-entier"],multdiv:["mixte"],fractout:["trou","trou2"]},
"6e.NC.27":{fractout:["trou","trou2"],dec10:["trou","trou01","par-quel1","par-quel"]},
"6e.NC.28":{fracrep:["graduee","graduee2","graduee-placer"]},
"6e.NC.30":{fracconv:["nature-fraction","nature-compte","f2d3"],decarr:["non-decimal","non-decimal2"]},
"6e.NC.31":{fractout:["fraction-de","tiers-quart","grandeur","heure","erreur"]},
"6e.NC.33":{fracrep:["comparer-1","meme-num","compare-1","compare-multiple","compare-demi","encadrer","encadrer-grand","intercaler","ranger-meme"]},
"6e.NC.34":{fracrep:["ranger-meme","ranger-mixte","ranger-fractions","mixte"]},
"6e.NC.36":{fractout:["fraction-de","non-entier","grandeur","deux-fois"]},
"6e.NC.37":{fractout:["gateau","nombre-cherche","classe","heure","deux-fois","erreur"]},
"6e.NC.39":{pct:["pour100","frac-pct","dec-pct","comparer-pct","boules"]},
"6e.NC.40":{pct:["boules","classe-pct","demi-pension","comparer-pct"]},
"6e.NC.41":{pct:["applique","applique2","glucides","reste","remise-montant","pour100"]},
"6e.NC.42":{prop:["lin-add","inverse"],fractout:["nombre-cherche","classe","gateau","deux-fois"]},
"6e.DP.05":{proba6:["pas-proba","certain-impossible","sac"]},
"6e.DP.06":{proba6:["sac","de","roue","lettres-lettre","lettres-voyelle","comparer-sacs","ajouter-1-2","ajouter-2-3","retrouver-effectif"]},
"6e.DP.07":{proba6:["frequence-de","frequence-punaise","frequence-roue","attendu"]},
"6e.PF.01":{prop:["modele","modele2","recette","lin-mult"]},
"6e.PF.02":{prop:["modele","modele2"],proptab:["reconnaitre","reconnaitre2","intrus"]},
"6e.PF.03":{prop:["lin-add","lin-mult","lin-moitie","unite1","unite-prix","robinet","pdt","inverse","pommes35","recette"]},
"6e.PF.04":{prop:[],proptab:["coef","coef-prix","coef-unite","coef-dec","complete","complete-g","complete-add","complete-dec","addition-colonnes","intrus"]},
"6e.GM.01":{disque:["diametre-p","tours-roue","roue"]},
"6e.GM.02":{disque:["perim-rayon","roue","diametre-p"]},
"6e.GM.03":{disque:["perim-rayon","roue","tours-roue","chevre","diametre-p"]},
"6e.GM.04":{perim:["compose-g","demi-cercle","piste"]},
"6e.GM.05":{perim:["rect","polygone","triangle","erreur","unites","carre-cote","cote-regulier","rect-largeur","rect-relation"]},
"6e.GM.07":{aire1:["carre","rect","carreaux","cote","largeur"]},
"6e.GM.08":{aire1:["rect","rect-dec","carre","compose-simple","compose","comparer","comparer-aires","agrandir","cadre","carre-perim","perimetre-aire"]},
"6e.GM.09":{volpave:["cubes","cubes-dans","escalier","cube-arete"]},
"6e.GM.10":{volpave:["comparer-simple","comparer","boite-cubes"]},
"6e.GM.11":{volpave:["pave","cube-arete","hauteur","cubes","escalier","cubes-dans"]},
"6e.GM.12":{utemps:["train","cuisine","match","avion","hms"]},
"6e.GM.13":{utemps:["train","cuisine","match","avion","appli","gps"]},
"6e.GM.14":{utemps:["musique","video","film","rando","concert","hms","marathon","jeu","gps","conv","conv-s","batterie","serie","appli","natation","erreur","car","course","trajet"]},
"6e.EG.01":{cercle6:["graduee-distance","segment-cercle","triangle-rayons","deux-cercles","balles-alignees"]},
"6e.EG.02":{mediatrice:["milieu","droite-graduee","graduee-inverse"]},
"6e.EG.03":{disque:["diametre","corde","rayons","appartient","disque-points","couronne"],cercle6:["diametre-rayon","vocab-figure","vocab-vrai","vocab-faux","corde-max","lire-figure"]},
"6e.EG.04":{cercle6:["disque-ensemble","segment-cercle","tresor","couronne","graduee-distance"]},
"6e.EG.05":{cercle6:["tresor","chevres","chevre-diametre","deux-cercles","balles-alignees","triangle-rayons"]},
"6e.EG.06":{mediatrice:["milieu","droite-graduee","graduee-inverse"]},
"6e.EG.07":{mediatrice:["perimetre","somme","perimetre-inverse","isocele-angle","isocele-sommet"]},
"6e.EG.08":{mediatrice:["cerf-volant","perimetre-inverse","isocele-angle","isocele-sommet","circonscrit-perimetre"]},
"6e.EG.11":{bissec6:["double","moitie","ecart-bissectrice"]},
"6e.EG.12":{bissec6:["angle-plat","isocele","triangle","bissectrice-de-bissectrice","deux-bissectrices","trois-demi-droites"]},
"6e.EG.14":{angtri:["isocele","sommet","iso-bissec","iso-relation","rectangle-tri"]},
"6e.EG.15":{angtri:["triangle","rectangle-tri","rect-double","double"]},
"6e.EG.16":{angtri:["double","double2","proportion","constructible","iso-relation","rect-double"]},
"6e.EG.17":{mediatrice:["circonscrit-somme","circonscrit-diametre","circonscrit-concours","circonscrit-perimetre"]},
"6e.EG.18":{mediatrice:["circonscrit-somme","circonscrit-diametre","circonscrit-concours","circonscrit-perimetre"]},
"6e.EG.19":{symax:["quadrillage-horizontal","quadrillage-vertical","droite-graduee","distance-axe","distance-axe2","deux-axes"]},
"6e.EG.20":{symax:["conserve-angle","conserve-longueur","moitie-perimetre","moitie-inverse","recoller-rectangle","isocele-axe","completer-cases","axes-carre","axes-rectangle","axes-losange","axes-equilateral","axes-pentagone","axes-hexagone","axes-octogone"]},
"6e.EG.21":{volpave:["cubes","escalier","cubes-dans","boite-cubes"]},

"6e.PF.06":{prop:["relation-mult","relation-inverse","relation-chaine"]},
"6e.PF.07":{prop:["fois-plus","fois-moins","fois-inverse","fois-calcul"]},
"6e.GM.15":{utemps:["horloge-lire","horloge-digital","horloge-angle"]},
"6e.GM.16":{utemps:["horloge-grande","horloge-petite","horloge-digital"]},
"6e.GM.17":{utemps:["unites-duree","conv","conv-s","hms"]},
"6e.GM.18":{utemps:["annee-jours","annee-bissextile","siecle","millenaire"]},
"6e.GM.19":{utemps:["quart-heure","quart-heure-fin","quart-heure-fois"]},
"6e.EG.23":{angtri:["codage-triangle","codage-angle"],symax:["codage-nature","codage-nature-seul","codage-axes"]},
"6e.EG.24":{angtri:["codage-triangle"],symax:["codage-nature","codage-nature-seul"]},
};
const Q={"6e.NC.13":["deccomp"],"6e.NC.26":["fractout"],"6e.NC.27":["dec10"],"6e.NC.30":["decarr"],"6e.PF.02":["proptab"],"6e.EG.03":["cercle6"],"6e.EG.18":["mediatrice"],"6e.EG.21":["volpave"],
"6e.PF.06":["prop"],"6e.PF.07":["prop"],"6e.GM.15":["utemps"],"6e.GM.16":["utemps"],"6e.GM.17":["utemps"],"6e.GM.18":["utemps"],"6e.GM.19":["utemps"],"6e.EG.23":["angtri","symax"],"6e.EG.24":["angtri","symax"]};
REF_FR.f=REF_FR.f||{};for(const c in F)REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},F[c]);
REF_FR.q=REF_FR.q||{};for(const c in Q)REF_FR.q[c]=[...new Set([...(REF_FR.q[c]||[]),...Q[c]])];
}


globalThis.NOFR6=(id,lv)=>(L6[id]&&L6[id][lv]?L6[id][lv]():null);
globalThis.TECH6=T6;globalThis.COMPS6=C6;
globalThis.PRETFR6=(globalThis.PRETFR6||[]).concat(Object.keys(L6).filter((id)=>GEN[id]));
for(const id of Object.keys(L6)){if(!GEN[id])continue;for(const lv of[1,2,3]){const f=()=>NOFR6(id,lv);f.fr=[6];f.co=[];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}}
const getter=(O,id,v6)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof6()?v6:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T6)){if(typeof TECH!=="undefined")getter(TECH,id,T6[id]);if(typeof COMPS!=="undefined"&&C6[id])getter(COMPS,id,C6[id]);}
})();



(function(){
const G=6;
if(typeof PROBX==="undefined"||typeof FIG==="undefined")return;
const{ri,pk,r6,N,X,NP,SET,PB,PX,lin}=frDefis(G);
PX("decdiv",()=>{
const n=ri(3,9),part=ri(41,189)/ 10,tot=r6(part*n),el=ri(24,31),g=ri(4,6),q=Math.floor(el/ g),rst=el%g;if(!rst)return null;
const pm=pk(["Lina","Zoé","Mia","Nora"]);
return PB("partage6",pm+" et ses "+(n-1)+" amis ("+n+" en tout) achètent des billets de musée pour "+X(tot)+" € et partagent la dépense en parts égales. La classe de "+el+" élèves visite ensuite le musée par groupes de "+g+".",
[["a) Part de chacun des "+n+" amis (€)",part],["b) Combien de groupes complets de "+g+" élèves forme-t-on ?",q],["c) Combien d'élèves restent sans groupe complet ?",rst],["d) Avec un dernier groupe plus petit, combien de groupes y a-t-il en tout ?",q+1]],
["a) Pose la division de "+N(tot).replace("{,}",",")+" par "+n+" : quand tu abaisses le chiffre des dixièmes, place la virgule au quotient.","b) et c) Division euclidienne de "+el+" par "+g+" : "+el+" = "+g+" × … + reste."],
"a) "+M(N(tot)+" \\div "+n+" = "+N(part))+" € (vérifie : "+M(N(part)+" \\times "+n+" = "+N(tot))+"). b) et c) "+M(el+" = "+g+" \\times "+q+" + "+rst)+" : "+q+" groupes complets, "+rst+" élève"+(rst>1?"s":"")+" restant"+(rst>1?"s":"")+". d) "+(q+1)+" groupes.");
});
PX("decdiv",()=>{
const n=pk([4,5,6,8]),L=ri(30,95)/ 10,c=r6(L/ n);if(Math.round(c*1000)!==c*1000||String(c).split(".")[1]&&String(c).split(".")[1].length>3)return null;
const cm=Math.round(L*100),pz=pk([25,30,40,60]),q=Math.floor(cm/ pz),rst=cm%pz;if(!rst||q<3)return null;
return PB("corde6","Un marin coupe une corde de "+X(L)+" m en "+n+" morceaux de même longueur. Avec une autre corde de même longueur, il fait des bouts de "+pz+" cm.",
[["a) Longueur d'un des "+n+" morceaux (m)",c],["b) Longueur de la corde en cm",cm],["c) Combien de bouts de "+pz+" cm obtient-il ?",q],["d) Longueur de la chute qui reste (cm)",rst]],
["a) Divise "+N(L).replace("{,}",",")+" par "+n+" (pose la division, ajoute des zéros après la virgule si besoin).","b) 1 m = 100 cm. c) et d) Division euclidienne du nombre de centimètres par "+pz+"."],
"a) "+M(N(L)+" \\div "+n+" = "+N(c))+" m. b) "+M(N(L)+" \\times 100 = "+cm)+" cm. c) et d) "+M(cm+" = "+pz+" \\times "+q+" + "+rst)+" : "+q+" bouts, chute de "+rst+" cm.");
});
PX("decdiv",()=>{
const a=pk([4,5,6,8]),b=pk([3,6,9].filter((v)=>v!==a)),pa=ri(35,95)/ 100,pb=r6(pa+pk([-0.05,0.04,-0.03,0.06])),ta=r6(a*pa),tb=r6(b*pb);
if(pb<=0.2||Math.abs(pa-pb)<0.01)return null;const best=pa<pb?1:2;
return PB("lots6","Au marché, un lot de "+a+" yaourts coûte "+X(ta)+" € et un lot de "+b+" yaourts coûte "+X(tb)+" €.",
[["a) Prix d'un yaourt du premier lot (€)",pa],["b) Prix d'un yaourt du second lot (€)",pb],["c) Quel lot est le plus avantageux ? Tape 1 ou 2.",best],["d) Économie sur un yaourt avec le lot le plus avantageux (€)",r6(Math.abs(pa-pb))]],
["Pour comparer, calcule le prix d'UN yaourt dans chaque lot : on divise le prix du lot par le nombre de yaourts.","c) Le lot le plus avantageux est celui où un yaourt coûte le moins cher."],
"a) "+M(N(ta)+" \\div "+a+" = "+N(pa))+" €. b) "+M(N(tb)+" \\div "+b+" = "+N(pb))+" €. c) Lot "+best+". d) "+M(N(Math.max(pa,pb))+" - "+N(Math.min(pa,pb))+" = "+N(r6(Math.abs(pa-pb))))+" €.");
});
})();


