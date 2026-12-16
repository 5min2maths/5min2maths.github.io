
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));

const ogSci=(lv)=>()=>{const a=pk([2.1,3.2,4.9,6.8,7.7,1.9]),b=pk([1.8,2.9,3.1,4.2,5.1]),p=ri(2,6),q=lv===1?ri(2,4):-ri(1,4),ar=Math.round(a),br=Math.round(b),est=ar*br,e=p+q;
return V("Donne un ordre de grandeur de "+M(N(a)+" \\times 10^{"+p+"} \\times "+N(b)+" \\times 10^{"+q+"}")+" en arrondissant "+M(N(a))+" et "+M(N(b))+" à l'unité. Écris le résultat "+M("k \\times 10^{n}")+" : que vaut "+M("k")+" (avec "+M("n = "+e)+") ?",est,M(N(a)+" \\approx "+ar)+", "+M(N(b)+" \\approx "+br)+" : "+M(ar+" \\times "+br+" \\times 10^{"+p+" + "+NP(q)+"} = "+est+" \\times 10^{"+e+"}")+".","og-sci",[GR("Arrondis "+M(N(a))+" à l'unité.",ar,M(N(a)+" \\approx "+ar)+"."),GR("Calcule "+M(ar+" \\times "+br)+".",est,M(ar+" \\times "+br+" = "+est)+".")],[TR(r6(a*b),"On demande un ordre de grandeur : arrondis d'abord.")]);};
const VRAI=[["La masse d'une pomme",["150 g",true],["1,5 kg",false],["15 mg",false]],["La hauteur d'un immeuble de 5 étages",["16 m",true],["160 m",false],["1,6 m",false]],["La durée d'un trajet de 600 km en TGV",["2 h",true],["20 h",false],["20 min",false]],["Le volume d'eau d'une baignoire pleine",["200 L",true],["20 L",false],["2 000 L",false]],["L'aire d'une salle de classe",["60 m²",true],["6 m²",false],["600 m²",false]],["La vitesse d'un cycliste en ville",["15 km/h",true],["150 km/h",false],["1,5 km/h",false]]];
const vrais=()=>{const[g,...o]=pk(VRAI);return choose("Une élève a calculé la grandeur suivante : "+g.toLowerCase()+". Quel résultat est vraisemblable ?",sh(o.map(([t,ok])=>[t,ok,"Compare avec une grandeur que tu connais."])),"Seule une valeur a le bon ordre de grandeur : "+o.find((x)=>x[1])[0]+".","vraisemblance");};





const P10=(e)=>"10^{"+e+"}";
const nOf=(v)=>Math.floor(Math.log10(Math.abs(v))+1e-9);
const SCIT=(v)=>{const n=nOf(v),a=r6(v/ Math.pow(10,n));return N(a)+" \\times "+P10(n);};
Object.assign(FRCH10,{ogSci,VRAI,vrais,P10,nOf,SCIT});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

