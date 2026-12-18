





var FIG11=(function(){
if(typeof VARX==="undefined"||typeof FIG==="undefined"||typeof GF==="undefined"||typeof GEO==="undefined")return null;
const p11=()=>{const p=(typeof Engine!=="undefined"&&Engine.curProf)||(typeof state!=="undefined"&&state&&state.profile);return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const nu=(q)=>[...String(q.q).replace(/\\text\{'\}/g,"").replace(/\{,\}/g,",").replace(/\\text\{([^}]*)\}/g,"$1")
.replace(/\^\{?\d\}?|²|³/g,"").replace(/\\[ ,;]|\\\(|\\\)|<[^>]+>/g," ").matchAll(/(\d+(?:,\d+)?)\s*(mm|cm|dm|km|m)?(?![\w])/g)].map((m)=>({v:+m[1].replace(",","."),s:m[1]+(m[2]?" "+m[2]:"")}));
const S=(x)=>x.s,V=(x)=>String(x.v).replace(".",","),RT=(a,b,la,lb,lc)=>GF.rightTri(a,b,{la,lb,lc,names:false});

const cap=(svg,t)=>{const m=/viewBox="0 0 (\d+) (\d+)"/.exec(svg);if(!m)return svg;const W=+m[1],H=+m[2];
return svg.replace(m[0],'viewBox="0 0 '+W+" "+(H+22)+'"').replace(/<\/svg>$/,'<text x="'+W/ 2+'" y="'+(H+15)+'" class="f-txt" text-anchor="middle" font-size="13">'+t+"</text></svg>");};

const rd=(w,h,lw,lh,ld,lab)=>GEO().pt("A",0,0,false).pt("B",w,0,false).pt("C",w,h,false).pt("D",0,h,false).poly(["A","B","C","D"]).seg("A","C",{cls:"f-accent",dash:true}).side("A","B",lw).side("B","C",lh)
.raw((T)=>T.txt(T.X([0.5*w,0.22*h]),T.Y([0.5*w,0.22*h]),ld,"start")).svg(lab,300,190,"f-halo");

const patron=(c,a,lc,la,ls)=>{const h=c/ 2,g=GEO().pt("P",-h,-h,false).pt("Q",h,-h,false).pt("R",h,h,false).pt("U",-h,h,false).pt("S",h+a,0,false).pt("M",h,0,false);
g.poly(["P","Q","R","U"],"f-fill2").poly(["Q","R","S"]).poly(["P","Q",[0,-h-a]]).poly(["R","U",[0,h+a]]).poly(["U","P",[-h-a,0]]).side("U","P",lc,{inside:true});
if(la)g.seg("M","S",{cls:"f-accent",dash:true}).raw((T)=>T.txt(T.X([h+a/ 2,0]),T.Y([h+a/ 2,0])-5,la));
if(ls)g.side("R","S",ls);return g.svg("patron d'une pyramide à base carrée",300,230,"f-halo");};

const sem=(k,l1,l2,a1,a2)=>{const z=Math.max(0.4,Math.min(3,k)),o=4+1.2*Math.max(1,z),T0=[[0,0],[4,0],[1.4,2.6]],g=GEO();
T0.forEach((p,i)=>g.pt("A"+i,p[0],p[1],false).pt("B"+i,o+z*p[0],z*p[1],false));
return g.poly(["A0","A1","A2"]).poly(["B0","B1","B2"]).side("A0","A1",l1).side("B0","B1",l2).text("A2",a1,0,-9).text("B2",a2,0,-9).svg("deux triangles semblables");};

const hom=(k,l)=>{const A=[1.4,1],B=[1.6,-0.6],g=GEO().pt("O",0,0,false).pt("A",A[0],A[1]).pt("B",B[0],B[1]).pt("A'",k*A[0],k*A[1]).pt("B'",k*B[0],k*B[1]);
["A","B","A'","B'"].forEach((X)=>g.seg("O",X,{dash:true}));return g.dot("O").seg("A","B",{w:2}).seg("A'","B'",{w:2}).side("A","B",l).side("A'","B'","?").svg("segment et son image par une homothétie");};
const rapport=(q)=>{const m=/rapport \\\((-?)(?:\\frac\{(\d+)\}\{(\d+)\}|([\d{},]+))\\\)/.exec(String(q.q));if(!m)return null;const v=m[2]?m[2]/ m[3]:+m[4].replace("{,}",".");return m[1]?-v:v;};

const habille=(id,F)=>{for(const lv of[1,2]){const a=VARX[id]&&VARX[id][lv];if(a)a.forEach((f,i)=>{const w=()=>{const q=f();const g=q&&!q.fig&&p11()&&F[q.ctx];if(g){try{const s=g(q,nu(q),q.spec&&q.spec.value);if(s)q.fig=s;}catch(e){}}return q;};a[i]=Object.assign(w,f);});}};
return{S,V,RT,cap,rd,patron,sem,hom,rapport,habille};
})();
if(FIG11)FIG11.habille("thales",{"semblables-aire":(q,n)=>FIG11.sem(n[1].v/ n[0].v,n[0].s,n[1].s,"aire : "+n[2].s+"²","aire : ?")});


if(FIG11)FIG11.habille("thales",{"homme-ombre":(q,n)=>{const[h,s,D]=n.map((x)=>x.v),s2=Math.max(s,0.22*D),H=(D*h)/ s,p=D-s2,hp=(H*s2)/ D,e=0.12*D,y=-0.17*D,g=GEO();
g.poly([[-e,0],[0,0],[0,H],[-e,H]],"f-shape2").seg([-2*e,0],[D+e/ 2,0]).seg([0,H],[D,0],{dash:true}).seg([p,0],[p,hp],{w:3}).side([-e,0],[-e,H],"?").seg([0,y],[D,y],{w:0.8}).seg([0,y*0.6],[0,y*1.4]).seg([D,y*0.6],[D,y*1.4]);
g.raw((T)=>T.txt(T.X([p,hp/ 2])-6,T.Y([p,hp/ 2])+4,n[0].s,"end")+T.txt(T.X([(p+D)/ 2,0]),T.Y([0,0])+15,n[1].s)+T.txt(T.X([D/ 2,y]),T.Y([0,y])+16,n[2].s)
+(s2>s?'<text x="'+T.X([D,H])+'" y="'+T.Y([D,H])+'" class="f-txt" text-anchor="end" font-size="10">(pas à l\'échelle)</text>':"")).add([D,H]);
return g.svg("édifice, personne et leurs ombres",300,190,"f-halo");}});

