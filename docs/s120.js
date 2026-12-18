










(function(){
if(typeof VARX==="undefined"||typeof FIG==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const rT=(v)=>ratT(v);
const DG=Math.PI/ 180,sin=(a)=>Math.sin(a*DG),cos=(a)=>Math.cos(a*DG),tan=(a)=>Math.tan(a*DG),deg=(x)=>x/ DG;
const N=(v,k)=>String(+(+v).toFixed(k)).replace(".","{,}");
const D=(v)=>nb(Math.round(v*1e6)/ 1e6);
const TR=(v,m)=>({v,m});
const keep=(value,traps,tol)=>(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>(tol||1e-6));
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{},o.radical?{radical:true}:{}),sol,guide:o.guide,traps:keep(value,o.traps,o.round?2*o.round:0),ctx:o.ctx,co:[12]};if(o.fig)x.fig=o.fig;if(o.canon)x.canon=o.canon;return x;};
const GSr=(ask,value,sol,round)=>({ask,spec:Object.assign({kind:"value",value},round?{round}:{}),sol});
const F=(lab,ang)=>FIG.trigTriangle(lab,ang);
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};
const O=(id,lv,...ctxs)=>ctxs.map((c)=>old(id,lv,[c]));
const L12={},T12={},C12L={};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q){q.co=[12];return q;}}return GEN[id](lv);};};

const N3S=(fns)=>fns.map((g)=>()=>{const q=g();if(q)delete q.fig;return q;});


const polySomme=()=>{const n=ri(5,14),S=(n-2)*180;
return Qv("La somme des angles intérieurs d'un polygone (convexe) vaut "+M(D(S)+"°")+". Combien a-t-il de côtés ?",n,M("(n - 2) \\cdot 180° = "+D(S)+"°")+", donc "+M("n - 2 = "+(n-2))+" et "+M("n = "+n)+".",
{ctx:"polygone-somme",guide:[GS(M("n - 2")+" = ?",n-2,M(D(S)+" : 180 = "+(n-2))+"."),GS(M("n")+" = ?",n,M(n)+".")],traps:[TR(n-2,"C'est \\(n - 2\\) : ajoute 2."),TR(S/ 180,"La somme vaut \\((n - 2) \\cdot 180°\\), pas \\(n \\cdot 180°\\).")]});};
const polyRapport=()=>{const k=pk([2,3,4,5,8]),ext=180/(k+1),n=360/ ext;if(!Number.isInteger(n))return null;
return Qv("Dans un polygone régulier, chaque angle intérieur vaut "+M(k)+" fois l'angle extérieur. Combien le polygone a-t-il de côtés ?",n,
"Intérieur + extérieur "+M("= 180°")+" : "+M((k+1)+" \\cdot e = 180°")+", "+M("e = "+D(ext)+"°")+" ; la somme des angles extérieurs vaut "+M("360°")+" : "+M("n = 360 : "+D(ext)+" = "+n)+".",
{ctx:"polygone-rapport",guide:[GS("Angle extérieur (en degrés) ?",ext,M(D(ext)+"°")+"."),GS("Nombre de côtés ?",n,M(n)+".")],traps:[TR(k*ext,"C'est l'angle intérieur ; on demande le nombre de côtés.")]});};
const isoExt=()=>{const b=ri(20,80),e=180-b;
return Qv("Dans un triangle isocèle "+M("ABC")+" de sommet principal "+M("A")+", l'angle extérieur en "+M("B")+" (on prolonge "+M("[CB]")+" au-delà de "+M("B")+") mesure "+M(e+"°")+". Que mesure "+M("\\widehat{BAC}")+" (en degrés) ?",180-2*b,
M("\\widehat{ABC} = 180° - "+e+"° = "+b+"°")+" ; isocèle : "+M("\\widehat{ACB} = "+b+"°")+" ; "+M("\\widehat{BAC} = 180° - 2 \\cdot "+b+"° = "+(180-2*b)+"°")+".",
{ctx:"isocele-exterieur",guide:[GS(M("\\widehat{ABC}")+" ?",b,M(b+"°")+"."),GS(M("\\widehat{BAC}")+" ?",180-2*b,M((180-2*b)+"°")+".")],traps:[TR(180-2*e,"L'angle extérieur n'est pas un angle du triangle : son supplémentaire l'est."),TR(e-b,"Angle extérieur = somme des deux angles NON adjacents : "+e+" = Â + Ĉ.")].filter((t)=>t.v>0)});};
const quadriEq=()=>{for(let t=0;t<30;t++){const a=ri(2,3),b=ri(1,3),c=ri(-30,40),d=ri(-20,30),co=1+a+b+1,cst=c+d,x=(360-cst)/ co;if(!Number.isInteger(x)||!cst)continue;const ang=[x,a*x,b*x+c,x+d];if(ang.some((v)=>v<=10||v>=180))continue;const mx=Math.max(...ang);
const tx=["x",(a===1?"":a)+"x",(b===1?"":b)+"x"+(c<0?" - "+-c:" + "+c),"x"+(d<0?" - "+-d:" + "+d)];
return Qv("Les angles d'un quadrilatère mesurent "+tx.map((s)=>M("("+s+")°")).join(", ")+". Que mesure le plus grand (en degrés) ?",mx,
"Somme "+M("360°")+" : "+M(co+"x "+(cst<0?"- "+-cst:"+ "+cst)+" = 360")+", "+M("x = "+x)+" ; angles "+M(ang.join("°, ")+"°")+" : le plus grand mesure "+M(mx+"°")+".",
{ctx:"quadri-equation",guide:[GS(M("x")+" = ?",x,M(x)+"."),GS("Plus grand angle ?",mx,M(mx+"°")+".")],traps:[TR(x,"C'est x ; calcule chaque angle."),TR((180-cst)/ co,"La somme des angles d'un quadrilatère vaut 360°, pas 180°.")]});}return null;};
add("angtri",1,O("angtri",2,"sommet","exterieur","parallelogramme").concat(O("angtri",3,"polygone")));
add("angtri",2,O("angtri",3,"proportion","ecarts","trois-egaux","trapeze","nb-cotes"));
add("angtri",3,[polySomme,polyRapport,isoExt,quadriEq]);
T12.angtri=[["Somme des angles d'un triangle (isocèle, angle extérieur, équation)",["sommet","exterieur","proportion","ecarts","isocele-exterieur"]],["Quadrilatères (360°, parallélogramme, trapèze)",["parallelogramme","trois-egaux","trapeze","quadri-equation"]],["Polygones : somme (n − 2) · 180°, polygones réguliers",["polygone","nb-cotes","polygone-somme","polygone-rapport"]]];
C12L.angtri=["Isocèle, angle extérieur, parallélogramme, polygone régulier","Angles proportionnels, écarts, quadrilatères, nombre de côtés","Somme des angles d'un polygone, intérieur et extérieur, isocèle, quadrilatère en x"];


const e91=()=>{const c=ri(20,70);
return Qv("Les points "+M("A")+", "+M("B")+", "+M("C")+", "+M("D")+" sont sur un cercle de centre "+M("O")+" ; "+M("C")+" et "+M("D")+" sont de part et d'autre de la corde "+M("[AB]")+" ("+M("O")+" du même côté que "+M("C")+"). "+M("\\widehat{ACB} = "+c+"°")+". Que mesure "+M("\\widehat{ADB}")+" (en degrés) ?",180-c,
"Angle au centre "+M("\\widehat{AOB} = 2 \\cdot "+c+"° = "+2*c+"°")+" (angle inscrit). "+M("ACBD")+" est inscrit dans le cercle : ses angles opposés sont supplémentaires, "+M("\\widehat{ADB} = 180° - "+c+"° = "+(180-c)+"°")+" (il intercepte l'autre arc, de "+M((360-2*c)+"°")+").",
{ctx:"e91",guide:[GS(M("\\widehat{AOB}")+" ?",2*c,M(2*c+"°")+"."),GS("Arc intercepté par "+M("\\widehat{ADB}")+" (en degrés) ?",360-2*c,M((360-2*c)+"°")+"."),GS(M("\\widehat{ADB}")+" ?",180-c,M((180-c)+"°")+".")],traps:[TR(c,"D est de l'autre côté de [AB] : il n'intercepte pas le même arc que C."),TR(2*c,"C'est l'angle au centre.")]});};
const isoBiss=()=>{for(let t=0;t<30;t++){const A=2*ri(10,40),B=(180-A)/ 2;if(!Number.isInteger(B/ 2))continue;const v=180-B/ 2-B;
return Qv("Le triangle "+M("ABC")+" est isocèle en "+M("A")+", avec "+M("\\widehat{BAC} = "+A+"°")+". La bissectrice de l'angle "+M("\\widehat{ABC}")+" coupe "+M("[AC]")+" en "+M("D")+". Que mesure "+M("\\widehat{BDC}")+" (en degrés) ?",v,
M("\\widehat{ABC} = \\widehat{ACB} = \\frac{180° - "+A+"°}{2} = "+B+"°")+" ; "+M("\\widehat{DBC} = "+B/ 2+"°")+" ; dans "+M("BDC")+" : "+M("\\widehat{BDC} = 180° - "+B/ 2+"° - "+B+"° = "+v+"°")+".",
{ctx:"iso-bissectrice",guide:[GS(M("\\widehat{ABC}")+" ?",B,M(B+"°")+"."),GS(M("\\widehat{DBC}")+" ?",B/ 2,M(B/ 2+"°")+"."),GS(M("\\widehat{BDC}")+" ?",v,M(v+"°")+".")],traps:[TR(180-v,"C'est l'angle ADB (supplémentaire)."),TR(180-B-B,"La bissectrice ne prend que la moitié de l'angle B.")]});}return null;};





const mixJ=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const chJ=(q,opts,sol,ctx,guide)=>{const o=mixJ(opts),k=o.findIndex((x)=>x[1])+1;
const x=Qv(q+o.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",
{ctx,guide:(guide||[]).concat([GS("Numéro de la bonne proposition ?",k,k+") "+o[k-1][0].replace(/\.$/,"")+".")]),traps:o.map((x,i)=>(x[1]?null:TR(i+1,x[2]))).filter(Boolean)});
return Object.assign(x,{choix:o.length,shownOk:true});};
const W=(s)=>M("\\widehat{"+s+"}");
const PJ={AI:"les angles alternes-internes formés par deux parallèles et une sécante sont égaux",
CO:"les angles correspondants formés par deux parallèles et une sécante sont égaux",
OS:"deux angles opposés par le sommet sont égaux",
SUP:"deux angles adjacents qui forment un angle plat sont supplémentaires (leur somme vaut 180°)",
TRI:"la somme des angles d'un triangle vaut 180°",
ISO:"les angles à la base d'un triangle isocèle sont égaux",
CEN:"l'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc",
ARC:"deux angles inscrits qui interceptent le même arc sont égaux",
THA:"un angle inscrit dans un demi-cercle est droit (cercle de Thalès)",
TAN:"la tangente à un cercle est perpendiculaire au rayon au point de contact",
QIN:"les angles opposés d'un quadrilatère inscrit dans un cercle sont supplémentaires",
RAY:"deux rayons d'un cercle ont la même longueur : le triangle est isocèle, ses angles à la base sont égaux"};

