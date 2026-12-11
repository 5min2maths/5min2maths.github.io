
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));





const GX12=TRX.GX;
const plus=(id,lv,fns,tech)=>{const L=FN12[id]&&FN12[id][lv];if(!L)return;L.push(...fns);if(!tech)return;
const T=(T12[id]=T12[id]||[]),g=T.find((x)=>x[0]===tech[0]);if(g)tech[1].forEach((c)=>g[1].includes(c)||g[1].push(c));else T.push([tech[0],tech[1].slice()]);
if(C12[id]&&typeof C12[id][lv-1]==="string"&&!C12[id][lv-1].includes(tech[0]))C12[id][lv-1]+=" ; "+tech[0];};
const opt=(ok,t,m)=>[t,ok,m];
const PL=(v)=>String(r6(v)).replace(".",",");
const cf=(v,e)=>(v===1?e:v===-1?"-"+e:r6(v)+"*"+e);
const tabX=(xs,ys,f="f(x)")=>M("\\begin{array}{c|"+"c".repeat(xs.length)+"} x & "+xs.map(N).join(" & ")+" \\\\ \\hline "+f+" & "+ys.map(N).join(" & ")+" \\end{array}");
Object.assign(FRCH12,{GX12,plus,opt,PL,cf,tabX});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

