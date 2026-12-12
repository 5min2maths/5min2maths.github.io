
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));




const{GP,TP}=TRX;
const P3=(A)=>"("+A.map(N).join(" \\,;\\, ")+")",V3c=(u)=>"\\begin{pmatrix} "+u.map(N).join(" \\\\ ")+" \\end{pmatrix}";
const dot3=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2],add3=(A,u,t)=>A.map((x,i)=>x+t*u[i]);
const plE=(n,d)=>{let o="";[[n[0],"x"],[n[1],"y"],[n[2],"z"],[d,""]].forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),t=(a===1&&v?"":N(a))+v;o+=o?(c<0?" - ":" + ")+t:(c<0?"-":"")+t;});return o+" = 0";};
const cmpT=(a,b,t)=>(!b?N(a):(a?N(a)+(b<0?" - ":" + "):b<0?"-":"")+(Math.abs(b)===1?"":N(Math.abs(b)))+t);
const parD=(A,u,t="t")=>"\\begin{cases} x = "+cmpT(A[0],u[0],t)+" \\\\ y = "+cmpT(A[1],u[1],t)+" \\\\ z = "+cmpT(A[2],u[2],t)+" \\end{cases}";
const NNORM=[[1,2,2,3],[2,1,2,3],[2,2,1,3],[1,-2,2,3],[2,-1,-2,3],[-2,2,1,3],[2,3,6,7],[3,-6,2,7],[6,2,-3,7],[2,-3,6,7],[1,4,8,9],[4,-4,7,9],[8,1,-4,9]];
const rpt=()=>[ri(-5,5),ri(-5,5),ri(-5,5)];
const FT=(v)=>{const f=fS(v);if(!f.includes("/"))return N(v);const[u,w]=f.replace("-","").split("/");return(v<0?"-":"")+"\\frac{"+u+"}{"+w+"}";};

const hid=(v,arr)=>Math.abs(v)<2||!Number.isInteger(v)||!arr.some((x)=>Math.abs(x)===Math.abs(v));
const rvec=()=>{let u;do{u=[ri(-4,4),ri(-4,4),ri(-4,4)];}while(u.filter((x)=>x).length<2);return u;};

const colin3=(w,n)=>w[0]*n[1]===w[1]*n[0]&&w[1]*n[2]===w[2]*n[1]&&w[0]*n[2]===w[2]*n[0];
Object.assign(FRCH12,{GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

