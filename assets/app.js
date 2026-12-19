
const $=id=>document.getElementById(id);
const num=id=>{const e=$(id);return e?parseFloat(e.value)||0:0};
const fmt$=v=>(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{maximumFractionDigits:0});
const fmt$2=v=>(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtN=(v,d=0)=>v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function onInput(fn){document.querySelectorAll("input,select").forEach(i=>i.addEventListener("input",fn));fn();}
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