const NON={AI:"Ce ne sont pas deux angles formés par deux parallèles et une sécante.",CO:"Les angles correspondants sont du même côté de la sécante, l'un « en haut », l'autre « en bas » de chaque droite : ce n'est pas la situation décrite.",
OS:"Des angles opposés par le sommet ont le même sommet : ce n'est pas le cas ici.",SUP:"Il n'y a pas d'angle plat (trois points alignés) dans cette étape.",
TRI:"On n'additionne pas les trois angles d'un triangle dans cette étape.",ISO:"Aucun triangle isocèle n'intervient dans cette étape.",
CEN:"Il n'y a pas d'angle au centre (de sommet le centre du cercle) dans cette étape.",ARC:"Il n'y a pas deux angles inscrits qui interceptent le même arc dans cette étape.",
THA:"Aucun diamètre n'intervient dans cette étape.",TAN:"Aucune tangente n'intervient dans cette étape.",
QIN:"Il n'y a pas de quadrilatère inscrit dans cette étape.",RAY:"Les côtés égaux ne sont pas ici des rayons d'un cercle."};
const justifProp=()=>{const a=ri(25,75),b=ri(30,70),c=180-a-b;
const S=pk([
["Les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles. Une sécante les coupe en "+M("A")+" (sur "+M("d_1")+") et en "+M("B")+" (sur "+M("d_2")+"). "+M("C")+" est sur "+M("d_1")+", "+M("D")+" sur "+M("d_2")+", de part et d'autre de la sécante. "+W("CAB")+" "+M("= "+a+"°")+". On écrit : "+W("ABD")+" "+M("= "+a+"°")+".","AI",["CO","OS","SUP"],{CO:"Les angles correspondants sont du même côté de la sécante ; ici "+M("C")+" et "+M("D")+" sont de part et d'autre, entre les deux droites : alternes-internes."}],
["Les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles. Une sécante les coupe en "+M("A")+" (sur "+M("d_1")+") et en "+M("B")+" (sur "+M("d_2")+") ; "+M("E")+" est sur la sécante, au-delà de "+M("A")+". "+M("C")+" (sur "+M("d_1")+") et "+M("D")+" (sur "+M("d_2")+") sont du même côté de la sécante. "+W("EAC")+" "+M("= "+a+"°")+". On écrit : "+W("ABD")+" "+M("= "+a+"°")+".","CO",["AI","OS","SUP"],{AI:"Les deux angles sont du même côté de la sécante, à la même place sur chaque droite : ils sont correspondants."}],
["Le triangle "+M("ABC")+" est isocèle en "+M("A")+" et "+W("ABC")+" "+M("= "+b+"°")+". On écrit : "+W("ACB")+" "+M("= "+b+"°")+".","ISO",["TRI","OS","ARC"],{}],
["Dans le triangle "+M("ABC")+", "+W("BAC")+" "+M("= "+a+"°")+" et "+W("ABC")+" "+M("= "+b+"°")+". On écrit : "+W("ACB")+" "+M("= 180° - "+a+"° - "+b+"° = "+c+"°")+".","TRI",["SUP","ISO","QIN"],{SUP:"Les trois angles sont ceux d'un triangle, pas deux angles qui forment un angle plat."}],
["Les points "+M("A")+", "+M("B")+", "+M("C")+" sont sur un cercle de centre "+M("O")+" ; "+M("O")+" et "+M("C")+" sont du même côté de "+M("(AB)")+". "+W("ACB")+" "+M("= "+b+"°")+". On écrit : "+W("AOB")+" "+M("= "+2*b+"°")+".","CEN",["ARC","RAY","THA"],{ARC:W("AOB")+" a son sommet au centre : ce n'est pas un angle inscrit, il vaut le double."}],
["Les points "+M("A")+", "+M("B")+", "+M("C")+", "+M("D")+" sont sur un cercle ; "+M("C")+" et "+M("D")+" sont du même côté de "+M("(AB)")+". "+W("ACB")+" "+M("= "+b+"°")+". On écrit : "+W("ADB")+" "+M("= "+b+"°")+".","ARC",["CEN","QIN","AI"],{QIN:M("C")+" et "+M("D")+" sont du même côté de "+M("(AB)")+" : les angles sont égaux, pas supplémentaires."}],
[M("[AB]")+" est un diamètre d'un cercle et "+M("C")+" un point de ce cercle. On écrit : "+W("ACB")+" "+M("= 90°")+".","THA",["TAN","CEN","TRI"],{}],
["La droite "+M("t")+" touche le cercle de centre "+M("O")+" en "+M("T")+" ; "+M("P")+" est un autre point de "+M("t")+". On écrit : "+W("OTP")+" "+M("= 90°")+".","TAN",["THA","CEN","SUP"],{THA:"Il n'y a pas de diamètre ni de point sur le cercle formant un angle inscrit : c'est la tangente qui est perpendiculaire au rayon."}],
["Le quadrilatère "+M("ABCD")+" est inscrit dans un cercle et "+W("ABC")+" "+M("= "+(a+40)+"°")+". On écrit : "+W("ADC")+" "+M("= "+(140-a)+"°")+".","QIN",["SUP","ARC","TRI"],{SUP:W("ABC")+" et "+W("ADC")+" ne sont pas adjacents : ce sont deux angles opposés du quadrilatère inscrit."}],
["Les points "+M("A")+" et "+M("B")+" sont sur un cercle de centre "+M("O")+" et "+W("OAB")+" "+M("= "+a+"°")+". On écrit : "+W("OBA")+" "+M("= "+a+"°")+".","RAY",["ARC","CEN","AI"],{}],
[M("A")+", "+M("B")+", "+M("C")+" sont alignés dans cet ordre et "+M("D")+" n'est pas sur cette droite. "+W("ABD")+" "+M("= "+(a+40)+"°")+". On écrit : "+W("DBC")+" "+M("= "+(140-a)+"°")+".","SUP",["OS","TRI","QIN"],{OS:"Les deux angles ont le même sommet "+M("B")+", mais ils sont adjacents et forment l'angle plat "+W("ABC")+"."}],
]);
const[txt,good,bad,why]=S,opts=[[PJ[good][0].toUpperCase()+PJ[good].slice(1),true]].concat(bad.map((k)=>[PJ[k][0].toUpperCase()+PJ[k].slice(1),false,why[k]||NON[k]]));
return chJ(txt+" Quelle propriété justifie cette étape ?",opts,"Cette étape s'appuie sur la propriété : "+PJ[good]+".","justif-propriete");};

const justifHyp=()=>{const a=ri(28,72),give=R.rand()<0.5;
const S=pk([
{h:"Les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles. ",n:"Sur la figure, les droites "+M("d_1")+" et "+M("d_2")+" semblent parallèles. ",t:"Une sécante coupe "+M("d_1")+" et "+M("d_2")+" ; deux angles alternes-internes sont marqués, l'un mesure "+M(a+"°")+". Peut-on affirmer que l'autre mesure aussi "+M(a+"°")+" ?",p:PJ.AI,m:"rien ne dit que "+M("d_1")+" et "+M("d_2")+" sont parallèles"},
{h:"Le triangle "+M("ABC")+" est isocèle en "+M("A")+". ",n:"Sur la figure, le triangle "+M("ABC")+" a l'air isocèle en "+M("A")+". ",t:W("ABC")+" "+M("= "+a+"°")+". Peut-on affirmer que "+W("ACB")+" "+M("= "+a+"°")+" ?",p:PJ.ISO,m:"rien ne dit que "+M("AB = AC")},
{h:M("[AB]")+" est un diamètre du cercle et "+M("C")+" est sur le cercle. ",n:M("[AB]")+" est une corde du cercle (elle a l'air de passer par le centre) et "+M("C")+" est sur le cercle. ",t:"Peut-on affirmer que "+W("ACB")+" "+M("= 90°")+" ?",p:PJ.THA,m:"rien ne dit que "+M("[AB]")+" est un diamètre"},
{h:"La droite "+M("t")+" est tangente en "+M("T")+" au cercle de centre "+M("O")+". ",n:"La droite "+M("t")+" passe par le point "+M("T")+" du cercle de centre "+M("O")+" (elle a l'air de le toucher seulement en "+M("T")+"). ",t:M("P")+" est un autre point de "+M("t")+". Peut-on affirmer que "+W("OTP")+" "+M("= 90°")+" ?",p:PJ.TAN,m:"rien ne dit que "+M("t")+" est tangente au cercle"},
{h:"Les points "+M("A")+", "+M("B")+", "+M("C")+", "+M("D")+" sont sur un cercle, "+M("C")+" et "+M("D")+" du même côté de "+M("(AB)")+". ",n:"Les points "+M("A")+", "+M("B")+", "+M("C")+" sont sur un cercle ; le point "+M("D")+" semble aussi être sur ce cercle, du même côté de "+M("(AB)")+" que "+M("C")+". ",t:W("ACB")+" "+M("= "+a+"°")+". Peut-on affirmer que "+W("ADB")+" "+M("= "+a+"°")+" ?",p:PJ.ARC,m:"rien ne dit que "+M("D")+" est sur le cercle"},
]);
const cap=(s)=>s[0].toUpperCase()+s.slice(1);
const opts=[["Oui, car "+S.p+".",give,give?"":"Il faudrait le savoir : "+S.m+". Une impression sur la figure ne suffit pas."],
["Non : "+S.m+".",!give,"C'est écrit dans l'énoncé : l'hypothèse est donnée, la propriété s'applique."],
["Oui, car cela se voit (ou se mesure) sur la figure.",false,"Une figure peut tromper : une justification s'appuie sur une hypothèse de l'énoncé et une propriété, jamais sur le dessin."]];
return chJ((give?S.h:S.n)+S.t,opts,give?"L'hypothèse est donnée, donc oui : "+S.p+".":cap(S.m)+" : on ne peut rien affirmer. Une figure n'est pas une preuve.","justif-hypothese");};

