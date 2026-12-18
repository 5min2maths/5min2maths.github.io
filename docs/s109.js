
if(typeof FIG11!=="undefined"&&FIG11)(function(){
const{S,RT,rd,habille}=FIG11;
habille("pyth",{echelle:(q,n,v)=>RT(v,n[1].v,"?",S(n[1]),S(n[0])),"echelle-fenetre":(q,n)=>RT(n[0].v,n[1].v,S(n[0]),S(n[1]),"?"),
toboggan:(q,n)=>RT(n[0].v,n[1].v,S(n[0]),S(n[1]),"?"),rampe:(q,n)=>RT(n[0].v,n[1].v,S(n[0]),S(n[1]),"?"),
"rampe-sol":(q,n,v)=>RT(n[1].v/ 100,v/ 100,S(n[1]),"?",S(n[0])),"ecran-h":(q,n,v)=>rd(n[1].v,v,S(n[1]),"?",S(n[0]),"écran rectangulaire et sa diagonale"),


mat:(q,n,v)=>RT(v,n[1].v,"?",S(n[1]),S(n[0])),cerfvolant:(q,n,v)=>RT(v,n[1].v,"?",S(n[1]),S(n[0])),isorect:(q,n)=>RT(1,1,"?","?",S(n[0])),
parc:(q,n)=>rd(n[0].v,n[1].v,S(n[0]),S(n[1]),"","parc rectangulaire et sa diagonale"),terrain:(q,n)=>/coin opposé/.test(q.q)?rd(n[0].v,n[1].v,S(n[0]),S(n[1]),"","terrain rectangulaire et sa diagonale"):null,
erreur:(q,n,v)=>/hypoténuse mesure/.test(q.q)?RT(n[1].v,v,S(n[1]),"b = ?",S(n[0])):null});

habille("pythfig",{"hexagone-haut":(q,n)=>{const V=[0,1,2,3,4,5].map((i)=>[Math.cos((i*Math.PI)/ 3),Math.sin((i*Math.PI)/ 3)]),O=[0,0],M=[0,-Math.sqrt(3)/ 2],g=GEO().poly(V,"f-shape").poly([O,V[4],V[5]],"f-fill2");
V.forEach((p)=>g.seg(O,p,{dash:true}));return g.seg(O,M,{cls:"f-accent",w:2}).right(M,V[5],O).dot(O).side(V[4],V[5],S(n[0])).raw((T)=>T.txt(T.X([0.07,-0.42]),T.Y([0,-0.42])+4,"?","start")).svg("hexagone régulier découpé en six triangles équilatéraux",300,190);}});
})();

