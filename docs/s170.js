










(function(){
if(typeof VARX==="undefined"||typeof GF==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],I=(a,b)=>R.int(a,b),P=0.25;
const nb=(v)=>(Number.isInteger(v)?mille(v):String(+v.toFixed(2)).replace(".",","));
const fr=(a,b)=>M("\\frac{"+a+"}{"+b+"}"),X=(s)=>M(s),u_=(v,u)=>nb(v)+" "+u;




const SV=(x,y,s,cls,a)=>'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" class="'+cls+'" text-anchor="'+(a||"middle")+'" font-size="14">'+s+"</text>";
const brH=(x1,x2,y,s)=>{const m=(x1+x2)/ 2,h=7*s,q=Math.min(8,(x2-x1)/ 4);
return'<path d="M'+x1.toFixed(1)+","+y+" q0,"+-h+" "+q+","+-h+" L"+(m-q).toFixed(1)+","+(y-h)+" q"+q+",0 "+q+","+-h+" q0,"+h+" "+q+","+h+" L"+(x2-q).toFixed(1)+","+(y-h)+" q"+q+",0 "+q+","+h+'" class="f-line" fill="none"/>';};
GF.barres=(rows,b=[],T,ins=[])=>{
const W=340,lw=rows.some((r)=>r.l)?58:10,rw=T!=null?62:10,U=Math.max(...rows.map((r)=>r.n+(r.x||0)));
const cw=Math.min(70,(W-lw-rw)/ U),X0=(k)=>lw+k*cw,Y=[],h=28;let y=4,g="";
rows.forEach((r,i)=>{y+=b.some((z)=>z[0]===i&&z[4]>0)?36:4;Y.push(y);y+=h+(b.some((z)=>z[0]===i&&z[4]<0)?41:6);});
rows.forEach((r,i)=>{const y0=Y[i];
for(let k=0;k<r.n;k++){const cut=k>=r.n-(r.c||0);
g+='<rect x="'+X0(k).toFixed(1)+'" y="'+y0+'" width="'+cw.toFixed(1)+'" height="'+h+'" class="'+(cut?"f-soft":k<(r.s||0)?"f-fill":"f-shape2")+'"'+(cut?' stroke-dasharray="4 3"':"")+"/>";}
if(r.x){g+='<rect x="'+X0(r.n).toFixed(1)+'" y="'+y0+'" width="'+(r.x*cw).toFixed(1)+'" height="'+h+'" class="f-shape2" stroke-dasharray="2 2"/>';
if(r.xl)g+=SV(X0(r.n+r.x/ 2),y0+19,r.xl,"f-txt");}
if(r.l)g+=SV(lw-6,y0+19,r.l,"f-txt","end");});
ins.forEach(([i,k,s])=>{g+=SV(X0(k+0.5),Y[i]+19,s,"f-txt");});
b.forEach(([i,a,z,s,d])=>{const x1=X0(a)+1,x2=X0(z)-1,yb=d>0?Y[i]-3:Y[i]+h+3,w=String(s).length*7.4+6;
g+=brH(x1,x2,yb,d)+(s===""?"":SV(Math.max(w/ 2+2,Math.min(W-w/ 2-2,(x1+x2)/ 2)),d>0?yb-17:yb+30,s,(s==="?"?"f-accent ":"")+"f-txt f-tick"));});
if(T!=null){const xr=X0(U)+6,y1=Y[0],y2=Y[Y.length-1]+h,m=(y1+y2)/ 2;
g+='<path d="M'+xr.toFixed(1)+","+y1+" q7,0 7,8 L"+(xr+7).toFixed(1)+","+(m-6)+" q0,6 7,6 q-7,0 -7,6 L"+(xr+7).toFixed(1)+","+(y2-8)+" q0,8 -7,8"+'" class="f-line" fill="none"/>'+(T===""?"":SV(xr+17,m+5,T,(T==="?"?"f-accent ":"")+"f-txt","start"));}
return'<svg class="fig" viewBox="0 0 '+W+" "+y+'" role="img" aria-label="modèle en barres" xmlns="http://www.w3.org/2000/svg">'+g+"</svg>";
};

const BR="Fais le schéma au brouillon (des barres en parts égales). ",dv=(x,d)=>(d===1?X(nb(x)):X(nb(x)+" \\div "+d+" = "+nb(x/ d)));
const el=(t)=>(typeof t==="string"?t.replace(/\b(de|que) (?=(?:Elio|Inès|Alice)\b)/g,(m,w)=>(w==="de"?"d'":"qu'")):t);
const Q=(ctx,lv,q,val,unit,part,partSol,ask,sol,traps,fig,partQ)=>{
const g1=GS((lv===3?BR:"")+"Combien vaut une part"+(partQ?" ("+partQ+")":"")+" ?",part,partSol+"."),o={ctx,traps:traps.filter(([v])=>v>0).map(([v,m])=>TRAP(v,m)),
guide:[g1,GS(ask,val,X(nb(val))+(unit?" "+unit:"")+".")],fig};
o.guide.forEach((z)=>{z.ask=el(z.ask);z.sol=el(z.sol);});o.traps.forEach((z)=>{z.m=el(z.m);});
const r=QV(el(q),val,el(sol),o);r.hint=lv===3?"Fais un schéma en barres : des parts égales, puis cherche ce que vaut une part.":"Cherche d'abord ce que vaut une part.";return r;};
const NF=["Lina","Mia","Zoé","Inès","Léa","Nina","Alice"],NG=["Noé","Sam","Tom","Yanis","Elio","Hugo","Luca"],NOMS=NF.concat(NG);
const tri=()=>{const a=pk(NF),b=pk(NG);let c;do c=pk(NOMS);while(c===a||c===b);return R.rand()<0.5?[a,b,c]:[b,a,c];};
const deux=()=>{const a=pk(NOMS);let b;do b=pk(NOMS);while(b===a);return[a,b];};

const CT=[
["les élèves d'une classe ; en couleur, ceux qui font du sport en club","Dans une classe, les # des élèves font du sport en club","Combien d'élèves la classe compte-t-elle ?","Combien d'élèves font du sport en club ?","Combien d'élèves ne font pas de sport en club ?","élèves",16,30,"Il y a @ élèves de plus qui font du sport en club que d'élèves qui n'en font pas.","Les @ autres élèves n'en font pas."],
["les pages d'un roman ; en couleur, celles que Lina a déjà lues","Lina a déjà lu les # des pages de son roman","Combien de pages le roman a-t-il ?","Combien de pages Lina a-t-elle déjà lues ?","Combien de pages lui reste-t-il à lire ?","pages",120,480,"Elle a lu @ pages de plus qu'il ne lui en reste.","Il lui reste @ pages à lire."],
["une randonnée ; en couleur, la distance déjà parcourue","Une famille a déjà parcouru les # d'une randonnée","Quelle est la longueur de la randonnée (en km) ?","Quelle distance la famille a-t-elle déjà parcourue (en km) ?","Quelle distance lui reste-t-il à parcourir (en km) ?","km",9,36,"La distance parcourue dépasse de @ km celle qui reste.","Il lui reste @ km à parcourir."],
["les pièces d'un puzzle ; en couleur, celles qui sont déjà posées","Tom a déjà posé les # des pièces de son puzzle","Combien de pièces le puzzle compte-t-il ?","Combien de pièces Tom a-t-il déjà posées ?","Combien de pièces lui reste-t-il à poser ?","pièces",200,1000,"Il a posé @ pièces de plus qu'il ne lui en reste.","Il lui reste @ pièces à poser."],
["les arbres d'un verger ; en couleur, les pommiers, les autres sont des poiriers","Dans un verger, les # des arbres sont des pommiers, les autres des poiriers","Combien d'arbres le verger compte-t-il ?","Combien y a-t-il de pommiers ?","Combien y a-t-il de poiriers ?","arbres",24,180,"Il y a @ pommiers de plus que de poiriers.","Il y a @ poiriers."],
["les places d'une salle de concert ; en couleur, les places déjà vendues","Pour un concert, les # des places de la salle sont déjà vendues","Combien de places la salle compte-t-elle ?","Combien de places sont déjà vendues ?","Combien de places sont encore libres ?","places",120,900,"Il y a @ places vendues de plus que de places libres.","Il reste @ places libres."],
["l'eau d'une citerne pleine ; en couleur, l'eau utilisée pour l'arrosage","On a utilisé pour l'arrosage les # de l'eau d'une citerne pleine","Quelle est la contenance de la citerne (en L) ?","Combien de litres a-t-on utilisés ?","Combien de litres reste-t-il ?","L",300,3000,"On a utilisé @ L de plus qu'il n'en reste.","Il reste @ L dans la citerne."],
];
const FAB=[[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[3,7],[4,7],[5,6],[3,8],[5,8],[7,8],[4,9],[7,10]];

const tirFr=(C,ok)=>{for(;;){const[a,b]=pk(FAB),step=C[7]>=300?10:1,u=step*I(1,Math.floor(C[7]/ b/ step)),T=u*b;
if(T>=C[6]&&T<=C[7]&&u>1&&(!ok||ok(a,b)))return[a,b,u,T];}};
const FO={
1:[()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a)=>a>=2),v=a*u;
return Q("barres-tout",1,"Le schéma représente "+C[0]+". "+C[2],T,C[5],u,X(nb(v)+" \\div "+a+" = "+nb(u)),C[2],a+" parts valent "+u_(v,C[5])+" : une part vaut "+X(nb(v)+" \\div "+a+" = "+nb(u))+", et le tout ("+b+" parts) "+X(b+" \\cdot "+nb(u)+" = "+nb(T))+" "+C[5]+".",
[[u,"C'est la valeur d'une seule part : le tout en compte "+b+"."],[v*a/ b,"Ce sont les parts colorées qui valent "+u_(v,C[5])+", pas le tout."],[v*b,"Divise d'abord par le nombre de parts colorées."]],GF.barres([{n:b,s:a}],[[0,0,b,"?",1],[0,0,a,u_(v,C[5]),-1]]));},
()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a)=>a>=2),v=a*u;
return Q("barres-partie",1,"Le schéma représente "+C[0]+". "+C[3],v,C[5],u,X(nb(T)+" \\div "+b+" = "+nb(u)),C[3],"Le tout ("+b+" parts) vaut "+u_(T,C[5])+" : une part vaut "+X(nb(T)+" \\div "+b+" = "+nb(u))+", et "+a+" parts "+X(a+" \\cdot "+nb(u)+" = "+nb(v))+" "+C[5]+".",
[[u,"C'est une seule part : il y en a "+a+" en couleur."],[(b-a)*u,"Ce sont les parts sans couleur."],[T-a,"On ne soustrait pas le nombre de parts : cherche ce que vaut une part."]],GF.barres([{n:b,s:a}],[[0,0,b,u_(T,C[5]),1],[0,0,a,"?",-1]]));},
()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a,b)=>b-a>=2),v=(b-a)*u;
return Q("barres-reste",1,"Le schéma représente "+C[0]+". "+C[4],v,C[5],u,X(nb(T)+" \\div "+b+" = "+nb(u)),C[4],"Le tout ("+b+" parts) vaut "+u_(T,C[5])+" : une part vaut "+X(nb(T)+" \\div "+b+" = "+nb(u))+", et les "+(b-a)+" parts sans couleur "+X((b-a)+" \\cdot "+nb(u)+" = "+nb(v))+" "+C[5]+".",
[[u,"C'est une seule part."],[a*u,"Ce sont les parts en couleur ; on demande les autres."]],GF.barres([{n:b,s:a}],[[0,0,b,u_(T,C[5]),1],[0,a,b,"?",-1]]));}],
2:[()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a,b)=>b-a>=2),v=(b-a)*u;
return Q("barres-reste-tout",2,C[1].replace("#",fr(a,b))+". "+C[9].replace("@",nb(v))+" "+C[2],T,C[5],u,X(nb(v)+" \\div "+(b-a)+" = "+nb(u)),C[2],"Le reste, ce sont "+(b-a)+" parts sur "+b+" : une part vaut "+X(nb(v)+" \\div "+(b-a)+" = "+nb(u))+", et le tout "+X(b+" \\cdot "+nb(u)+" = "+nb(T))+" "+C[5]+".",
[[v*b/ a,"Les "+u_(v,C[5])+" sont le reste ("+(b-a)+" parts), pas les "+fr(a,b)+"."],[u,"C'est une seule part."],[a*u,"C'est la partie utilisée ; on demande le tout."]],GF.barres([{n:b,s:a}],[[0,0,b,"?",1],[0,a,b,"",-1]]));},
()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a,b)=>b-a>=2),v=(b-a)*u,w=a*u;
return Q("barres-reste-partie",2,C[1].replace("#",fr(a,b))+". "+C[9].replace("@",nb(v))+" "+C[3],w,C[5],u,X(nb(v)+" \\div "+(b-a)+" = "+nb(u)),C[3],"Le reste, ce sont "+(b-a)+" parts sur "+b+" : une part vaut "+X(nb(v)+" \\div "+(b-a)+" = "+nb(u))+", et les "+a+" parts "+X(a+" \\cdot "+nb(u)+" = "+nb(w))+" "+C[5]+".",
[[T,"C'est le tout ; on demande seulement la partie."],[u,"C'est une seule part."],[v*a/ b,"Les "+u_(v,C[5])+" sont le reste, pas le tout."]],GF.barres([{n:b,s:a}],[[0,0,a,"?",1],[0,a,b,"",-1]]));},
()=>{const C=pk(CT),[a,b,u,T]=tirFr(C,(a,b)=>2*a>b),d=(2*a-b)*u;
return Q("barres-ecart",2,C[1].replace("#",fr(a,b))+". "+C[8].replace("@",nb(d))+" "+C[2],T,C[5],u,dv(d,2*a-b),C[2],"Les deux parties : "+a+" parts et "+(b-a)+" parts ; l'écart, "+(2*a-b)+" part"+(2*a-b>1?"s":"")+", vaut "+u_(d,C[5])+" : une part vaut "+dv(d,2*a-b)+", et le tout "+X(b+" \\cdot "+nb(u)+" = "+nb(T))+" "+C[5]+".",
[[d*b,"L'écart ne vaut pas une part : compte les parts de différence."],[a*u,"C'est la plus grande partie ; on demande le tout."],[d*b/ a,"L'écart n'est pas les "+fr(a,b)+" : compare les deux parties."]],GF.barres([{n:b,s:a}],[[0,0,b,"?",1],[0,b-a,a,"",-1]]));}],
3:[()=>{const[A,B]=deux(),it=pk([["cartes à collectionner","cartes"],["timbres","timbres"],["billes","billes"],["autocollants","autocollants"]]);
for(;;){const[a,b]=pk([[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,8]]),u=I(3,15),T=(a+b)*u,w=b*u;if(T>200||T===w)continue;
return Q("barres-compare",3,A+" a les "+fr(a,b)+" du nombre de "+it[0]+" de "+B+". À eux deux, ils en ont "+T+". Combien de "+it[1]+" a "+B+" ?",w,it[1],u,X(T+" \\div "+(a+b)+" = "+u),"Combien de "+it[1]+" a "+B+" ?",
B+" : "+b+" parts ; "+A+" : "+a+" de ces parts ; ensemble "+(a+b)+" parts = "+T+" : une part vaut "+X(T+" \\div "+(a+b)+" = "+u)+", et "+B+" a "+X(b+" \\cdot "+u+" = "+w)+" "+it[1]+".",
[[T-T*a/ b,"Les "+fr(a,b)+" se rapportent à ce qu'a "+B+", pas au total."],[a*u,"C'est ce qu'a "+A+"."],[u,"C'est une seule part."]],null,fr(1,b)+" de ce qu'a "+B);}},
()=>{const g=pk([["un club de judo","membres"],["une chorale","choristes"],["un camp de ski","participants"],["un club d'échecs","membres"]]);
for(;;){const[a,b]=pk([[3,5],[4,7],[5,9],[5,8],[7,12],[2,3]]),u=I(2,9),k=(2*a-b)*u,T=b*u;if(T>60||k===T||k<2)continue;
return Q("barres-equilibre",3,"Dans "+g[0]+", les "+fr(a,b)+" des "+g[1]+" sont des filles. "+k+" garçons s'inscrivent : il y a alors autant de garçons que de filles. Combien de "+g[1]+" y avait-il avant ?",T,g[1],u,dv(k,2*a-b),"Combien de "+g[1]+" avant ?",
"Filles : "+a+" parts, garçons : "+(b-a)+" parts. Les "+k+" garçons comblent l'écart de "+(2*a-b)+" part"+(2*a-b>1?"s":"")+" : une part vaut "+dv(k,2*a-b)+", et le groupe de départ "+X(b+" \\cdot "+u+" = "+T)+" "+g[1]+".",
[[T+k,"C'est l'effectif après l'arrivée des garçons."],[a*u,"C'est le nombre de filles."],[k*b,"Les "+k+" garçons comblent l'écart entre filles et garçons : combien de parts ?"]],null,fr(1,b)+" du groupe de départ");}},
()=>{const c=pk([["Pour son anniversaire, # a reçu de l'argent. Il en dépense @ pour un livre, puis % de ce qui reste pour un jeu. Il lui reste & CHF. Combien d'argent avait-il reçu (en CHF) ?","CHF",40,240,"l'argent reçu"],
["Une citerne est pleine. En mai, on utilise @ de son eau, puis en juin % de ce qui reste. Il reste & L. Quelle est la contenance de la citerne (en L) ?","L",600,3000,"la contenance"],
["Une randonnée dure trois jours. Le premier jour, on parcourt @ du trajet, le deuxième jour % de ce qui reste. Il reste & km pour le troisième jour. Quelle est la longueur du trajet (en km) ?","km",24,90,"le trajet"]]);
for(;;){const n=pk([3,4,5]),j=I(1,n-2),m=n-1,gj=gcd(j,m),T=I(2,40)*n*(c[2]>=600?10:1),u=T/ n,v=(n-1-j)*u;if(T<c[2]||T>c[3]||!Number.isInteger(u))continue;
const f2=j*2===m?"la moitié":fr(j/ gj,m/ gj),q=c[0].replace("#",pk(NG)).replace("@","le "+["","","","tiers","quart","cinquième"][n]+" ("+fr(1,n)+")").replace("%",f2).replace("&",nb(v));
return Q("barres-reste-reste",3,q,T,c[1],u,dv(v,n-1-j),"Et "+c[4]+" ?",
"Barre en "+n+" parts : la 1re part part d'abord ; "+f2+" des "+m+" parts qui restent, c'est "+j+" part"+(j>1?"s":"")+". Il reste "+(n-1-j)+" part"+(n-1-j>1?"s":"")+" = "+u_(v,c[1])+" : une part vaut "+dv(v,n-1-j)+", et le tout "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" "+c[1]+".",
[[v*n,"Après la 1re dépense, il ne reste pas une seule part : compte les parts qui restent à la fin."],[v*n/(n-1),"N'oublie pas la 2e étape."],[u,"C'est une seule part."]],null,"le "+["","","","tiers","quart","cinquième"][n]+" du tout");}}],
};