const justifErr=()=>{const e=ri(1,3),K=pk(["centre","paralleles","thales"]);
let st;
if(K==="centre"){const a=ri(22,38),v1=e===1?90-a:a,v2=e===2?180-v1:180-a-v1,v3=e===3?v2:v2/ 2;
if(!Number.isInteger(v3))return null;
st=["Les points "+M("A")+", "+M("B")+", "+M("C")+" sont sur un cercle de centre "+M("O")+" ; "+M("O")+" et "+M("C")+" sont du même côté de "+M("(AB)")+". "+W("OAB")+" "+M("= "+a+"°")+". On cherche "+W("ACB")+".",
[W("OBA")+" "+M("= "+v1+"°")+(e===1?" (la tangente est perpendiculaire au rayon)":" (triangle isocèle, car "+M("OA = OB")+")"),
W("AOB")+" "+M("= "+v2+"°")+(e===2?" (angle plat)":" (somme des angles du triangle "+M("OAB")+")"),
W("ACB")+" "+M("= "+v3+"°")+(e===3?" (l'angle inscrit est égal à l'angle au centre)":" (l'angle inscrit vaut la moitié de l'angle au centre)")],
["Aucune tangente ici : "+M("OA = OB")+" (rayons), donc "+W("OBA")+" "+M("= "+a+"°")+".","Ce n'est pas un angle plat : dans le triangle "+M("OAB")+", "+W("AOB")+" "+M("= 180° - 2 \\cdot "+a+"° = "+(180-2*a)+"°")+".","L'angle inscrit vaut la MOITIÉ de l'angle au centre : "+W("ACB")+" "+M("= "+(90-a)+"°")+"."],90-a,a];}
else if(K==="paralleles"){const x=ri(40,75),y=ri(35,70),v1=e===1?180-x:x,v2=e===2?180-y:y,v3=e===3?180-v1+v2:180-v1-v2;
if(v3<=0||v3>=180)return null;
st=["Le triangle "+M("ABC")+" est donné ; la droite "+M("(DE)")+" passe par "+M("A")+" et est parallèle à "+M("(BC)")+" ("+M("D")+" du côté de "+M("B")+", "+M("E")+" du côté de "+M("C")+"). "+W("DAB")+" "+M("= "+x+"°")+" et "+W("EAC")+" "+M("= "+y+"°")+". On cherche "+W("BAC")+".",
[W("ABC")+" "+M("= "+v1+"°")+(e===1?" (angles supplémentaires)":" (alternes-internes, "+M("(DE) \\parallel (BC)")+")"),
W("ACB")+" "+M("= "+v2+"°")+(e===2?" (angles supplémentaires)":" (alternes-internes, "+M("(DE) \\parallel (BC)")+")"),
W("BAC")+" "+M("= "+v3+"°")+(e===3?" (angle plat en "+M("A")+")":" (somme des angles du triangle)")],
[W("DAB")+" et "+W("ABC")+" sont alternes-internes : ils sont égaux, "+M(x+"°")+".",W("EAC")+" et "+W("ACB")+" sont alternes-internes : "+M(y+"°")+".","Somme des angles : "+W("BAC")+" "+M("= 180° - "+x+"° - "+y+"° = "+(180-x-y)+"°")+" (ou angle plat "+W("DAE")+")."],180-x-y,x,y];}
else{const a=ri(25,65),v1=e===1?2*a:90,v2=e===2?180-a:180-a-v1,v3=e===3?180-2*v2:v2;
if(v2<=0||v3<=0||v3>=180)return null;
st=[M("[AB]")+" est un diamètre d'un cercle de centre "+M("O")+" et "+M("C")+" est un point du cercle. "+W("CAB")+" "+M("= "+a+"°")+". On cherche "+W("OCB")+".",
[W("ACB")+" "+M("= "+v1+"°")+(e===1?" (angle au centre double)":" (cercle de Thalès)"),
W("ABC")+" "+M("= "+v2+"°")+(e===2?" (angles supplémentaires)":" (somme des angles du triangle "+M("ABC")+")"),
W("OCB")+" "+M("= "+v3+"°")+(e===3?" (somme des angles du triangle "+M("OBC")+")":" (triangle isocèle, car "+M("OB = OC")+")")],
[M("[AB]")+" est un diamètre : "+W("ACB")+" "+M("= 90°")+" (Thalès), pas "+M(2*a+"°")+".","Dans le triangle "+M("ABC")+" : "+W("ABC")+" "+M("= 180° - 90° - "+a+"° = "+(90-a)+"°")+".",M("OB = OC")+" : "+W("OCB")+" "+M("= ")+W("OBC")+" "+M("= "+(90-a)+"°")+"."],90-a];}
const[intro,steps,fix,juste]=st,ok=K==="centre"?[st[4],180-2*st[4],juste]:K==="paralleles"?[st[4],st[5],juste]:[90,juste,juste];
return Object.assign(Qv(intro+" Voici le raisonnement d'un élève :"+steps.map((s,i)=>"<br><b>Étape "+(i+1)+".</b>&nbsp; "+s).join("")+"<br>Quelle est la première étape fausse ? Tape son numéro.",e,
"La première erreur est à l'étape "+e+". "+fix[e-1]+" Bonne réponse finale : "+M(juste+"°")+".",
{ctx:"justif-erreur",guide:[1,2,3].filter((k)=>k<=e).map((k)=>GS("Étape "+k+" : quelle est la bonne mesure de l'angle calculé (en degrés) ?",ok[k-1],k<e?"L'étape "+k+" est juste : "+M(ok[k-1]+"°")+".":fix[e-1])).concat([GS("Première étape fausse ?",e,"L'étape "+e+".")]),
traps:[1,2,3].filter((k)=>k!==e).map((k)=>TR(k,k<e?"L'étape "+k+" est juste : la propriété citée s'applique.":"Il y a une erreur avant l'étape "+k+" : cherche la PREMIÈRE étape fausse."))
}),{choix:3,shownOk:true});};





