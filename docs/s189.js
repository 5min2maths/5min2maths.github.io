
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun,HIST,histo,enfants,urne2,stab,freqEst,notation,antEq,antProd,aireFn,allure,linea,phen,propGeo,debit1,reaction,uniteRes,errConv,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));
reprise("valnum");reprise("pow9");reprise("relrep");reprise("pct");reprise("sci");reprise("pyth");reprise("reduire");reprise("echelle");reprise("statfreq");reprise("progcalc");reprise("structexpr");reprise("cos4e");reprise("thales4e");reprise("fracadd");

const fourNo=(lv)=>()=>{for(let t=0;t<40;t++){const q=NOFR4("automat",lv);if(q&&!/^yohaku/.test(q.ctx||"")&&okId(FRCH3.CUR3||"automat",q))return q;}return null;};
const yo3=(lv)=>()=>lv===1?YOHAKU({n:2,op:"+",den:10,dec:true,ctx:"yohaku-decimaux",val:()=>{let x;do x=ri(-99,99);while(x%10===0);return x;},ok:(vs)=>vs.some((x)=>x<0)&&vs.some((x)=>x>0)})
:lv===2?YOHAKU({n:2,op:"+",den:12,ctx:"yohaku-fractions",val:()=>{let x;do x=ri(-23,23);while(x%12===0);return x;},ok:(vs)=>new Set(vs.map((x)=>12/ gcd(Math.abs(x),12))).size>=3})
:YOHAKU({n:2,op:"+",lin:true,ctx:"yohaku-expressions",val:()=>{let a;do a=ri(-5,5);while(!a);return[a,ri(-9,9)];}});
reprise("automat",{only1:true,1:[fourNo(2),fourNo(2),fourNo(2),fourNo(2),yo3(1)],only2:true,2:[fourNo(3),fourNo(3),fourNo(3),fourNo(3),yo3(2)],
3:[fourNo(3),old("automat",3,["hausse","baisse"]),old("automat",3,["difcarres"]),yo3(3)]},[["Pourcentages d'évolution, a² − b² en calcul mental",["hausse","baisse","difcarres"]],["Grilles Yohaku : décimaux, fractions, expressions littérales",["yohaku-decimaux","yohaku-fractions","yohaku-expressions"]]]);
const fnAire=()=>{const P=pk([20,24,30,36]),h=P/ 2;return QE("Complète : l'aire d'un rectangle de périmètre "+M(P+U("cm"))+" dont un côté a pour longueur "+M("x")+" est donnée par "+M("A(x) = \\ldots")+". Écris "+M("A(x)")+".","x*("+h+"-x)","L'autre côté mesure "+M(h+" - x")+" : "+M("A(x) = x("+h+" - x)")+".","fonction-aire");};
reprise("litelab",{2:[fnAire],3:[fnAire]},[["Exprimer une grandeur en fonction de x (aire d'un rectangle)",["fonction-aire"]]]);

Object.assign(FRCH3,{fourNo,yo3,fnAire});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();

