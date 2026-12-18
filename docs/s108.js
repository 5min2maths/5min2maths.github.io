
if(typeof FIG11!=="undefined"&&FIG11)(function(){
const{S,V,cap,patron,habille}=FIG11;
habille("volcone",{"pyr-base":(q,n)=>cap(FIG.pyramid("","h = "+V(n[1])),"aire de la base : "+S(n[0])+"²"),
pyrrect:(q,n)=>FIG.pyramid(S(n[0]),"h = "+V(n[2])).replace(/<\/svg>$/,'<text x="231" y="139" class="f-txt" text-anchor="start" font-size="14">'+S(n[1])+"</text></svg>"),
erreur:(q,n)=>FIG.cone("r = "+S(n[0]),"h = "+S(n[1]))});
habille("airepyr",{face:(q,n)=>FIG.pyramid(S(n[0]),"",{apo:S(n[1])}),"tot-lat":(q,n)=>cap(FIG.pyramid(S(n[0]),""),"aire latérale : "+S(n[1])+"²"),
"patron-arete":(q,n)=>patron(n[0].v,n[1].v,S(n[0]),S(n[1]),"?"),"patron-apo":(q,n)=>patron(n[0].v,Math.sqrt(n[1].v**2-n[0].v**2/ 4),S(n[0]),"?",S(n[1])),
"patron-aire":(q,n)=>patron(n[0].v,Math.sqrt(n[1].v**2-n[0].v**2/ 4),S(n[0]),"",S(n[1]))});


const K=0.35,pz=(N,d)=>{const f=[K*d,K*d],g=GEO(),Fa=N.map((p)=>[p[0]+f[0],p[1]+f[1]]);
N.forEach((p,i)=>{const q=N[(i+1)%N.length];if((q[1]-p[1])*f[0]-(q[0]-p[0])*f[1]>0)g.poly([p,q,Fa[(i+1)%N.length],Fa[i]],"f-shape2");});
return g.poly(N,"f-shape");};
const nc=(svg)=>svg.replace(/<line[^>]*stroke:var\(--margin\)[^>]*\/>/g,"");
habille("vol",{"prisme-base":(q,n)=>cap(nc(FIG.prism("","","h = "+S(n[1]))),"aire de la base : "+S(n[0])+"²"),
trapeze:(q,n)=>{const[B,b,h,L]=n.map((x)=>x.v),k=(B-b)/ 2,N=[[0,0],[B,0],[B-k,h],[k,h]],g=pz(N,L);
return g.seg([k,h],[k,0],{cls:"f-accent",dash:true}).right([k,0],[B,0],[k,h]).side([0,0],[B,0],S(n[0]))
.raw((T)=>T.txt(T.X([B/ 2,h]),T.Y([0,h])-6,S(n[1]))+T.txt(T.X([k,h/ 2])+5,T.Y([k,h/ 2])+4,S(n[2]),"start")).side([B,0],[B+K*L,K*L],S(n[3])).svg("prisme droit à base trapézoïdale",300,180,"f-halo");},
"patron-cyl-inv":(q,n)=>{const[l,h]=[n[0].v,n[1].v],r=l/(2*Math.PI),g=GEO().pt("A",0,0,false).pt("B",l,0,false).pt("C",l,h,false).pt("D",0,h,false).poly(["A","B","C","D"]);
g.circle([l/ 2,h+r],r).circle([l/ 2,-r],r).pt("O",l/ 2,h+r,false).dot("O").seg("O",[l/ 2+r,h+r],{cls:"f-accent"}).side("A","B",S(n[0]),{inside:true}).side("B","C",S(n[1]))
.raw((T)=>T.txt(T.X([l/ 2+r+0.3,h+r]),T.Y([0,h+r])+5,"r = ?","start"));return g.svg("patron d'un cylindre",300,230);}});
habille("volcone",{"section-rayon":(q,n)=>FIG.ballCut(n[0].v,n[1].v,{R:S(n[0]),d:S(n[1]),r:"?"})});
habille("volmanq",{"base-donnee":(q,n)=>cap(/cylindr/.test(q.q)?FIG.cylinder("","h = ?"):nc(FIG.prism("","","h = ?")),"aire de la base : "+S(n[0])+"² ; volume : "+S(n[1])+"³")});
})();