const CHN=()=>{const K=pk(["paralleles","cercle","thales","isocele"]);
if(K==="isocele"){const a=2*ri(15,50),b=(180-a)/ 2;
return{K,intro:"Le triangle "+M("ABC")+" est isocèle en "+M("A")+", avec "+W("BAC")+" "+M("= "+a+"°")+". Le point "+M("D")+" est sur la droite "+M("(BC)")+", au-delà de "+M("B")+". On cherche "+W("ABD")+".",
st:[[W("ABC")+" + "+W("ACB"),180-a,"somme des angles du triangle "+M("ABC")],[W("ABC"),b,"triangle isocèle en "+M("A")+" : ses angles à la base sont égaux"],[W("ABD"),180-b,"angles adjacents supplémentaires ("+M("D")+", "+M("B")+", "+M("C")+" alignés)"]],blanks:[2,3],P:["TRI","ISO"]};}
if(K==="paralleles"){const x=ri(42,74),y=ri(36,68);if(180-x-y<28)return null;
return{K,intro:"Le triangle "+M("ABC")+" est donné ; la droite "+M("(DE)")+" passe par "+M("A")+" et est parallèle à "+M("(BC)")+" ("+M("D")+" du côté de "+M("B")+", "+M("E")+" du côté de "+M("C")+"). "+W("DAB")+" "+M("= "+x+"°")+" et "+W("EAC")+" "+M("= "+y+"°")+". On cherche "+W("BAC")+".",
st:[[W("ABC"),x,"alternes-internes avec "+W("DAB")+", car "+M("(DE) \\parallel (BC)")],[W("ACB"),y,"alternes-internes avec "+W("EAC")],[W("BAC"),180-x-y,"somme des angles du triangle "+M("ABC")]],blanks:[3],P:["AI","TRI"]};}
if(K==="cercle"){const a=ri(22,40);
return{K,intro:"Les points "+M("A")+", "+M("B")+", "+M("C")+" sont sur un cercle de centre "+M("O")+" ; "+M("O")+" et "+M("C")+" sont du même côté de "+M("(AB)")+". "+W("OAB")+" "+M("= "+a+"°")+". On cherche "+W("ACB")+".",
st:[[W("OBA"),a,"triangle "+M("OAB")+" isocèle, car "+M("OA = OB")+" (rayons)"],[W("AOB"),180-2*a,"somme des angles du triangle "+M("OAB")],[W("ACB"),90-a,"l'angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc"]],blanks:[2,3],P:["RAY","TRI"]};}
const a=ri(24,66);
return{K,intro:M("[AB]")+" est un diamètre d'un cercle de centre "+M("O")+" et "+M("C")+" est un point du cercle. "+W("CAB")+" "+M("= "+a+"°")+". On cherche "+W("BOC")+".",
st:[[W("ACB"),90,"cercle de Thalès : "+M("[AB]")+" est un diamètre"],[W("ABC"),90-a,"somme des angles du triangle "+M("ABC")],[W("BOC"),2*a,"triangle "+M("OBC")+" isocèle, car "+M("OB = OC")+" (rayons), et somme de ses angles"]],blanks:[2,3],P:["THA","TRI"]};};
const ligne=(s,trou)=>s[0]+" "+M("= "+(trou?"\\ldots":s[1])+"°")+" ("+s[2]+")";
const trou=(ctx)=>()=>{let c=null;for(let t=0;t<20&&!c;t++){c=CHN();if(c&&ctx!=="trou-"+c.K)c=null;}if(!c)return null;
const k=pk(c.blanks),s=c.st[k-1];
return Qv(c.intro+" Complète la démonstration :"+c.st.map((x,i)=>"<br><b>"+(i+1)+".</b>&nbsp; "+ligne(x,i===k-1)).join("")+"<br>Quelle mesure manque à l'étape "+k+" (en degrés) ?",s[1],
"Étape "+k+" : "+ligne(s,false)+".",{ctx,guide:[GS("La raison est écrite : "+s[2]+". Mesure de "+s[0]+" (en degrés) ?",s[1],M(s[1]+"°")+".")],
traps:[TR(180-s[1],"La raison écrite ne parle pas d'angles supplémentaires."),TR(2*s[1],"Relis la raison de l'étape : elle dit comment calculer.")]});};
const justifOrdre=()=>{const c=CHN();if(!c||c.K==="paralleles")return null;
const o=mixJ([0,1,2]),code=Number([0,1,2].map((i)=>o.indexOf(i)+1).join(""));if(code===123)return null;
return Object.assign(Qv(c.intro+" Voici les étapes de la démonstration, dans le désordre :"+o.map((i,j)=>"<br><b>("+(j+1)+")</b>&nbsp; "+ligne(c.st[i],false)).join("")+"<br>Dans quel ordre faut-il les écrire ? Tape les trois numéros à la suite (par exemple 231).",code,
"Chaque étape utilise la mesure trouvée à l'étape d'avant : "+[0,1,2].map((i)=>"("+(o.indexOf(i)+1)+") "+c.st[i][0]).join(", puis ")+". Ordre : "+code+".",
{ctx:"justif-ordre",guide:[GS("Quelle étape n'utilise que les données de l'énoncé ? Son numéro ?",o.indexOf(0)+1,"("+(o.indexOf(0)+1)+") "+c.st[0][0]+"."),GS("Ordre complet (trois numéros à la suite) ?",code,String(code)+".")],
traps:[TR(123,"C'est l'ordre de la liste, mélangée : cherche l'étape qui n'utilise que l'énoncé.")]}),{shownOk:true});};
const justifPlan=()=>{const c=CHN();if(!c||c.K==="paralleles"||c.K==="isocele")return null;
const keys=mixJ(c.P.concat(mixJ(["AI","CO","OS","SUP","ISO","CEN","ARC","THA","TAN","QIN","RAY","TRI"].filter((k)=>!c.P.includes(k)&&k!=="ISO"&&!(c.K==="thales"&&k==="CEN"))).slice(0,3)));
const n=c.P.map((k)=>keys.indexOf(k)+1),code=n[0]*10+n[1],cap=(s)=>s[0].toUpperCase()+s.slice(1);
const intro=c.K==="thales"?c.intro.replace(" On cherche "+W("BOC")+"."," On cherche "+W("ABC")+"."):c.K==="cercle"?c.intro.replace(" On cherche "+W("ACB")+"."," On cherche "+W("AOB")+"."):c.intro;
return Object.assign(Qv(intro+" (Pas de figure : fais un croquis.) Quelles propriétés faut-il utiliser, et dans quel ordre ?"+keys.map((k,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+cap(PJ[k])+".").join("")+"<br>Tape les deux numéros à la suite, dans l'ordre (par exemple 41).",code,
"D'abord "+PJ[c.P[0]]+" : "+ligne(c.st[0],false)+". Puis "+PJ[c.P[1]]+" : "+ligne(c.st[1],false)+". Réponse : "+code+".",
{ctx:"justif-plan",guide:[GS("Plan : quel angle peut-on calculer directement avec les données ? Quelle propriété le donne (numéro) ?",n[0],n[0]+") "+cap(PJ[c.P[0]])+" : "+ligne(c.st[0],false)+"."),
GS("Avec cette mesure, quelle propriété donne l'angle cherché (numéro) ?",n[1],n[1]+") "+cap(PJ[c.P[1]])+" : "+ligne(c.st[1],false)+"."),GS("Réponse : les deux numéros à la suite ?",code,String(code)+".")],
traps:[TR(n[1]*10+n[0],"Bonnes propriétés, mais l'ordre compte : laquelle utilise seulement les données ?")]}),{shownOk:true});};

const justifRecip=()=>{const a=ri(38,76),S=pk([
{t:"Une sécante coupe les droites "+M("d_1")+" et "+M("d_2")+". Deux angles alternes-internes mesurent chacun "+M(a+"°")+".",c:"les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles",r:"si deux droites coupées par une sécante forment des angles alternes-internes égaux, alors elles sont parallèles",d:"les angles alternes-internes formés par deux parallèles et une sécante sont égaux"},
{t:"Une sécante coupe les droites "+M("d_1")+" et "+M("d_2")+". Deux angles correspondants mesurent chacun "+M(a+"°")+".",c:"les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles",r:"si deux droites coupées par une sécante forment des angles correspondants égaux, alors elles sont parallèles",d:"les angles correspondants formés par deux parallèles et une sécante sont égaux"},
{t:"Dans le triangle "+M("ABC")+", "+W("ACB")+" "+M("= 90°")+".",c:"le point "+M("C")+" est sur le cercle de diamètre "+M("[AB]"),r:"si un triangle est rectangle, alors il est inscrit dans le cercle dont le diamètre est son hypoténuse (réciproque du cercle de Thalès)",d:"un angle inscrit dans un demi-cercle est droit (cercle de Thalès)"}]);
const cap=(s)=>s[0].toUpperCase()+s.slice(1);
const opts=[["Oui : "+S.c+", car "+S.r+".",true],["Oui : "+S.c+", car "+S.d+".",false,"C'est la propriété directe : elle part de ce qu'on veut démontrer. Ici, on part des angles pour conclure : c'est la réciproque."],
["Oui : "+S.c+", car cela se voit sur la figure.",false,"Une figure n'est pas une preuve : il faut une propriété."],["Non, on ne peut rien conclure.",false,"Une propriété permet de conclure : "+S.r+"."]];
return chJ(S.t+" Peut-on conclure que "+S.c+" ? Avec quelle justification ?",opts,cap(S.c)+" : "+S.r+". (La propriété directe, « "+S.d+" », suppose déjà la conclusion.)","justif-reciproque");};
const paraZigzag=()=>{const a=ri(24,68),b=ri(24,68);if(a===b)return null;
return Qv("Les droites "+M("d_1")+" et "+M("d_2")+" sont parallèles et le point "+M("M")+" est situé entre elles. "+M("A")+" est sur "+M("d_1")+", "+M("B")+" sur "+M("d_2")+" ; "+M("P")+" est un point de "+M("d_1")+" et "+M("Q")+" un point de "+M("d_2")+", tous deux du même côté de la droite "+M("(AB)")+" que "+M("M")+". "+W("PAM")+" "+M("= "+a+"°")+" et "+W("QBM")+" "+M("= "+b+"°")+". Combien mesure "+W("AMB")+" (en degrés) ? (Pas de figure : fais un croquis.)",a+b,
"On trace par "+M("M")+" la parallèle "+M("d")+" à "+M("d_1")+" (donc aussi à "+M("d_2")+"). Elle partage "+W("AMB")+" en deux angles : l'un est alterne-interne avec "+W("PAM")+" ("+M(a+"°")+"), l'autre avec "+W("QBM")+" ("+M(b+"°")+"). Donc "+W("AMB")+" "+M("= "+a+"° + "+b+"° = "+(a+b)+"°")+".",
{ctx:"para-zigzag",guide:[GS("Plan : on trace par "+M("M")+" la parallèle à "+M("d_1")+". Elle fait avec "+M("[MA]")+" un angle alterne-interne avec "+W("PAM")+" : il mesure ?",a,M(a+"°")+"."),GS("Et avec "+M("[MB]")+" (alterne-interne avec "+W("QBM")+") ?",b,M(b+"°")+"."),GS(W("AMB")+" = ?",a+b,M((a+b)+"°")+".")],
traps:[TR(180-a-b,"Ce n'est pas un triangle : la parallèle par M partage l'angle AMB en deux angles alternes-internes."),TR(Math.abs(a-b),"Les deux morceaux s'ajoutent.")]});};
const trapezeX=()=>{for(let t=0;t<40;t++){const m=ri(2,4),n=ri(2,5),x=ri(12,32),c1=ri(-20,25),c2=180-(m+n)*x-c1,A=m*x+c1,Dg=n*x+c2;
if(m===n||Math.abs(c2)>45||c2===0||c1===0||A<35||Dg<35||A>145||Dg>145||A===90||Dg===90||Math.abs(A-Dg)<12)continue;
const lin=(k,c)=>k+"x "+(c<0?"- "+-c:"+ "+c),xe=(c2-c1)/(m-n);
return Qv("Dans le trapèze "+M("ABCD")+", les côtés "+M("[AB]")+" et "+M("[DC]")+" sont parallèles. "+W("DAB")+" "+M("= ("+lin(m,c1)+")°")+" et "+W("ADC")+" "+M("= ("+lin(n,c2)+")°")+". Combien mesure "+W("ADC")+" (en degrés) ? (Pas de figure : fais un croquis.)",Dg,
W("DAB")+" et "+W("ADC")+" sont du même côté de la sécante "+M("(AD)")+", entre les parallèles "+M("(AB)")+" et "+M("(DC)")+" : ils sont supplémentaires. "+M("("+lin(m,c1)+") + ("+lin(n,c2)+") = 180")+", "+M((m+n)+"x = "+(m+n)*x)+", "+M("x = "+x)+", donc "+W("ADC")+" "+M("= "+n+" \\cdot "+x+(c2<0?" - "+-c2:" + "+c2)+" = "+Dg+"°")+".",
{ctx:"trapeze-x",guide:[GS("Plan : "+W("DAB")+" et "+W("ADC")+" sont entre les parallèles, du même côté de "+M("(AD)")+". Leur somme vaut ?",180,M("180°")+" (angles supplémentaires)."),GS(M("x")+" = ?",x,M("x = "+x)+"."),GS(W("ADC")+" = ?",Dg,M(Dg+"°")+".")],
traps:[TR(x,"C'est x : on demande l'angle ADC."),TR(Number.isInteger(xe)?n*xe+c2:NaN,"Ces angles ne sont pas égaux : ils sont supplémentaires (somme 180°)."),TR(A,"C'est l'angle DAB.")]});}return null;};
add("angles",1,O("angles",2,"inscrit-base","meme-arc-tri","inscrit-obtus","quadri-inscrit","isocele","para-triangle","deux-etapes","tri-exterieur").concat(O("angles",1,"co-internes","alternes-externes"),[trou("trou-paralleles"),trou("trou-cercle"),trou("trou-thales"),trou("trou-isocele")]));
add("angles",2,O("angles",3,"plat","equation","paralleles-ou-non","para-iso","chaine-diametre","equation-cercle").concat([justifProp,justifHyp,justifOrdre,justifRecip]));
add("angles",3,O("angles",3,"chaine-proprietes","chaine-cercle").concat([e91,isoBiss,justifProp,justifErr,justifPlan,paraZigzag,trapezeX]));
T12.angles=[["Parallèles et sécante (correspondants, alternes-internes, supplémentaires)",["deux-etapes","para-triangle","co-internes","alternes-externes","plat","equation","paralleles-ou-non","para-iso","chaine-proprietes","para-zigzag","trapeze-x"]],["Angle inscrit et angle au centre",["inscrit-base","meme-arc-tri","inscrit-obtus","quadri-inscrit","isocele","equation-cercle","chaine-cercle","e91"]],["Triangles : somme des angles, angle extérieur, cercle de Thalès",["tri-exterieur","chaine-diametre","iso-bissectrice"]],["Justifier une étape (propriété, hypothèse, étape fausse)",["justif-propriete","justif-hypothese","justif-erreur","trou-paralleles","trou-cercle","trou-thales","trou-isocele","justif-ordre","justif-plan","justif-reciproque"]]];
C12L.angles=["Angle inscrit, angle au centre, parallèles, angle extérieur, démonstration à trous","Angles en x (plat, alternes, inscrit), parallèles ou non, diamètre, justifier une étape, remettre une démonstration dans l'ordre","Trois propriétés enchaînées, quadrilatère inscrit (E9.1), bissectrice, étape fausse, choisir les propriétés, point entre deux parallèles, trapèze en x"];


const TRI=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25],[9,12,15]];
const circHyp=()=>{const[a,b,c]=pk(TRI),k=pk([1,2]),r=(c*k)/ 2;
return Qv("Un triangle rectangle est inscrit dans un cercle de rayon "+M(D(r))+" cm. L'un des côtés de l'angle droit mesure "+M(a*k)+" cm. Calcule l'autre (en cm).",b*k,
"L'hypoténuse est un diamètre (cercle de Thalès) : "+M(D(2*r))+" cm ; "+M("\\sqrt{"+D(2*r)+"^2 - "+a*k+"^2} = "+b*k)+" cm.",{ctx:"circonscrit-hyp",guide:[GS("Hypoténuse (en cm) ?",2*r,M(D(2*r))+"."),GS("Autre côté ?",b*k,M(b*k)+".")],traps:[TR(Math.sqrt(r*r-(a*k)**2)||NaN,"L'hypoténuse est le DIAMÈTRE, pas le rayon.")]});};
const e92=()=>{const[r,t,d]=pk([[9,12,15],[5,12,13],[6,8,10],[8,15,17],[3,4,5],[12,16,20]]),h=(r*t)/ d,corde=2*h;
return Qv("D'un point "+M("P")+" situé à "+M(d)+" cm du centre "+M("O")+" d'un cercle de rayon "+M(r)+" cm, on trace les deux tangentes, qui touchent le cercle en "+M("T")+" et "+M("T'")+". Calcule la longueur de la corde "+M("[TT']")+" (en cm).",corde,
M("PT = \\sqrt{"+d+"^2 - "+r+"^2} = "+t)+" (tangente ⟂ rayon). "+M("[TT']")+" est perpendiculaire à "+M("(OP)")+" ; dans le triangle rectangle "+M("OTP")+", la hauteur issue de "+M("T")+" vaut "+M("\\frac{OT \\cdot PT}{OP} = \\frac{"+r+" \\cdot "+t+"}{"+d+"} = "+D(h))+" ; corde "+M("2 \\cdot "+D(h)+" = "+D(corde))+" cm.",
{ctx:"e92",guide:[GS(M("PT")+" ?",t,M(t)+"."),GS("Demi-corde (hauteur du triangle "+M("OTP")+") ?",h,M(D(h))+"."),GS("Corde ?",corde,M(D(corde))+".")],traps:[TR(h,"C'est la demi-corde : double-la."),TR(2*t,"TT' n'est pas la somme des tangentes.")]});};
const thalesHauteur=()=>{const[a,b,c]=pk(TRI),k=pk([1,2]),h=(a*b*k)/ c;
return Qv(M("[AB]")+" est un diamètre de "+M(c*k)+" cm d'un cercle, et "+M("C")+" un point du cercle tel que "+M("AC = "+a*k)+" cm. Calcule la distance de "+M("C")+" à la droite "+M("(AB)")+" (en cm).",h,
"Rectangle en "+M("C")+" (Thalès) : "+M("BC = "+b*k)+" ; aire "+M("\\frac{AC \\cdot BC}{2} = \\frac{AB \\cdot h}{2}")+", donc "+M("h = \\frac{"+a*k+" \\cdot "+b*k+"}{"+c*k+"} = "+D(h))+" cm.",
{ctx:"thales-hauteur",guide:[GS(M("BC")+" ?",b*k,M(b*k)+"."),GS("Distance de "+M("C")+" à "+M("(AB)")+" ?",h,M(D(h))+".")],traps:[TR(b*k,"C'est BC ; la distance à (AB) est la hauteur issue de C."),TR((c*k)/ 2,"C'est le rayon.")]});};
const rectInscrit=()=>{const[a,b,c]=pk(TRI),k=pk([1,2]),r=(c*k)/ 2;
return Qv("Un rectangle est inscrit dans un cercle de rayon "+M(D(r))+" cm ; un de ses côtés mesure "+M(a*k)+" cm. Calcule son aire (en cm²).",a*b*k*k,
"Ses angles sont droits : ses diagonales sont des diamètres ("+M(D(2*r))+" cm). Autre côté "+M("\\sqrt{"+D(2*r)+"^2 - "+a*k+"^2} = "+b*k)+" ; aire "+M(a*k+" \\cdot "+b*k+" = "+a*b*k*k)+" cm².",
{ctx:"rect-inscrit",guide:[GS("Diagonale ?",2*r,M(D(2*r))+"."),GS("Autre côté ?",b*k,M(b*k)+"."),GS("Aire ?",a*b*k*k,M(a*b*k*k)+".")],traps:[TR(2*(a+b)*k,"C'est le périmètre.")]});};
add("cercthales",1,O("cercthales",2,"angle","circonscrit","tangente-angle","rayon"));
add("cercthales",2,O("cercthales",3,"aire","decoupe","tangentes-angle").concat([circHyp]));
add("cercthales",3,O("cercthales",3,"deux-tangentes").concat([e92,thalesHauteur,rectInscrit]));
T12.cercthales=[["Cercle de Thalès : angle droit inscrit",["angle","aire","decoupe","thales-hauteur"]],["Cercle circonscrit d'un triangle rectangle, rectangle inscrit",["circonscrit","circonscrit-hyp","rect-inscrit"]],["Tangente perpendiculaire au rayon",["tangente-angle","rayon","tangentes-angle","deux-tangentes","e92"]]];
C12L.cercthales=["Angle dans le cercle de Thalès, cercle circonscrit, tangente","Aire, angle découpé, deux tangentes (angle), côté par le rayon","Quadrilatère OTPT', corde des points de contact (E9.2), hauteur, rectangle inscrit"];