const PP=[[4,25],[5,20],[10,10]],ART=[["un vélo",280,900],["un casque de ski",60,200],["une veste",60,240],["une console",200,480],["un sac à dos",40,160],["une trottinette",80,320]];
const tirP=(lo,hi,n,st)=>{for(;;){const u=st*I(1,Math.floor(hi/ n/ st)),T=u*n;if(T>=lo&&T<=hi&&u>1)return[u,T];}};
const PO={
1:[()=>{const C=pk(CT),[n,p]=pk(PP),k=I(2,n-1),[u,T]=tirP(C[6],C[7],n,C[7]>=300?10:1),v=k*u;
return Q("barres-pct-tout",1,"Le schéma représente "+C[0]+". "+C[2],T,C[5],u,X(nb(v)+" \\div "+k+" = "+nb(u))+" ("+p+" %)",C[2],k*p+" % ("+k+" parts de "+p+" %) valent "+u_(v,C[5])+" : une part vaut "+X(nb(v)+" \\div "+k+" = "+nb(u))+", et 100 % ("+n+" parts) "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" "+C[5]+".",
[[v*n,"Les "+u_(v,C[5])+" représentent "+k*p+" %, pas "+p+" %."],[u,"C'est une seule part ("+p+" %)."],[v+v*(100-k*p)/ 100,"Le pourcentage manquant se calcule sur le tout, pas sur "+u_(v,C[5])+"."]],GF.barres([{n,s:k}],[[0,0,n,"100 % : ?",1],[0,0,k,k*p+" % : "+u_(v,C[5]),-1]]));},
()=>{const C=pk(CT),[n,p]=pk(PP),k=I(2,n-1),[u,T]=tirP(C[6],C[7],n,C[7]>=300?10:1),v=k*u;
return Q("barres-pct-partie",1,"Le schéma représente "+C[0]+". "+C[3],v,C[5],u,X(nb(T)+" \\div "+n+" = "+nb(u))+" ("+p+" %)",C[3],"100 % ("+n+" parts) valent "+u_(T,C[5])+" : une part ("+p+" %) vaut "+X(nb(T)+" \\div "+n+" = "+nb(u))+", et "+k*p+" % ("+k+" parts) "+X(k+" \\cdot "+nb(u)+" = "+nb(v))+" "+C[5]+".",
[[u,"C'est une seule part : il y en a "+k+" en couleur."],[(n-k)*u,"Ce sont les parts sans couleur."],[k*p,"C'est le pourcentage ; on demande le nombre de "+C[5]+"."]],GF.barres([{n,s:k}],[[0,0,n,"100 % : "+u_(T,C[5]),1],[0,0,k,k*p+" % : ?",-1]]));},
()=>{const[o,lo,hi]=pk(ART),[n,p]=pk(PP.slice(0,2)),[u,T]=tirP(lo,hi,n,5),v=(n-1)*u;
return Q("barres-pct-baisse",1,"Le schéma montre la baisse du prix d'"+o+". Quel était le prix avant la baisse (en CHF) ?",T,"CHF",u,X(nb(v)+" \\div "+(n-1)+" = "+nb(u)),"Prix avant la baisse (en CHF) ?",
"Le prix soldé, ce sont "+(n-1)+" parts sur "+n+" : une part ("+p+" %) vaut "+X(nb(v)+" \\div "+(n-1)+" = "+nb(u))+", et le prix de départ "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" CHF.",
[[v+v*p/ 100,"Le pourcentage se calcule sur le prix de départ, pas sur le prix soldé."],[v+p,"On n'ajoute pas un pourcentage à un prix."],[u,"C'est une seule part ("+p+" %)."]],GF.barres([{n,s:n-1,c:1}],[[0,0,n,"prix de départ : ?",1],[0,0,n-1,"prix soldé : "+nb(v)+" CHF",-1]],null,[[0,n-1,"−"+p+" %"]]));}],
2:[()=>{const[o,lo,hi]=pk(ART),[n,p]=pk(PP),[u,T]=tirP(lo,hi,n,n===10?2:5),v=(n-1)*u;
return Q("barres-pct-baisse-depart",2,"Après une baisse de "+p+" %, "+o+" coûte "+nb(v)+" CHF. Quel était son prix avant la baisse (en CHF) ?",T,"CHF",u,X(nb(v)+" \\div "+(n-1)+" = "+nb(u))+" ("+p+" %)","Prix avant la baisse (en CHF) ?",
"Le nouveau prix, c'est "+(100-p)+" % = "+(n-1)+" parts de "+p+" % : une part vaut "+X(nb(v)+" \\div "+(n-1)+" = "+nb(u))+", et le prix de départ ("+n+" parts) "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" CHF.",
[[v+v*p/ 100,"La baisse de "+p+" % se calcule sur le prix de départ, pas sur le nouveau prix."],[u,"C'est une seule part ("+p+" %)."],[v+p,"On n'ajoute pas un pourcentage à un prix."]],GF.barres([{n,s:n-1,c:1}],[[0,0,n,"?",1],[0,0,n-1,"",-1]]));},
()=>{const it=pk([["un abonnement de bus",200,900],["le loyer d'un local de répétition",300,1200],["un billet de train",40,160],["un abonnement de fitness",300,900]]),[n,p]=pk(PP),[u,T]=tirP(it[1],it[2],n,n===10?2:5),v=(n+1)*u;
return Q("barres-pct-hausse-depart",2,"Après une hausse de "+p+" %, "+it[0]+" coûte "+nb(v)+" CHF. Combien coûtait-il avant la hausse (en CHF) ?",T,"CHF",u,X(nb(v)+" \\div "+(n+1)+" = "+nb(u))+" ("+p+" %)","Prix avant la hausse (en CHF) ?",
"Le nouveau prix, c'est "+(100+p)+" % = "+(n+1)+" parts de "+p+" % : une part vaut "+X(nb(v)+" \\div "+(n+1)+" = "+nb(u))+", et l'ancien prix ("+n+" parts) "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" CHF.",
[[v-v*p/ 100,"La hausse de "+p+" % se calcule sur l'ancien prix, pas sur le nouveau."],[v-p,"On ne retire pas un pourcentage d'un prix."],[u,"C'est une seule part ("+p+" %)."]],GF.barres([{n,x:1}],[[0,0,n,"?",1],[0,0,n+1,"",-1]]));},
()=>{const[o,lo,hi]=pk(ART),k=pk([2,3,4]),p=10*k,[u,T]=tirP(lo,hi,10,2),r=k*u,v=T-r;
return Q("barres-pct-reduc-final",2,"Pendant les soldes, la réduction de "+p+" % sur "+o+" vaut "+nb(r)+" CHF. Combien coûte l'article soldé (en CHF) ?",v,"CHF",u,X(nb(r)+" \\div "+k+" = "+nb(u))+" (10 %)","Prix soldé (en CHF) ?",
"La réduction, c'est "+p+" % = "+k+" parts de 10 % : une part vaut "+X(nb(r)+" \\div "+k+" = "+nb(u))+". Le prix soldé, c'est "+(10-k)+" parts : "+X((10-k)+" \\cdot "+nb(u)+" = "+nb(v))+" CHF.",
[[T,"C'est le prix avant les soldes ; on demande le prix soldé."],[r*(10-k),"Les "+nb(r)+" CHF valent "+k+" parts, pas une seule."],[u,"C'est une seule part (10 %)."]],GF.barres([{n:10,s:10-k,c:k}],[[0,10-k,10,"",1],[0,0,10-k,"?",-1]]));}],
3:[()=>{const A=pk(NG),B=pk(NF),c=pk([["Ce mois, # a gagné @ de plus que $ en gardant des enfants. À eux deux, ils ont gagné & CHF. Combien # a-t-il gagné (en CHF) ?","CHF",5,"gagné"],
["Pour une course caritative, # a récolté @ de plus que $. À eux deux, ils ont récolté & CHF. Combien # a-t-il récolté (en CHF) ?","CHF",5,"récolté"]]),[n,p]=pk(PP);
for(;;){const u=c[2]*I(2,40/(n===10?2:1)),w=(n+1)*u,T=(2*n+1)*u;if(T>1500)continue;
return Q("barres-pct-plus-ensemble",3,c[0].replace(/#/g,A).replace("$",B).replace("@",p+" %").replace("&",nb(T)),w,c[1],u,X(nb(T)+" \\div "+(2*n+1)+" = "+nb(u)),"Combien "+A+" a-t-il "+c[3]+" (en CHF) ?",
B+" : 100 % = "+n+" parts de "+p+" % ; "+A+" : "+(100+p)+" % = "+(n+1)+" parts. Ensemble "+(2*n+1)+" parts = "+nb(T)+" CHF : une part vaut "+X(nb(T)+" \\div "+(2*n+1)+" = "+nb(u))+", et "+A+" "+X((n+1)+" \\cdot "+nb(u)+" = "+nb(w))+" CHF.",
[[T/ 2,"Ils n'ont pas la même somme : "+A+" a "+p+" % de plus."],[n*u,"C'est la somme de "+B+"."],[Math.round(T/ 2*(1+p/ 100)),"Les "+p+" % se calculent sur la somme de "+B+", pas sur la moitié du total."]],null,p+" % de la somme de "+B);}},
()=>{const g=pk([["un camp de ski","participants"],["un club de natation","membres"],["une fanfare","musiciens"],["un tournoi de basket","joueurs"]]),[n,p,k]=pk([[4,25,3],[5,20,3],[5,20,4],[10,10,6],[10,10,7]]);
for(;;){const u=I(2,30),d=(2*k-n)*u,T=n*u;if(T>400||T<20||d===T)continue;
return Q("barres-pct-ecart",3,"Dans "+g[0]+", "+k*p+" % des "+g[1]+" sont des filles. Il y a "+d+" filles de plus que de garçons. Combien y a-t-il de "+g[1]+" ?",T,g[1],u,X(d+" \\div "+(2*k-n)+" = "+u)+" ("+p+" %)","Combien de "+g[1]+" ?",
"Filles : "+k*p+" %, garçons : "+(100-k*p)+" % ; l'écart, "+(2*k-n)*p+" % = "+(2*k-n)+" part"+(2*k-n>1?"s":"")+" de "+p+" %, vaut "+d+" : une part vaut "+X(d+" \\div "+(2*k-n)+" = "+u)+", et 100 % "+X(n+" \\cdot "+u+" = "+T)+" "+g[1]+".",
[[Math.round(d*100/(k*p)),"Les "+d+" sont l'écart entre filles et garçons, pas les filles."],[k*u,"C'est le nombre de filles."],[d*n,"L'écart vaut "+(2*k-n)*p+" %, pas "+p+" %."]],null,p+" % des "+g[1]);}},
()=>{const C=pk([["Sam","CHF","de son argent pour un jeu, puis","de ce qui lui reste pour un livre. Il lui reste","Combien avait-il au départ (en CHF) ?",40,400,1],
["Une boulangerie","pains","de ses pains le matin, puis","de ceux qui restent l'après-midi. Il lui reste","Combien de pains avait-elle au départ ?",40,400,1]]);
const[n,p,j,f]=pk([[4,25,1,"le tiers"],[4,25,2,"les deux tiers"],[5,20,1,"le quart"],[5,20,2,"la moitié"],[5,20,3,"les trois quarts"],[10,10,3,"le tiers"],[10,10,6,"les deux tiers"]]);
for(;;){const u=I(2,40),T=n*u,v=(n-1-j)*u;if(T<C[5]||T>C[6])continue;
return Q("barres-pct-reste-reste",3,C[0]+(C[1]==="CHF"?" dépense ":" vend ")+p+" % "+C[2]+" "+f+" "+C[3]+" "+nb(v)+" "+C[1]+". "+C[4],T,C[1],u,dv(v,n-1-j)+" ("+p+" %)",C[4],
"Barre de 100 % en "+n+" parts de "+p+" % : 1 part d'abord ; "+f+" des "+(n-1)+" parts qui restent, c'est "+j+" part"+(j>1?"s":"")+". Il reste "+(n-1-j)+" part"+(n-1-j>1?"s":"")+" = "+u_(v,C[1])+" : une part vaut "+dv(v,n-1-j)+", et le départ "+X(n+" \\cdot "+nb(u)+" = "+nb(T))+" "+C[1]+".",
[[Math.round(v*100/(100-p)),"N'oublie pas la 2e étape : "+f+" de ce qui reste."],[v*n/(n-1),"Après la 1re dépense, il reste "+(n-1)+" parts : "+f+" de ces parts part ensuite."],[u,"C'est une seule part ("+p+" %)."]],null,p+" % du départ");}}],
};

const OBJ=[["billes","Combien de billes a #"],["cartes","Combien de cartes a #"],["timbres","Combien de timbres a #"],["autocollants","Combien d'autocollants a #"],["coquillages","Combien de coquillages a #"]];
const tit=(o,N)=>o[1].replace("#",N)+" ?";
const MULT=["","","le double","le triple","le quadruple"];
const BO={
1:[()=>{const[A,B]=deux(),o=pk(OBJ);for(;;){const m=I(2,4),k=I(2,15),u=I(3,30),T=(m+1)*u+k,w=m*u+k;if(T>200||u===k)continue;
return Q("barres-plus-k",1,"Le schéma compare les "+o[0]+" de "+A+" et de "+B+". "+tit(o,B),w,o[0],u,X("("+T+" - "+k+") \\div "+(m+1)+" = "+u),tit(o,B),
"Sans les "+k+" en plus : "+(m+1)+" parts = "+X(T+" - "+k+" = "+(T-k))+" ; une part vaut "+X((T-k)+" \\div "+(m+1)+" = "+u)+", et "+B+" a "+X(m+" \\cdot "+u+" + "+k+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'a "+A+" (une part)."],[m*u,"N'oublie pas les "+k+" en plus."],[m*T/(m+1)+k,"Retire d'abord les "+k+" en plus avant de partager."]],GF.barres([{l:A,n:1},{l:B,n:m,x:0.7,xl:k}],[[1,0,m+0.7,"?",-1]],T));}},
()=>{const[A,B]=deux(),o=pk(OBJ);for(;;){const d=I(3,25),u=I(5,40),T=2*u+d,w=u+d;if(T>200||u===d)continue;
return Q("barres-ecart-total",1,"Le schéma compare les "+o[0]+" de "+A+" et de "+B+". "+tit(o,B),w,o[0],u,X("("+T+" - "+d+") \\div 2 = "+u),tit(o,B),
"Sans les "+d+" en plus : 2 parts = "+X(T+" - "+d+" = "+(T-d))+" ; une part vaut "+X((T-d)+" \\div 2 = "+u)+", et "+B+" a "+X(u+" + "+d+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'a "+A+"."],[T/ 2,"Ils n'ont pas autant : "+B+" a "+d+" de plus."],[T-d,"Ce sont les deux parts ensemble."]],GF.barres([{l:A,n:1},{l:B,n:1,x:0.6,xl:d}],[[1,0,1.6,"?",-1]],T));}},
()=>{const N=tri(),o=pk(OBJ);for(;;){const m=I(2,3),m3=m+I(1,2),u=I(3,20),T=(1+m+m3)*u,w=m3*u;if(T>240)continue;
return Q("barres-trois",1,"Le schéma compare les "+o[0]+" de "+N[0]+", de "+N[1]+" et de "+N[2]+". "+tit(o,N[2]),w,o[0],u,X(T+" \\div "+(1+m+m3)+" = "+u),tit(o,N[2]),
"En tout "+(1+m+m3)+" parts = "+T+" : une part vaut "+X(T+" \\div "+(1+m+m3)+" = "+u)+", et "+N[2]+" a "+X(m3+" \\cdot "+u+" = "+w)+" "+o[0]+".",
[[Math.round(T/ 3),"Ils n'ont pas autant : compte les parts de chacun."],[u,"C'est une seule part."],[T-u,"C'est ce qu'ont "+N[1]+" et "+N[2]+" ensemble."]],GF.barres([{l:N[0],n:1},{l:N[1],n:m},{l:N[2],n:m3}],[[2,0,m3,"?",-1]],T));}}],
2:[()=>{const[A,B]=deux(),o=pk(OBJ);for(;;){const m=I(2,4),k=I(2,15),u=I(3,30),T=(m+1)*u+k,w=m*u+k;if(T>200||[T,k,m].includes(w)||u===k)continue;
return Q("barres-plus-k",2,B+" a "+k+" "+o[0]+" de plus que "+MULT[m]+" de ce qu'a "+A+". À eux deux, ils en ont "+T+". "+tit(o,B),w,o[0],u,X("("+T+" - "+k+") \\div "+(m+1)+" = "+u),tit(o,B),
A+" : 1 part ; "+B+" : "+m+" parts + "+k+". Sans les "+k+" : "+(m+1)+" parts = "+(T-k)+" ; une part vaut "+X((T-k)+" \\div "+(m+1)+" = "+u)+", et "+B+" a "+X(m+" \\cdot "+u+" + "+k+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'a "+A+"."],[m*u,"N'oublie pas les "+k+" en plus."],[m*(T+k)/(m+1)===w?-1:m*(T+k)/(m+1),"Les "+k+" en plus se retirent du total, ils ne s'ajoutent pas."]],GF.barres([{l:A,n:1},{l:B,n:m,x:0.7}],[[1,0,m+0.7,"?",-1]],""));}},
()=>{const[A,B]=deux(),o=pk(OBJ);for(;;){const m=I(2,4),u=I(3,30),d=(m-1)*u,w=m*u;if(w>200||d===w)continue;
return Q("barres-fois-ecart",2,B+" a "+MULT[m]+" du nombre de "+o[0]+" de "+A+", soit "+d+" "+o[0]+" de plus que "+A+". "+tit(o,B),w,o[0],u,X(d+" \\div "+(m-1)+" = "+u),tit(o,B),
A+" : 1 part ; "+B+" : "+m+" parts. L'écart, "+(m-1)+" part"+(m>2?"s":"")+", vaut "+d+" : une part vaut "+X(d+" \\div "+(m-1)+" = "+u)+", et "+B+" a "+X(m+" \\cdot "+u+" = "+w)+" "+o[0]+".",
[[d*m,"L'écart n'est pas une part : compte les parts de différence."],[u,"C'est ce qu'a "+A+"."],[d,"C'est l'écart entre "+B+" et "+A+", pas ce qu'a "+B+"."]],GF.barres([{l:A,n:1},{l:B,n:m}],[[1,1,m,"",-1],[1,0,m,"?",1]]));}},
()=>{const N=tri(),o=pk(OBJ);for(;;){const d1=I(2,12),d2=d1+I(2,12),u=I(5,30),T=3*u+d1+d2,w=u+d2;if(T>240||[d1,d2,T].includes(w)||u===d1||u===d2)continue;
return Q("barres-trois-ecarts",2,N[1]+" a "+d1+" "+o[0]+" de plus que "+N[0]+", et "+N[2]+" en a "+d2+" de plus que "+N[0]+". À eux trois, ils en ont "+T+". "+tit(o,N[2]),w,o[0],u,X("("+T+" - "+d1+" - "+d2+") \\div 3 = "+u),tit(o,N[2]),
"Une part = ce qu'a "+N[0]+". Sans les "+d1+" et les "+d2+" en plus : 3 parts = "+X(T+" - "+d1+" - "+d2+" = "+(3*u))+" ; une part vaut "+X(3*u+" \\div 3 = "+u)+", et "+N[2]+" a "+X(u+" + "+d2+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'a "+N[0]+"."],[u+d1,"C'est ce qu'a "+N[1]+"."],[T/ 3===Math.round(T/ 3)?T/ 3:-1,"Ils n'ont pas autant : retire d'abord ce qu'ils ont en plus."]],GF.barres([{l:N[0],n:1},{l:N[1],n:1,x:0.5},{l:N[2],n:1,x:1}],[[2,0,2,"?",-1]],""));}}],
3:[()=>{const[A,B]=deux(),o=pk(OBJ.slice(0,3));for(;;){const[m,n]=pk([[4,2],[3,2],[5,2],[5,3],[6,3],[7,3]]),k0=I(2,12),u=k0*(n+1)/(m-n),k=k0;if(!Number.isInteger(u)||u<4||m*u<20||m*u>200||k>=m*u)continue;
const w=m*u;return Q("barres-transfert",3,A+" a "+["","","deux","trois","quatre","cinq","six","sept"][m]+" fois plus de "+o[0]+" que "+B+". "+A+" en donne "+k+" à "+B+" : "+A+" en a alors "+["","","deux","trois","quatre"][n]+" fois plus que "+B+". Combien de "+o[0]+" avait "+A+" au départ ?",w,o[0],u,X(u),"Combien de "+o[0]+" avait "+A+" au départ ?",
"Au départ : "+B+" 1 part, "+A+" "+m+" parts. Après le don : "+A+" a "+m+" parts − "+k+", "+B+" 1 part + "+k+", et "+X(m+"u - "+k+" = "+n+"(u + "+k+")")+" : "+(m-n)+" part"+(m-n>1?"s":"")+" = "+(n+1)*k+", une part vaut "+X(u)+". "+A+" avait "+X(m+" \\cdot "+u+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'avait "+B+"."],[w-k,"C'est ce qu'il reste à "+A+" après le don."],[m*k,"Écris la situation après le don avec des parts."]],null,"ce que "+B+" avait au départ");}},
()=>{const N=tri(),c=pk([["Trois amis se partagent & CHF gagnés à un vide-grenier. # reçoit le double de ce que reçoit @, et % reçoit ! CHF de plus que @. Combien reçoit la personne qui reçoit le plus (en CHF) ?","CHF","Le plus grand montant (en CHF) ?"],
["Trois classes récoltent & kg de déchets lors d'un nettoyage. La classe de # en récolte le double de celle de @, et celle de % ! kg de plus que celle de @. Quelle masse récolte la classe qui en récolte le plus (en kg) ?","kg","La plus grande masse (en kg) ?"]]);
for(;;){const u=I(6,40),d=I(2,u-2),T=4*u+d,w=2*u;if(T>300||d===u)continue;
return Q("barres-trois-relations",3,c[0].replace("&",T).replace("#",N[1]).replace(/@/g,N[0]).replace("%",N[2]).replace("!",d),w,c[1],u,X("("+T+" - "+d+") \\div 4 = "+u),c[2],
N[0]+" : 1 part ; "+N[1]+" : 2 parts ; "+N[2]+" : 1 part + "+d+". Sans les "+d+" : 4 parts = "+(T-d)+" ; une part vaut "+X((T-d)+" \\div 4 = "+u)+". "+N[1]+" a le plus : "+X("2 \\cdot "+u+" = "+w)+" "+c[1]+" ("+N[2]+" : "+(u+d)+").",
[[u+d,"C'est la part de "+N[2]+" : compare les trois."],[u,"C'est la part de "+N[0]+"."],[Math.round(T/ 2),"Compte les parts : il y en a 4, plus les "+d+"."]],null,"la part de "+N[0]);}},
()=>{const[A,B]=deux(),o=pk(OBJ);for(;;){const m=I(3,4),k=I(2,12),u=I(k+1,30),T=(m+1)*u-k,w=m*u-k;if(T>200||w===u||[T,k].includes(w))continue;
return Q("barres-moins-k",3,B+" a "+k+" "+o[0]+" de moins que "+MULT[m]+" de ce qu'a "+A+". À eux deux, ils en ont "+T+". "+tit(o,B),w,o[0],u,X("("+T+" + "+k+") \\div "+(m+1)+" = "+u),tit(o,B),
A+" : 1 part ; "+B+" : "+m+" parts − "+k+". Avec les "+k+" qui manquent : "+(m+1)+" parts = "+X(T+" + "+k+" = "+(T+k))+" ; une part vaut "+X((T+k)+" \\div "+(m+1)+" = "+u)+", et "+B+" a "+X(m+" \\cdot "+u+" - "+k+" = "+w)+" "+o[0]+".",
[[u,"C'est ce qu'a "+A+"."],[Number.isInteger((T-k)/(m+1))?m*(T-k)/(m+1)-k:-1,"Il manque "+k+" : on les ajoute au total, on ne les retire pas."],[m*u,"N'oublie pas les "+k+" en moins."]],null,"ce qu'a "+A);}}],
};



const fnum=(q)=>((q.fig||"").replace(/<[^>]+>/g," ").replace(/'/g,"").match(/\d+(?:,\d+)?/g)||[]).map((t)=>+t.replace(",","."));
const OK=(f)=>()=>{let q;for(let i=0;i<40;i++){q=f();const fn=fnum(q);if(!fn.includes(q.spec.value)&&!fn.includes(q.guide[0].spec.value)&&!answerShown(q)&&!trivialQ(q,0)&&!(q.traps||[]).some((z)=>new RegExp("(^|[^\\d,'])"+q.spec.value+"([^\\d,']|$)").test(z.m)))break;}return q;};
for(const T of[FO,PO,BO])for(const lv in T)T[lv]=T[lv].map(OK);
const PB=(globalThis.PILOTE2={fractout:FO,pct:PO,probeq:BO}),G={fractout:[9,10],pct:[10],probeq:[10]};
for(const id in G)for(const lv of[1,2,3]){const L=VARX[id]&&VARX[id][lv];if(!L)continue;
L.forEach((g,i)=>{if(!g.only||!g.co||!g.co.some((c)=>G[id].includes(c)))return;
const w=()=>{const p=typeof Engine!=="undefined"&&Engine.curProf;if(p&&p.system==="CH"&&p.track!=="mp"&&G[id].includes(p.grade)&&g.co.includes(p.grade)&&R.rand()<P){const q=pk(PB[id][lv])();q.co=[p.grade];return q;}return g();};
L[i]=Object.assign(w,g);});}

const TB=(gs,id,M2)=>{if(typeof TECH==="undefined")return;const d0=Object.getOwnPropertyDescriptor(TECH,id),prev=()=>(d0?(d0.get?d0.get.call(TECH):d0.value):undefined);
Object.defineProperty(TECH,id,{configurable:true,enumerable:true,get:()=>{const T=prev(),p=typeof state!=="undefined"&&state&&state.profile;if(!Array.isArray(T)||!p||p.system!=="CH"||p.track==="mp"||!gs.includes(p.grade))return T;
return T.map((t)=>{const add=M2.filter(([re,cx])=>re.test(t[0])&&!t[1].includes(cx)).map((z)=>z[1]);return add.length?[t[0],t[1].concat(add)]:t;});},
set:(v)=>Object.defineProperty(TECH,id,{value:v,writable:true,configurable:true,enumerable:true})});};
const tout=/Retrouver le tout/,qte=/Fraction d'une quantité/,reste=/Ce qui reste/;
TB([9,10],"fractout",[[tout,"barres-tout"],[tout,"barres-reste-tout"],[tout,"barres-ecart"],[tout,"barres-compare"],[tout,"barres-equilibre"],[qte,"barres-partie"],[qte,"barres-reste-partie"],[reste,"barres-reste"],[tout,"barres-reste-reste"]]);
const dep=/Retrouver la valeur/,pq=/Pourcentage d'une quantité/,var_=/Augmentation, diminution/;
TB([10],"pct",[[dep,"barres-pct-tout"],[pq,"barres-pct-partie"],[dep,"barres-pct-baisse"],[dep,"barres-pct-baisse-depart"],[dep,"barres-pct-hausse-depart"],[var_,"barres-pct-reduc-final"],[var_,"barres-pct-plus-ensemble"],[dep,"barres-pct-ecart"],[dep,"barres-pct-reste-reste"]]);
TB([10],"probeq",["barres-plus-k","barres-ecart-total","barres-trois","barres-fois-ecart","barres-trois-ecarts","barres-transfert","barres-trois-relations","barres-moins-k"].map((cx)=>[/Nombres et âges/,cx]));
})();

