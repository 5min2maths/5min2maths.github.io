



(function(){
if(typeof VARX==="undefined"||typeof FIG==="undefined"||typeof GF==="undefined"||typeof GEO==="undefined")return;
const p9=()=>{const p=(typeof Engine!=="undefined"&&Engine.curProf)||(typeof state!=="undefined"&&state&&state.profile);return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===9);};
const nu=(q)=>[...String(q.q).replace(/\{,\}/g,",").replace(/\\text\{([^}]*)\}/g,"$1").replace(/\^\{?\d\}?|²|³/g,"").replace(/\\[ ,;]|\\\(|\\\)|<[^>]+>/g," ")
.matchAll(/(\d+(?:,\d+)?)\s*(cm|dm|m)?(?![\w])/g)].map((m)=>({v:+m[1].replace(",","."),s:m[1]+(m[2]?" "+m[2]:"")}));
const S=(x)=>x.s,k=(q)=>[2,3,4,5][["double","triple","quadruple","quintuple"].findIndex((w)=>new RegExp("le "+w).test(q.q))]||0;
const voisins=(q,n)=>{const m=k(q),a=m?180/(m+1):n[0]?(180-n[0].v)/ 2:0;return a>0?GF.paraAngles(a,{la:" ",lb:"?"}):null;};
const F={
perim:{"rect-largeur":(q,n,v)=>/largeur de/.test(q.q)&&v?GF.rect(v,n[1].v,{lw:"?",lh:S(n[1])}):null},
aire2:{"para-aire":(q,n)=>GF.para(n[0].v,n[1].v,{lb:S(n[0]),lh:S(n[1])}),
comparer:(q,n)=>{const[D,d0,b,h]=n.map((x)=>x.v),d=Math.max(d0,0.45*D),e=Math.max(D,b)*0.25,g=GEO(),o=D+e;
g.poly([[0,0],[D/ 2,d/ 2],[D,0],[D/ 2,-d/ 2]]).seg([0,0],[D,0],{dash:true}).seg([D/ 2,d/ 2],[D/ 2,-d/ 2],{dash:true})
.poly([[o,-h/ 2],[o+b,-h/ 2],[o+b+h*0.5,h/ 2],[o+h*0.5,h/ 2]]).seg([o+h*0.5,h/ 2],[o+h*0.5,-h/ 2],{cls:"f-accent",dash:true})
.raw((T)=>T.txt(T.X([0,0])-5,T.Y([0,0])+4,S(n[0]),"end")+T.txt(T.X([D/ 2,0]),T.Y([0,d/ 2])-6,S(n[1]))
+T.txt(T.X([o+b/ 2,0]),T.Y([0,-h/ 2])+16,S(n[2]))+T.txt(T.X([o+h*0.5,0])+5,T.Y([0,0])+4,S(n[3]),"start"));
return g.svg("losange et parallélogramme",300,170,"f-halo");}},
angtype:{plat:(q)=>{const m=k(q);if(!m)return null;const a=(180/(m+1))*Math.PI/ 180;
return GEO().pt("O",0,0,false).pt("A",3,0,false).pt("B",-3,0,false).pt("C",2.6*Math.cos(a),2.6*Math.sin(a),false).seg("A","B").seg("O","C").angle("O","A","C"," ",{r:24}).angle("O","C","B","?",{r:30}).svg("angle plat partagé en deux");}},
quadri:{multiple:voisins,"plus-de":voisins},
solides:{"patron-pave-aire":(q,n)=>FIG.box(S(n[0]),S(n[1]),S(n[2]))}};
for(const id in F)for(const lv of[1,2]){const a=VARX[id]&&VARX[id][lv];if(a)a.forEach((f,i)=>{const w=()=>{const q=f();const g=q&&!q.fig&&p9()&&F[id][q.ctx];if(g){try{const s=g(q,nu(q),q.spec&&q.spec.value);if(s)q.fig=s;}catch(e){}}return q;};a[i]=Object.assign(w,f);});}
})();