const acosForm=()=>{const h=ri(6,15),a=ri(2,h-1),v=deg(Math.acos(a/ h)),gg=g2(a,h),fr="\\frac{"+a/ gg+"}{"+h/ gg+"}";
return Qv("Dans un triangle rectangle, l'hypoténuse mesure "+M(h)+" cm et le côté adjacent à l'angle "+M("\\alpha")+" mesure "+M(a)+" cm. Calcule "+M("\\alpha")+" (au dixième de degré).",v,
M("\\cos\\alpha = \\frac{"+a+"}{"+h+"}"+(gg>1?" = "+fr:""))+", "+M("\\alpha = \\cos^{-1}\\left("+fr+"\\right) \\approx "+N(v,1)+"°")+".",
{ctx:"acos",round:0.1,fig:F([a+" cm","",h+" cm"],"α"),guide:[GSr(M("\\cos\\alpha")+" (fraction) ?",a/ h,M("\\frac{"+a+"}{"+h+"}")+"."),GSr(M("\\alpha")+" (au dixième) ?",v,M(N(v,1)+"°")+".",0.1)],traps:[TR(deg(Math.asin(a/ h)),"Adjacent et hypoténuse : c'est le COSINUS."),TR(90-v+0.0001+0,"")].filter((t)=>t.m)});};
const toboggan=()=>{const L=ri(3,8),a=ri(25,50),v=L*sin(a);
return Qv("Un toboggan droit de "+M(L+"\\ \\text{m}")+" de long fait un angle de "+M(a+"°")+" avec le sol. De quelle hauteur part-il (au centième, en m) ?",v,
M("\\sin "+a+"° = \\frac{h}{"+L+"}")+", donc "+M("h = "+L+" \\cdot \\sin "+a+"° \\approx "+N(v,2))+" m.",{ctx:"toboggan",round:0.01,fig:F(["","h ?",L+" m"],a+"°"),
guide:[GSr("Hauteur (au centième) ?",v,M(N(v,2))+" m.",0.01)],traps:[TR(L*cos(a),"La hauteur est OPPOSÉE à l'angle au sol : sinus."),TR(L*tan(a),"La longueur du toboggan est l'hypoténuse : sinus, pas tangente.")]});};
const ombre=()=>{const H=ri(6,30),o=ri(5,40),v=deg(Math.atan(H/ o));
return Qv("Un arbre de "+M(H+"\\ \\text{m}")+" projette sur un sol horizontal une ombre de "+M(o+"\\ \\text{m}")+". Sous quel angle (au-dessus de l'horizontale) voit-on le soleil depuis l'extrémité de l'ombre (au dixième de degré) ?",v,
M("\\tan\\alpha = \\frac{"+H+"}{"+o+"}")+", "+M("\\alpha \\approx "+N(v,1)+"°")+".",{ctx:"ombre",round:0.1,fig:F([o+" m",H+" m",""],"α"),
guide:[GSr(M("\\tan\\alpha")+" (fraction) ?",H/ o,M("\\frac{"+H+"}{"+o+"}")+"."),GSr(M("\\alpha")+" ?",v,M(N(v,1)+"°")+".",0.1)],traps:[TR(90-v,"C'est l'angle au sommet de l'arbre : l'angle cherché est au sol, à l'extrémité de l'ombre.")]});};
const deuxVisees=()=>{for(let t=0;t<30;t++){const a=ri(40,60),b=ri(25,a-8),d=10*ri(3,10),h=(d*tan(a)*tan(b))/(tan(a)-tan(b));if(h>300)continue;
return Qv("On voit le sommet d'une tour sous un angle de "+M(a+"°")+", puis, après avoir reculé de "+M(d+"\\ \\text{m}")+" en ligne droite (sol horizontal, au pied de la tour), sous un angle de "+M(b+"°")+". Calcule la hauteur de la tour (au dixième, en m).",h,
"Si "+M("x")+" est la première distance au pied : "+M("h = x \\tan "+a+"° = (x + "+d+")\\tan "+b+"°")+", donc "+M("x = \\frac{"+d+" \\tan "+b+"°}{\\tan "+a+"° - \\tan "+b+"°} \\approx "+N(h/ tan(a),2))+" m et "+M("h \\approx "+N(h,1))+" m.",
{ctx:"deux-visees",round:0.1,guide:[GSr("Première distance au pied de la tour (au centième, en m) ?",h/ tan(a),M(N(h/ tan(a),2))+".",0.05),GSr("Hauteur (au dixième, en m) ?",h,M(N(h,1))+".",0.1)],traps:[TR(d*tan(b),"La distance de "+d+" m n'est pas la distance au pied de la tour."),TR(d*tan(a),"Il faut deux équations : la tour est vue de deux endroits.")]});}return null;};
const perimTri=()=>{const c=ri(6,20),a=ri(20,70),x=c*sin(a),y=c*cos(a),P=c+x+y;
return Qv("Le triangle "+M("ABC")+" est rectangle en "+M("C")+", avec "+M("AB = "+c)+" cm et "+M("\\widehat{A} = "+a+"°")+". Calcule son périmètre (au dixième, en cm).",P,
M("BC = "+c+" \\sin "+a+"° \\approx "+N(x,2))+", "+M("AC = "+c+" \\cos "+a+"° \\approx "+N(y,2))+" ; périmètre "+M("\\approx "+N(P,1))+" cm.",{ctx:"perimetre-trig",round:0.1,
guide:[GSr(M("BC")+" (au centième) ?",x,M(N(x,2))+".",0.01),GSr(M("AC")+" (au centième) ?",y,M(N(y,2))+".",0.01),GSr("Périmètre (au dixième) ?",P,M(N(P,1))+".",0.1)],traps:[TR(x+y,"Le périmètre compte aussi l'hypoténuse.")]});};




