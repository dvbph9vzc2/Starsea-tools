
const $=id=>document.getElementById(id);
const num=id=>{const e=$(id);return e?parseFloat(e.value)||0:0};
const fmt$=v=>(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{maximumFractionDigits:0});
const fmt$2=v=>(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtN=(v,d=0)=>v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function onInput(fn){document.querySelectorAll("input,select").forEach(i=>i.addEventListener("input",fn));fn();}
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}

const NAV_CATS=[["finance", "Money"], ["pdf", "PDF & Images"], ["health", "Health"], ["home", "Home & DIY"], ["education", "Education"], ["everyday", "Everyday"], ["dev", "Dev Tools"], ["business", "Business"], ["auto", "Auto"], ["real-estate", "Real Estate"], ["travel", "Travel"], ["pets", "Pets"], ["beauty", "Beauty"], ["food", "Food"], ["sports", "Sports"], ["wedding", "Wedding"], ["parenting", "Parenting"], ["weather", "Weather"], ["electrical", "Electrical"], ["pool", "Pool & Outdoor"], ["jewelry", "Jewelry & Fashion"], ["ecommerce", "E-commerce"], ["career", "HR & Career"], ["tax", "Tax"], ["gifts", "Gifts"], ["holidays", "Holidays"], ["printables", "Printables"], ["moving", "Moving"], ["vision", "Vision"], ["music", "Music"], ["aviation", "Aviation"], ["agriculture", "Agriculture"], ["legal", "Legal"], ["benefits", "Benefits"], ["seo", "SEO"], ["creator", "Creator"], ["math", "Math"], ["science", "Physics & Chemistry"]];

(function(){
  function links(el, skip){
    if(!el) return;
    NAV_CATS.forEach(function(c){
      if(skip && c[0]===skip) return;
      var a=document.createElement('a');
      a.href='/category/'+c[0]+'.html'; a.textContent=c[1];
      el.appendChild(a);
    });
  }
  links(document.querySelector('[data-nav]'));
  links(document.querySelector('[data-footer-cats]'));
  var other=document.querySelector('[data-other-cats]');
  if(other){
    var skip=other.getAttribute('data-other-cats'), first=true;
    NAV_CATS.forEach(function(c){
      if(c[0]===skip) return;
      if(!first) other.appendChild(document.createTextNode(' \u00b7 '));
      first=false;
      var a=document.createElement('a');
      a.href='/category/'+c[0]+'.html'; a.textContent=c[1];
      other.appendChild(a);
    });
  }
})();
