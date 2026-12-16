

function nbT(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,"'");}
for(const[id,fns]of Object.entries(DEFIS)){
if(typeof GEN==="undefined"||!GEN[id])continue;
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=fns;
}