const elevation=()=>{const d=5*ri(3,12),a=ri(20,55),v=d*tan(a);
return Qv("Depuis le sol, à "+M(d+"\\ \\text{m}")+" du pied d'un pylône, on voit son sommet sous un angle d'élévation de "+M(a+"°")+". Quelle est la hauteur du pylône (au dixième, en m) ?",v,
M("\\tan "+a+"° = \\frac{h}{"+d+"}")+", donc "+M("h = "+d+" \\cdot \\tan "+a+"° \\approx "+N(v,1))+" m.",{ctx:"elevation",round:0.1,fig:F([d+" m","h ?",""],a+"°"),
guide:[GSr("Côté opposé et côté adjacent : tangente. Hauteur (au dixième) ?",v,M(N(v,1))+" m.",0.1)],traps:[TR(d*sin(a),"On connaît le côté ADJACENT (au sol) : tangente, pas sinus."),TR(d/ tan(a),"h = d · tan α (on multiplie).")]});};
const cerfVolant=()=>{const L=5*ri(6,16),a=ri(28,62),v=L*sin(a);
return Qv("Le fil tendu d'un cerf-volant mesure "+M(L+"\\ \\text{m}")+" et fait un angle de "+M(a+"°")+" avec le sol (horizontal). À quelle hauteur au-dessus de la main vole le cerf-volant (au dixième, en m) ?",v,
M("\\sin "+a+"° = \\frac{h}{"+L+"}")+", donc "+M("h = "+L+" \\cdot \\sin "+a+"° \\approx "+N(v,1))+" m.",{ctx:"cerf-volant",round:0.1,fig:F(["","h ?",L+" m"],a+"°"),
guide:[GSr("Le fil est l'hypoténuse : sinus. Hauteur (au dixième) ?",v,M(N(v,1))+" m.",0.1)],traps:[TR(L*cos(a),"La hauteur est OPPOSÉE à l'angle : sinus."),TR(L*tan(a),"Le fil est l'hypoténuse : sinus, pas tangente.")]});};
const depression=()=>{const H=ri(25,90),a=ri(8,25),v=H/ tan(a);
return Qv("Du haut d'une falaise de "+M(H+"\\ \\text{m}")+", on voit un bateau sous un angle de dépression de "+M(a+"°")+" (angle entre l'horizontale et la direction du bateau). À quelle distance du pied de la falaise se trouve le bateau (au mètre près) ?",v,
"L'angle de dépression et l'angle d'élévation vu du bateau sont alternes-internes (horizontales parallèles) : au bateau, l'angle vaut "+M(a+"°")+". "+M("\\tan "+a+"° = \\frac{"+H+"}{d}")+", "+M("d = \\frac{"+H+"}{\\tan "+a+"°} \\approx "+N(v,0))+" m.",
{ctx:"depression",round:1,guide:[GS("L'angle au bateau (entre la mer et la visée) mesure ?",a,M(a+"°")+" (alternes-internes avec l'angle de dépression)."),GSr("Distance (au mètre) ?",v,M(N(v,0))+" m.",1)],
traps:[TR(H*tan(a),"La hauteur est opposée à l'angle au bateau : d = H / tan α."),TR(H/ tan(90-a),"L'angle de dépression se mesure depuis l'horizontale : au bateau, l'angle vaut aussi "+a+"°.")]});};
const panneauRoute=()=>{const p=pk([6,8,10,12,15,18]),L=50*ri(4,20),a=deg(Math.atan(p/ 100)),v=L*sin(a);
return Qv("Un panneau indique une pente de "+M(p+"\\,\\%")+". Une cycliste parcourt "+M(L+"\\ \\text{m}")+" sur la route (le long de la pente). De combien de mètres s'est-elle élevée (au dixième) ?",v,
"Pente "+M(p+"\\,\\% = \\tan\\alpha")+" : "+M("\\alpha \\approx "+N(a,2)+"°")+". Les "+M(L)+" m sont l'hypoténuse : "+M("h = "+L+" \\cdot \\sin\\alpha \\approx "+N(v,1))+" m.",
{ctx:"panneau-route",round:0.1,guide:[GSr("Angle de la route (au centième de degré) ?",a,M("\\tan^{-1}(0{,}"+String(p).padStart(2,"0")+") \\approx "+N(a,2)+"°")+".",0.01),GSr("Élévation (au dixième) ?",v,M(N(v,1))+" m.",0.1)],
traps:[TR((L*p)/ 100,"La pente est un rapport à la distance HORIZONTALE ; ici, les "+L+" m sont mesurés le long de la route."),TR(L*cos(a),"Le dénivelé est opposé à l'angle : sinus.")]});};
const comparerPentes=()=>{for(let t=0;t<30;t++){const p=pk([9,11,14,17,21,24]),b=ri(5,14),a=deg(Math.atan(p/ 100));if(Math.abs(a-b)<0.6)continue;
const m=Math.max(a,b);
return Qv("Route A : pente de "+M(p+"\\,\\%")+". Route B : elle fait un angle de "+M(b+"°")+" avec l'horizontale. Quelle est la plus raide ? Donne l'angle avec l'horizontale de la plus raide (au dixième de degré).",m,
"Route A : "+M("\\tan\\alpha = 0{,}"+String(p).padStart(2,"0"))+", "+M("\\alpha \\approx "+N(a,1)+"°")+" ; route B : "+M(b+"°")+" (pente "+M("\\tan "+b+"° \\approx "+N(100*tan(b),1)+"\\,\\%")+"). La plus raide : "+(a>b?"A":"B")+", "+M(N(m,1)+"°")+".",
{ctx:"comparer-pentes",round:0.1,guide:[GSr("Angle de la route A (au dixième de degré) ?",a,M(N(a,1)+"°")+".",0.1),GSr("Angle de la plus raide ?",m,M(N(m,1)+"°")+".",0.1)],
traps:[TR(p,"Une pente en % n'est pas un angle en degrés : α = tan⁻¹("+p+" / 100)."),TR(Math.min(a,b),"C'est la moins raide.")]});}return null;};
const rampeNorme=()=>{const h=pk([0.36,0.42,0.48,0.54,0.6,0.72,0.84]),p=6,x=h/ 0.06,L=Math.hypot(x,h);
return Qv("Une rampe pour fauteuil roulant doit avoir une pente d'au plus "+M(p+"\\,\\%")+". Elle doit permettre de monter une marche de "+M(N(h*100,0)+"\\ \\text{cm}")+". Quelle est la longueur minimale de la rampe, mesurée le long de la pente (au centimètre, en m) ? (Pas de figure : fais un croquis.)",L,
"Pente "+M("6\\,\\% = \\frac{"+N(h,2)+"}{x}")+" : distance horizontale "+M("x = \\frac{"+N(h,2)+"}{0{,}06} = "+N(x,2))+" m. La rampe est l'hypoténuse : "+M("\\sqrt{"+N(x,2)+"^2 + "+N(h,2)+"^2} \\approx "+N(L,2))+" m (ou "+M("\\alpha = \\tan^{-1}(0{,}06)")+", "+M("L = \\frac{"+N(h,2)+"}{\\sin\\alpha}")+").",
{ctx:"rampe-norme",round:0.01,guide:[GS("Plan : la pente donne d'abord la distance HORIZONTALE, puis la rampe est l'hypoténuse. Hauteur en m ?",h,M(N(h,2))+" m."),GSr("Distance horizontale (en m) ?",x,M(N(x,2))+" m.",0.01),GSr("Longueur de la rampe (au centimètre) ?",L,M(N(L,2))+" m.",0.01)],
traps:[TR(h*100/ 6,"Convertis la hauteur en mètres : "+M(N(h*100,0))+" cm = "+M(N(h,2))+" m."),TR(h*0.06,"Pente = hauteur ÷ horizontale : horizontale = hauteur ÷ 0,06.")]});};
const deuxPentes=()=>{for(let t=0;t<30;t++){const d1=100*ri(4,12),d2=100*ri(3,10),p1=pk([8,10,12,15]),p2=pk([18,20,22,25]);const H=(d1*p1+d2*p2)/ 100,a=deg(Math.atan(H/(d1+d2)));
return Qv("Un sentier monte d'abord à "+M(p1+"\\,\\%")+" sur "+M(nb(d1)+"\\ \\text{m}")+" mesurés à l'horizontale, puis à "+M(p2+"\\,\\%")+" sur "+M(nb(d2)+"\\ \\text{m}")+" à l'horizontale. Quel angle avec l'horizontale ferait un sentier rectiligne reliant le départ et l'arrivée (au dixième de degré) ? (Pas de figure : fais un croquis.)",a,
"Dénivelés : "+M(nb(d1)+" \\cdot 0{,}"+String(p1).padStart(2,"0")+" = "+N(d1*p1/ 100,0))+" m et "+M(nb(d2)+" \\cdot 0{,}"+String(p2).padStart(2,"0")+" = "+N(d2*p2/ 100,0))+" m, en tout "+M(N(H,0))+" m pour "+M(nb(d1+d2))+" m à l'horizontale : "+M("\\tan\\alpha = \\frac{"+N(H,0)+"}{"+nb(d1+d2)+"}")+", "+M("\\alpha \\approx "+N(a,1)+"°")+".",
{ctx:"deux-pentes",round:0.1,guide:[GS("Plan : dénivelé total, puis distance horizontale totale, puis l'angle. Dénivelé total (en m) ?",H,M(N(H,0))+" m."),GS("Distance horizontale totale (en m) ?",d1+d2,M(nb(d1+d2))+" m."),GSr(M("\\alpha")+" (au dixième de degré) ?",a,M(N(a,1)+"°")+".",0.1)],
traps:[TR(deg(Math.atan((p1+p2)/ 200)),"On ne fait pas la moyenne des deux pentes : les tronçons n'ont pas la même longueur."),TR((d1*p1+d2*p2)/(d1+d2),"C'est la pente moyenne en % ; on demande l'angle.")]});}return null;};
add("trigo",1,O("trigo",1,"tan-opp","cos-adj","sin-opp").concat([acosForm,toboggan,elevation,cerfVolant],O("trigo",2,"asin","atan")));
add("trigo",2,O("trigo",2,"erreur","hyp").concat([ombre,depression,panneauRoute,comparerPentes],O("trigo",3,"echelle")));
add("trigo",3,N3S(O("trigo",3,"route","immeuble").concat([deuxVisees,perimTri,rampeNorme,deuxPentes])));
T12.trigo=[["Calculer un côté (sinus, cosinus, tangente)",["tan-opp","cos-adj","sin-opp","hyp","erreur","perimetre-trig"]],["Calculer un angle",["acos","asin","atan","route"]],["Problèmes (toboggan, ombre, échelle, immeuble, deux visées, élévation, dépression)",["toboggan","ombre","echelle","immeuble","deux-visees","elevation","cerf-volant","depression"]],["Pente en % et angle (calculatrice)",["panneau-route","comparer-pentes","rampe-norme","deux-pentes"]]];
C12L.trigo=["Un côté par sin, cos, tan ; angle par le cosinus ; toboggan, élévation, cerf-volant","Angle par sin ou tan, hypoténuse, erreur, angle du soleil, dépression, pente le long de la route, comparer deux pentes","Route, échelle, immeuble, deux visées (E10.1), périmètre, rampe aux normes, sentier en deux tronçons"];


