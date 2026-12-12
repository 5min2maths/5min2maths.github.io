


REF_FORMES.CO={};
(function(){
const D={MATU:typeof REF_MATU!=="undefined"?REF_MATU:null,FR:typeof REF_FR!=="undefined"?REF_FR:null,CO:typeof REF_CO!=="undefined"?REF_CO:null};
for(const k in REF_FORMES){
const R=D[k];
if(!R)continue;
R.f=R.f||{};
for(const code in REF_FORMES[k])R.f[code]=Object.assign({},R.f[code]||{},REF_FORMES[k][code]);
}


const LIENS={MATU:{"2.GE.03b":["droites"],"2.GE.03c":["droites"],"2.GE.04b":["cercle"],"2.GE.05a":["cercle"],"2.GE.05b":["cercle","cercletan"],"2.AL.01b":["polydiv"],"2.AL.01c":["polydiv"],
"2.AL.01d":["polyfact"],"2.AL.01e":["polyfact"],"2.AL.02b":["fracrat"],"2.AL.02c":["fracrat"],"2.AL.02d":["fracrat"],"2.AL.03a":["eqrat"],"2.AL.03b":["eqrat"],"2.FO.06b":["homog"],
"2.FO.11a":["expo"],"2.FO.10c":["log"],"2.FO.10d":["log"],"2.FO.11b":["log","expo"],"2.GE.02e":["triaire","sinlaw"],
"2.FO.03a":["recip"],"2.FO.03b":["recip"],"2.FO.03c":["recip"],
"2.GE.02a":["sinlaw"],"2.GE.02b":["sinlaw"],"2.GE.02c":["sinlaw"],"2.FO.07a":["trigcercle"],"2.FO.07b":["trigcercle"],"2.FO.07c":["trigcercle"]}};

for(const k in LIENS){const R=D[k];if(!R||!R.q)continue;for(const code in LIENS[k])R.q[code]=LIENS[k][code];}

})();






globalThis.JESAIS=globalThis.JESAIS||{};

