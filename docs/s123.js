




(function(){
if(typeof VARX==="undefined"||typeof FIG==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],TR=(v,m)=>({v,m}),TS=(vals,m)=>({spec:{kind:"set",values:vals},m});
const PL=(f,pts)=>FIG.plot([{f}],pts||[],{numbers:true,xr:[-6,6],yr:[-6,6]});
const para=()=>{const a=pk([1,-1,0.5,-0.5]),h=R.int(-2,2),m=a>0?R.int(-4,0):R.int(0,4);return{a,h,m,f:(x)=>a*(x-h)*(x-h)+m};};
const nbPre=()=>{for(let t=0;t<40;t++){const P=para(),s=Math.sign(P.a),d=R.int(1,3),c=pk([0,1,2]),k=c===1?P.m:c===2?P.m+s*d:P.m-s*d;if(Math.abs(k)>5||(c!==1&&k===0))continue;
const msg="Les préimages de "+k+" sont les abscisses des points de la courbe à la hauteur "+k+" : imagine la droite "+M("y = "+k)+" et compte ses points communs avec la courbe (le sommet est à la hauteur "+P.m+").";
return{q:"La courbe est la parabole d'une fonction "+M("f")+" définie sur "+M("\\mathbb{R}")+" (elle continue au-delà du cadre). Combien de préimages le nombre "+M(k)+" a-t-il par "+M("f")+" ?",
spec:{kind:"value",value:c},ctx:"nb-preimages",co:[12],fig:PL(P.f),choix:3,choix0:true,shownOk:true,
sol:"La droite "+M("y = "+k)+(c?" coupe la courbe en "+(c>1?"deux points":"un seul point, le sommet"):" ne coupe pas la courbe : elle passe "+(s>0?"sous le":"au-dessus du")+" sommet")+" ; "+M(k)+(c?" a "+c+" préimage"+(c>1?"s":""):" n'a aucune préimage")+".",
guide:[GS("À quelle hauteur est le sommet de la parabole ?",P.m,M(P.m)+"."),GS("Combien de points de la courbe sont à la hauteur "+M(k)+" ?",c,M(c)+".")],
traps:[0,1,2].filter((v)=>v!==c).map((v)=>TR(v,msg))};}return null;};
const toutes=()=>{for(let t=0;t<40;t++){const P=para(),x0=R.int(-4,4),x1=2*P.h-x0,y=P.f(x0);if(x0===P.h||Math.abs(x1)>5||!Number.isInteger(y)||Math.abs(y)>5)continue;
const L=[x0,x1].sort((u,v)=>u-v);
return{q:"La courbe est la parabole d'une fonction "+M("f")+". Lis "+M("f("+x0+")")+" sur le graphique, puis donne <b>toutes</b> les préimages de ce nombre.",
spec:{kind:"set",values:L},ctx:"lire-toutes-preimages",co:[12],fig:PL(P.f),canon:L.join(" ; "),
sol:M("f("+x0+") = "+y)+". La droite "+M("y = "+y)+" coupe la parabole en deux points, symétriques par rapport à l'axe "+M("x = "+P.h)+" : les préimages de "+M(y)+" sont "+M(L[0])+" et "+M(L[1])+".",
guide:[GS("Lis "+M("f("+x0+")")+" :",y,M(y)+"."),{ask:"Préimages de "+M(y)+" ?",spec:{kind:"set",values:L},sol:M(L[0])+" et "+M(L[1])+" ("+M(x0)+" en est une, l'autre est sa symétrique)."}],
traps:[TS([x1],M(x0)+" est aussi une préimage de "+M(y)+" : "+M("f("+x0+") = "+y)+"."),TS([x0],"La parabole est symétrique : un autre point de la courbe est à la même hauteur."),TS([y],"On demande des abscisses x telles que f(x) = "+y+", pas l'image.")]};}return null;};
const vocab=()=>{for(let t=0;t<40;t++){const P=para(),a=R.int(-4,4),b=P.f(a);if(a===0||b===0||a===b||!Number.isInteger(b)||Math.abs(b)>5||Math.abs(P.f(b)-a)<1e-9)continue;
const vrai=pk([M("f("+a+") = "+b),M(b)+" est l'image de "+M(a),M(a)+" est une préimage de "+M(b)]),faux=[M("f("+b+") = "+a),M(a)+" est l'image de "+M(b),M(b)+" est une préimage de "+M(a)];
const opts=[[vrai,true]].concat(faux.map((x)=>[x,false])).map((o)=>[R.rand(),o]).sort((u,v)=>u[0]-v[0]).map((u)=>u[1]),k=opts.findIndex((o)=>o[1])+1;
return{q:"La courbe représente une fonction "+M("f")+" ; le point "+M("A")+" est sur la courbe. Laquelle de ces phrases est juste ?"+opts.map((o,i)=>"<br>("+(i+1)+") "+o[0]).join("")+"<br>Écris son numéro.",
spec:{kind:"value",value:k},ctx:"lire-vocab",co:[12],fig:PL(P.f,[[a,b,"A"]]),choix:4,shownOk:true,
sol:"Réponse ("+k+") : "+M("A("+a+" \\,;\\, "+b+")")+", donc "+M("f("+a+") = "+b)+" : "+M(b)+" est l'image de "+M(a)+", et "+M(a)+" est une préimage de "+M(b)+".",
guide:[GS("Abscisse de "+M("A")+" ?",a,M(a)+"."),GS("Ordonnée de "+M("A")+" ?",b,M(b)+"."),GS("Numéro de la phrase juste ?",k,"("+k+").")],
traps:opts.map((o,i)=>(o[1]?null:TR(i+1,"L'image se lit sur l'axe vertical : "+M("f("+a+") = "+b)+" (abscisse "+a+", ordonnée "+b+")."))).filter(Boolean)};}return null;};
const reg=(lv,fn)=>{const f=()=>fn()||GEN.fimg(lv);f.co=[12];VARX.fimg=VARX.fimg||{};VARX.fimg[lv]=(VARX.fimg[lv]||[]).concat([f]);};

reg(1,()=>(R.rand()<0.5?null:pk([vocab,nbPre])()));reg(2,()=>(R.rand()<0.5?null:pk([toutes,nbPre])()));


const GSet=(ask,vals,sol)=>({ask,spec:{kind:"set",values:vals},sol});
const PLN=(f,good,b1,b2)=>()=>{const q=f();if(!q)return null;const o=[good,b1,b2].map((t)=>[R.rand(),t]).sort((u,v)=>u[0]-v[0]).map((u)=>u[1]),k=o.indexOf(good)+1;
q.guide=[{ask:"Plan ? Tape "+o.map((t,i)=>(i+1)+" pour « "+t+" »").join(", ")+".",spec:{kind:"value",value:k},sol:"On "+good+"."}].concat(q.guide||[]);return q;};
const instants=()=>{for(let t=0;t<60;t++){const[obj,cs,qui]=pk([["Un plongeur saute d'un tremplin : sa hauteur au-dessus de l'eau",[3,5,10],"il"],["Une balle est lancée vers le haut depuis un balcon : sa hauteur au-dessus du sol",[4,6,8],"elle"],["Un caillou est lancé vers le haut depuis un rocher : sa hauteur au-dessus de la rivière",[2,6,12],"il"]]);
const c=pk(cs),t1=pk([0.2,0.4,0.5,0.6]),t2=pk([0.8,1,1.2,1.4,1.5,1.6,1.8]),b=Math.round(5*(t1+t2)*1e6)/ 1e6,v=Math.round((c+5*t1*t2)*1e6)/ 1e6;if(Math.abs(v-Math.round(v*10)/ 10)>1e-9)continue;
const tm=(t1+t2)/ 2,t0=(b+Math.sqrt(b*b+20*c))/ 10,d=Math.round((c-v)*1e6)/ 1e6;
return{q:obj+" (en m) est "+M("h(t) = -5t^2 + "+nb(b)+"t + "+nb(c))+", où "+M("t")+" est le temps en secondes depuis le départ. Au bout de combien de secondes est-"+qui+" à "+M(nb(v)+"\\ \\text{m}")+" de haut <b>en redescendant</b> ?",
spec:{kind:"value",value:t2},ctx:"instants",co:[12],
sol:M("-5t^2 + "+nb(b)+"t + "+nb(c)+" = "+nb(v))+" ⇔ "+M("-5t^2 + "+nb(b)+"t - "+nb(-d)+" = 0")+" ⇔ "+M("t^2 - "+nb(b/ 5)+"t + "+nb(-d/ 5)+" = 0")+" : "+M("t = "+nb(t1))+" (en montant) ou "+M("t = "+nb(t2))+" (en redescendant). Réponse : "+M(nb(t2))+" s.",
guide:[GS("Équation "+M("h(t) = "+nb(v))+" ramenée à 0 : "+M("-5t^2 + "+nb(b)+"t + c = 0")+". "+M("c")+" = ?",d,M(nb(c)+" - "+nb(v)+" = "+nb(d))+"."),GSet("Solutions (s) ?",[t1,t2],M(nb(t1)+" \\,;\\, "+nb(t2))+"."),GS("Instant en redescendant (s) ?",t2,M(nb(t2))+" (la plus grande).")],
traps:[TR(t1,"C'est en montant ; en redescendant, c'est la plus grande solution."),TR(tm,"C'est l'instant où "+qui+" est au plus haut."),TR(Math.round(t0*1e4)/ 1e4,"On cherche "+M("h(t) = "+nb(v))+", pas "+M("h(t) = 0")+".")]};}return null;};
reg(3,()=>(R.rand()<0.55?null:PLN(instants,"écrire "+M("h(t) = h")+", ramener à 0, résoudre, puis choisir l'instant qui convient","calculer l'image de la hauteur donnée","diviser la hauteur par le coefficient de "+M("t"))()));
})();