const complExact=()=>{const[f,a,g]=pk([["\\sin",60,"\\cos"],["\\cos",60,"\\sin"],["\\sin",30,"\\cos"],["\\cos",45,"\\sin"],["\\sin",20,"\\cos"],["\\cos",35,"\\sin"],["\\tan",25,"\\tan"]]),v=90-a,inv=f==="\\tan";
return Qv("Complète avec un angle aigu : "+M(f+" "+a+"° = "+(inv?"\\frac{1}{\\tan \\square}":g+" \\square"))+". Quel angle (en degrés) ?",v,
"Dans un triangle rectangle, les deux angles aigus sont complémentaires ; le côté opposé à l'un est adjacent à l'autre : "+M(f+" "+a+"° = "+(inv?"\\frac{1}{\\tan "+v+"°}":g+" "+v+"°"))+" : l'angle cherché vaut "+M(v+"°")+".",
{ctx:"complementaire",guide:[GS("Angle complémentaire de "+M(a+"°")+" ?",v,M(v+"°")+".")],traps:[TR(a,(inv?"tan α = 1/tan(90° − α)":f+" et "+g+" échangent les angles complémentaires")+", pas le même angle.")]});};
const calcExact=()=>{const T=pk([[["\\sin^2 45°",0.5],["\\cos 60°",0.5],["\\tan 45°",1]],[["\\cos^2 30°",0.75],["\\sin 30°",0.5],["\\tan^2 60°",3]],[["\\sin^2 60°",0.75],["\\cos^2 45°",0.5],["\\tan^2 30°",1/ 3]]]),op=pk([0,1]);
const v=op?T[0][1]+T[1][1]*T[2][1]:T[0][1]-T[1][1]+T[2][1],ex=op?T[0][0]+" + "+T[1][0]+" \\cdot "+T[2][0]:T[0][0]+" - "+T[1][0]+" + "+T[2][0];
return Qv("Calcule sans calculatrice (valeur exacte) : "+M(ex)+".",v,"Valeurs exactes : "+T.map((x)=>M(x[0]+" = "+rT(x[1]))).join(", ")+" ; "+M("= "+rT(v))+".",
{ctx:"calcul-exact",guide:T.map((x)=>GS(M(x[0])+" = ?",x[1],M(rT(x[1]))+".")).concat([GS("Résultat ?",v,M(rT(v))+".")]),traps:[]});};
const tanParCos=()=>{const[p,q]=pk([[1,3],[1,2],[2,3],[1,4],[2,5],[3,4]]),s2=q*q-p*p,v=Math.sqrt(s2)/ p;
return Qv("L'angle "+M("\\alpha")+" est aigu et "+M("\\cos\\alpha = \\frac{"+p+"}{"+q+"}")+". Calcule la valeur exacte de "+M("\\tan\\alpha")+" (touche √).",v,
"Triangle rectangle d'adjacent "+M(p)+" et d'hypoténuse "+M(q)+" : opposé "+M("\\sqrt{"+q*q+" - "+p*p+"} = \\sqrt{"+s2+"}")+" ; "+M("\\tan\\alpha = "+(p===1?"\\sqrt{"+s2+"}":"\\frac{\\sqrt{"+s2+"}}{"+p+"}"))+".",
{ctx:"tan-par-cos",radical:true,guide:[GS("Côté opposé (valeur exacte) ?",Math.sqrt(s2),M("\\sqrt{"+s2+"}")+"."),GS(M("\\tan\\alpha")+" ?",v,M(p===1?"\\sqrt{"+s2+"}":"\\frac{\\sqrt{"+s2+"}}{"+p+"}")+".")],traps:[TR(Math.sqrt(s2)/ q,"C'est sin α ; tan α = opposé / adjacent."),TR(p/ Math.sqrt(s2),"tan α = opposé / adjacent, pas l'inverse.")]});};
add("trigexact",1,O("trigexact",1,"sin30","cos45","pente-45","pente-30","pente-60").concat([complExact]));
add("trigexact",2,O("trigexact",2,"pythagore-trig","sin60","angle-pente").concat([calcExact]));

const iso120=()=>{const s=pk([2,4,6,8,10,12]),b=s*Math.sqrt(3);
return Qv("Un triangle isocèle a deux côtés de "+M(s)+" cm qui forment un angle de "+M("120°")+". Calcule la longueur de sa base (valeur exacte, touche √, en cm). (Pas de figure : fais un croquis.)",b,
"La hauteur issue du sommet partage le triangle en deux triangles rectangles d'angle "+M("60°")+" au sommet. Demi-base "+M(s+" \\cdot \\sin 60° = "+s+" \\cdot \\frac{\\sqrt{3}}{2} = "+(s===2?"":s/ 2)+"\\sqrt{3}")+" ; base "+M((s===1?"":s)+"\\sqrt{3}")+" cm.",
{ctx:"iso-120",radical:true,guide:[GS("Plan : tracer la hauteur issue du sommet ; elle coupe l'angle de 120° en deux. Angle au sommet de chaque triangle rectangle (en degrés) ?",60,M("60°")+"."),GSr("Demi-base ("+M(s+" \\sin 60°")+") ?",b/ 2,M((s===2?"":s/ 2)+"\\sqrt{3}")+".",0.01),GSr("Base ?",b,M(s+"\\sqrt{3}")+" cm.",0.01)],
traps:[TR(b/ 2,"C'est la demi-base : double-la."),TR(s,"Le triangle n'est pas équilatéral (angle de 120°)."),TR(2*s*0.5,"La demi-base est opposée à l'angle de 60° : sinus, pas cosinus.")]});};
add("trigexact",3,N3S(O("trigexact",3,"tan30","denivele","aire-equi").concat([tanParCos,iso120])));
T12.trigexact=[["Valeurs exactes à 30°, 45°, 60°",["sin30","cos45","sin60","tan30","aire-equi","calcul-exact","iso-120"]],["Pente en % et angle",["pente-45","pente-30","pente-60","angle-pente","denivele"]],["Relations : angles complémentaires, sin² + cos² = 1",["complementaire","pythagore-trig","tan-par-cos"]]];
C12L.trigexact=["sin 30°, cos 45°, pentes, angles complémentaires","sin² + cos² = 1, sin 60°, angle d'une pente, calcul exact","tan 30°, dénivelé, aire de l'équilatéral, tan par le cosinus"];


const complSimple=()=>{const v=pk([0.28,0.6,0.8,0.96,0.35,0.45]),f=pk(["sin","cos"]),g=f==="sin"?"cos":"sin";
return Qv("Pour un angle aigu "+M("\\alpha")+", "+M("\\"+f+"\\alpha = "+N(v,2))+". Que vaut "+M("\\"+g+"(90° - \\alpha)")+" ?",v,
"Dans un triangle rectangle, l'autre angle aigu vaut "+M("90° - \\alpha")+" ; le côté opposé à l'un est adjacent à l'autre : "+M("\\"+g+"(90° - \\alpha) = \\"+f+"\\alpha = "+N(v,2))+".",
{ctx:"complement-simple",guide:[GS(M("\\"+g+"(90° - \\alpha)")+" = ?",v,M(N(v,2))+".")],traps:[TR(Math.sqrt(1-v*v),"Ce serait "+g+" α ; ici l'angle est 90° − α.")]});};
const complCalc=()=>{const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),s=p/ r,c=q/ r,v=s*s+c,vn=p*p+q*r,vd=r*r,vg=g2(vn,vd),vT="\\frac{"+vn/ vg+"}{"+vd/ vg+"}";
return Qv("L'angle "+M("\\alpha")+" est aigu et "+M("\\sin\\alpha = \\frac{"+p+"}{"+r+"}")+". Calcule "+M("\\sin\\alpha \\cdot \\cos(90° - \\alpha) + \\cos\\alpha")+" (fraction).",v,
M("\\cos(90° - \\alpha) = \\sin\\alpha = \\frac{"+p+"}{"+r+"}")+" et "+M("\\cos\\alpha = \\sqrt{1 - \\frac{"+p*p+"}{"+r*r+"}} = \\frac{"+q+"}{"+r+"}")+" : "+M("\\frac{"+p*p+"}{"+r*r+"} + \\frac{"+q+"}{"+r+"} = "+vT)+".",
{ctx:"complement-calc",guide:[GS(M("\\cos(90° - \\alpha)")+" ?",s,M("\\frac{"+p+"}{"+r+"}")+"."),GS(M("\\cos\\alpha")+" ?",c,M("\\frac{"+q+"}{"+r+"}")+"."),GS("Résultat ?",v,M(vT)+".")],traps:[TR(s*c+c,"cos(90° − α) = sin α, pas cos α.")]});};
const sommeSinCos=()=>{const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),S=(p+q)/ r,big=q/ r;
return Qv("L'angle "+M("\\alpha")+" est aigu, "+M("\\sin\\alpha + \\cos\\alpha = \\frac{"+(p+q)+"}{"+r+"}")+" et "+M("\\sin\\alpha > \\cos\\alpha")+". Calcule "+M("\\sin\\alpha")+" (fraction).",big,
"Avec "+M("s = \\sin\\alpha")+" : "+M("\\cos\\alpha = \\frac{"+(p+q)+"}{"+r+"} - s")+" et "+M("s^2 + \\left(\\frac{"+(p+q)+"}{"+r+"} - s\\right)^2 = 1")+", soit "+M("s = \\frac{"+p+"}{"+r+"}")+" ou "+M("s = \\frac{"+q+"}{"+r+"}")+" ; comme "+M("\\sin\\alpha > \\cos\\alpha")+" : "+M("\\sin\\alpha = \\frac{"+q+"}{"+r+"}")+".",
{ctx:"somme-sin-cos",guide:[GS("Produit "+M("\\sin\\alpha \\cos\\alpha")+" (développe "+M("(\\sin\\alpha + \\cos\\alpha)^2")+") ?",(p*q)/(r*r),M("\\frac{("+(p+q)+"/"+r+")^2 - 1}{2} = "+rT((p*q)/(r*r)))+"."),GS(M("\\sin\\alpha")+" ?",big,M("\\frac{"+q+"}{"+r+"}")+".")],traps:[TR(p/ r,"C'est la plus petite des deux valeurs : cos α."),TR(S/ 2,"sin α et cos α ne sont pas égaux.")]});};
add("trigrel",1,O("trigrel",1,"cos-vers-sin","tan-quotient","sin-vers-cos").concat([complSimple],O("trigrel",2,"exacte")));
add("trigrel",2,O("trigrel",2,"sin-vers-tan","tan-vers-cos","tan-vers-sin","v27-trig-tri").concat([complCalc],O("trigrel",1,"decimal")));

