
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));


const plus=(id,lv,fns,tech)=>{const L=FN11[id]&&FN11[id][lv];if(!L)return;L.push(...fns);if(!tech)return;
const T=(T11[id]=T11[id]||[]),g=T.find((x)=>x[0]===tech[0]);if(g)tech[1].forEach((c)=>g[1].includes(c)||g[1].push(c));else T.push([tech[0],tech[1].slice()]);
if(C11[id]&&typeof C11[id][lv-1]==="string"&&!C11[id][lv-1].includes(tech[0]))C11[id][lv-1]+=" ; "+tech[0];};
const rt=(f)=>()=>{for(let k=0;k<60;k++){const q=f();if(q)return q;}return null;};
const opt=(ok,t,m)=>[t,ok,m];
const mon=(c,p,first)=>{if(c===0)return"";const a=Math.abs(c),s=c<0?(first?"-":" - "):first?"":" + ";return s+(a===1&&p?"":N(a))+(p===2?"x^2":p===1?"x":"");};
const poly=(a,b,c)=>{let s="";[[a,2],[b,1],[c,0]].forEach(([k,p])=>{if(k!==0)s+=mon(k,p,s==="");});return s||"0";};
const pX=(a,b,c)=>[a?a+"*x^2":"",b?(b<0?"-":"+")+Math.abs(b)+"*x":"",c?(c<0?"-":"+")+Math.abs(c):""].join("").replace(/^\+/,"")||"0";
Object.assign(FRCH11,{plus,rt,opt,mon,poly,pX});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