const PLN=(f,good,b1,b2)=>()=>{const q=f();if(!q)return null;const o=[good,b1,b2].map((t)=>[R.rand(),t]).sort((u,v)=>u[0]-v[0]).map((u)=>u[1]),k=o.indexOf(good)+1;
q.guide=[{ask:"Plan ? Tape "+o.map((t,i)=>(i+1)+" pour « "+t+" »").join(", ")+".",spec:{kind:"value",value:k},sol:"On "+good+"."}].concat(q.guide||[]);return q;};

const tanPerim=()=>{for(let t=0;t<40;t++){const[p0,q0,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),sw=R.rand()<0.5,p=sw?q0:p0,q=sw?p0:q0,h=pk([6,8,10,12,15,18,20,26,34,8.5,12.5]),v=(h*(p+q+r))/ r;
if(Math.abs(v*100-Math.round(v*100))>1e-6||Number.isInteger(h/ r)&&R.rand()<0.7)continue;const ad=(h*q)/ r,op=(h*p)/ r;
const[obj,quoi]=pk([["Un jardin a la forme d'un triangle rectangle","Quelle longueur de clôture (en m) faut-il pour en faire le tour ?"],["Une voile de bateau a la forme d'un triangle rectangle","Quelle longueur de ruban (en m) faut-il pour border tout son tour ?"],["Un panneau de signalisation a la forme d'un triangle rectangle","Quel est son périmètre (en m) ?"]]);
return Qv(obj+". Son plus grand côté mesure "+M(D(h)+"\\ \\text{m}")+" et l'un de ses angles aigus, "+M("\\alpha")+", vérifie "+M("\\tan\\alpha = \\frac{"+p+"}{"+q+"}")+". "+quoi,v,
M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}")+" et "+M("\\sin^2\\alpha + \\cos^2\\alpha = 1")+" donnent "+M("\\cos\\alpha = \\frac{"+q+"}{"+r+"}")+" et "+M("\\sin\\alpha = \\frac{"+p+"}{"+r+"}")+" (triangle "+p+"–"+q+"–"+r+"). Côtés de l'angle droit : "+M(D(h)+" \\cdot \\frac{"+q+"}{"+r+"} = "+D(ad))+" et "+M(D(h)+" \\cdot \\frac{"+p+"}{"+r+"} = "+D(op))+" ; périmètre "+M(D(h)+" + "+D(ad)+" + "+D(op)+" = "+D(v))+" m.",
{ctx:"tan-perimetre",guide:[GS(M("\\cos\\alpha")+" = ? (fraction)",q/ r,M("\\frac{"+q+"}{"+r+"}")+" (avec "+M("\\sin\\alpha = \\frac{"+p+"}{"+q+"}\\cos\\alpha")+" et "+M("\\sin^2\\alpha + \\cos^2\\alpha = 1")+")."),GS("Côté adjacent à "+M("\\alpha")+" (m) ?",ad,M(D(h)+" \\cdot \\cos\\alpha = "+D(ad))+"."),GS("Côté opposé à "+M("\\alpha")+" (m) ?",op,M(D(h)+" \\cdot \\sin\\alpha = "+D(op))+"."),GS("Périmètre (m) ?",v,M(D(v))+".")],
traps:[TR(ad+op,"Le tour complet compte aussi le plus grand côté."),TR(h+(h*p)/ q+(h*r)/ q,"Le plus grand côté est l'hypoténuse, pas le côté adjacent à "+M("\\alpha")+"."),TR(h+p+q,M(p)+" et "+M(q)+" donnent seulement le rapport des côtés : il faut les longueurs réelles.")]});}return null;};

const tanCompl=()=>{for(let t=0;t<40;t++){const q=ri(3,9),p=ri(1,q-1);if(g2(p,q)!==1||Number.isInteger(Math.sqrt(q*q-p*p)))continue;const r=q*q-p*p;let k=1,m=r;for(let i=2;i*i<=m;i++)while(m%(i*i)===0){m/=i*i;k*=i;}
const g=g2(k,p),kk=k/ g,pp=p/ g,ex=(kk===1?"":kk)+"\\sqrt{"+m+"}",exf=pp===1?ex:"\\frac{"+ex+"}{"+pp+"}",v=Math.sqrt(r)/ p,rp=p===1?"\\sqrt{"+r+"}":"\\frac{\\sqrt{"+r+"}}{"+p+"}",cS="\\frac{"+(k===1?"":k)+"\\sqrt{"+m+"}}{"+q+"}";
return Qv("Dans un triangle rectangle, "+M("\\alpha")+" et "+M("\\beta")+" sont les deux angles aigus, et "+M("\\sin\\alpha = \\frac{"+p+"}{"+q+"}")+". Calcule la valeur exacte de "+M("\\tan\\beta")+".",v,
M("\\cos\\alpha = \\sqrt{1 - \\frac{"+p*p+"}{"+q*q+"}} = \\frac{\\sqrt{"+r+"}}{"+q+"}"+(k>1?" = "+cS:""))+". "+M("\\beta = 90° - \\alpha")+", donc "+M("\\tan\\beta = \\frac{\\sin\\beta}{\\cos\\beta} = \\frac{\\cos\\alpha}{\\sin\\alpha} = "+rp+(rp!==exf?" = "+exf:""))+".",
{ctx:"tan-complement",radical:true,canon:(kk===1?"":kk)+"sqrt("+m+")"+(pp===1?"":"/"+pp),guide:[GSR(M("\\cos\\alpha")+" = ? (valeur exacte)",Math.sqrt(r)/ q,M(cS)+"."),GS(M("\\cos\\beta")+" = ?",p/ q,M("\\cos\\beta = \\sin\\alpha = \\frac{"+p+"}{"+q+"}")+" (angles complémentaires)."),GSR(M("\\tan\\beta")+" = ? (valeur exacte)",v,M(exf)+" ("+M("\\sin\\beta = \\cos\\alpha")+", "+M("\\cos\\beta = \\sin\\alpha")+").")],
traps:[TR(p/ Math.sqrt(r),"C'est "+M("\\tan\\alpha")+" ; pour "+M("\\beta = 90° - \\alpha")+", sinus et cosinus s'échangent."),TR(Math.sqrt(r)/ q,"C'est "+M("\\cos\\alpha")+", c'est-à-dire "+M("\\sin\\beta")+" ; divise encore par "+M("\\cos\\beta")+"."),TR(r/ p,"Prends la racine : "+M("\\cos^2\\alpha = \\frac{"+r+"}{"+q*q+"}")+".")]});}return null;};
add("trigrel",3,O("trigrel",3,"tan-entier-sin","simplifier","tan-entier-cos","complementaire").concat([sommeSinCos,PLN(tanPerim,"trouver "+M("\\cos\\alpha")+" et "+M("\\sin\\alpha")+" avec "+M("\\tan\\alpha")+", puis les côtés, puis le périmètre","multiplier l'hypoténuse par "+M("\\tan\\alpha"),"additionner les nombres de la fraction"),
PLN(tanCompl,"calculer "+M("\\cos\\alpha")+", puis utiliser "+M("\\beta = 90° - \\alpha")+" : "+M("\\tan\\beta = \\frac{\\cos\\alpha}{\\sin\\alpha}"),"calculer "+M("\\tan\\alpha"),"prendre "+M("\\tan\\beta = 1 - \\tan\\alpha"))]));
T12.trigrel=[["sin² + cos² = 1",["decimal","cos-vers-sin","sin-vers-cos","exacte","somme-sin-cos","tan-perimetre"]],["tan = sin / cos (triangle auxiliaire)",["tan-quotient","sin-vers-tan","tan-vers-cos","tan-vers-sin","v27-trig-tri","tan-entier-sin","tan-entier-cos"]],["Angles complémentaires, simplifier",["complement-simple","complement-calc","simplifier","complementaire","tan-complement"]]];
C12L.trigrel=["cos par sin, sin par cos, tan = sin/cos, cos(90° − α)","Valeur exacte, tan par sin, cos et sin par tan, complémentaire","tan entier, simplifier, tan(90° − α), sin + cos connu"];

globalThis.TRIG12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>TRIG12(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};
const getter=(O2,id,v12)=>{if(!O2)return;const d0=Object.getOwnPropertyDescriptor(O2,id),prev=()=>(d0?(d0.get?d0.get.call(O2):d0.value):undefined);
Object.defineProperty(O2,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O2,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined"&&C12L[id])getter(COMPS,id,C12L[id]);}
})();

