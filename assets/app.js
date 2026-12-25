
const $=id=>document.getElementById(id);
const num=id=>{const e=$(id);return e?parseFloat(e.value)||0:0};
const fmt$=v=>!isFinite(v)?"—":(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{maximumFractionDigits:0});
const fmt$2=v=>!isFinite(v)?"—":(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtN=(v,d=0)=>!isFinite(v)?"—":v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function onInput(fn){document.querySelectorAll("input,select,textarea").forEach(i=>i.addEventListener("input",fn));fn();}
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}

const NAV_CATS=[["finance", "Money"], ["pdf", "PDF & Images"], ["health", "Health"], ["home", "Home & DIY"], ["education", "Education"], ["everyday", "Everyday"], ["dev", "Dev Tools"], ["business", "Business"], ["auto", "Auto"], ["real-estate", "Real Estate"], ["travel", "Travel"], ["pets", "Pets"], ["beauty", "Beauty"], ["food", "Food"], ["sports", "Sports"], ["wedding", "Wedding"], ["parenting", "Parenting"], ["weather", "Weather"], ["electrical", "Electrical"], ["pool", "Pool & Outdoor"], ["jewelry", "Jewelry & Fashion"], ["ecommerce", "E-commerce"], ["career", "HR & Career"], ["tax", "Tax"], ["gifts", "Gifts"], ["holidays", "Holidays"], ["printables", "Printables"], ["moving", "Moving"], ["vision", "Vision"], ["music", "Music"], ["aviation", "Aviation"], ["agriculture", "Agriculture"], ["legal", "Legal"], ["benefits", "Benefits"], ["seo", "SEO"], ["creator", "Creator"], ["math", "Math"], ["science", "Physics & Chemistry"], ["photography", "Photography"], ["insurance", "Insurance"], ["stocks", "Stocks"], ["text", "Language & Text"], ["svg", "SVG & Design"], ["3d-printing", "3D Printing"], ["coffee-brewing", "Coffee & Brewing"], ["fiber-arts", "Fiber Arts"], ["rv", "RV & Van Life"], ["genealogy", "Genealogy & Family History"], ["astronomy", "Astronomy & Space"], ["logistics", "Logistics & Shipping"], ["language-learning", "Language Learning"], ["retail", "Retail Operations"], ["instruments", "Music Instruments"], ["renovation", "Home Renovation"], ["gardening", "Gardening"], ["fishing", "Fishing"], ["drones", "Drones"], ["solar", "Solar"], ["woodworking", "Woodworking"], ["cycling", "Cycling"], ["running", "Running"], ["hiking", "Hiking"], ["swimming", "Swimming"], ["skiing", "Skiing"], ["climbing", "Climbing"], ["golf", "Golf"], ["tennis", "Tennis"], ["yoga", "Yoga"], ["meditation", "Meditation"], ["boating", "Boating"], ["surfing", "Surfing"], ["skateboarding", "Skateboarding"], ["archery", "Archery"], ["snowboarding", "Snowboarding"], ["dance", "Dance"], ["pottery", "Pottery"], ["motorcycling", "Motorcycling"], ["aquarium", "Aquarium"], ["camping", "Camping"], ["birdwatching", "Birdwatching"], ["pickleball", "Pickleball"], ["beekeeping", "Beekeeping"], ["sailing", "Sailing"], ["rowing", "Rowing"], ["badminton", "Badminton"], ["table-tennis", "Table Tennis"], ["volleyball", "Volleyball"], ["basketball", "Basketball"], ["soccer", "Soccer"], ["hockey", "Hockey"]];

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
  // Custom English file-upload button: native input[type=file] label follows
  // the browser UI language (e.g. Chinese), site is English-only.
  document.querySelectorAll('input[type=file]').forEach(function(inp){
    if(inp.dataset.filepick) return;
    var st=getComputedStyle(inp);
    if(st.display==='none' || st.visibility==='hidden') return; // own dropzone UI
    inp.dataset.filepick='1';
    var wrap=document.createElement('span'); wrap.className='filepick';
    var btn=document.createElement('button'); btn.type='button';
    btn.textContent=inp.multiple?'Choose files':'Choose file';
    var name=document.createElement('span'); name.className='fname';
    name.textContent='No file chosen';
    inp.parentNode.insertBefore(wrap,inp);
    wrap.appendChild(btn); wrap.appendChild(name); wrap.appendChild(inp);
    inp.style.display='none';
    btn.addEventListener('click',function(){inp.click();});
    inp.addEventListener('change',function(){
      if(inp.files && inp.files.length===1) name.textContent=inp.files[0].name;
      else if(inp.files && inp.files.length>1) name.textContent=inp.files.length+' files chosen';
      else name.textContent='No file chosen';
    });
  });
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

const NAV_GROUPS=[["Money & Business", ["finance", "business", "tax", "insurance", "stocks", "real-estate", "ecommerce", "retail", "career", "benefits", "legal", "logistics"]], ["Health & Life", ["health", "beauty", "food", "parenting", "pets", "vision", "wedding", "holidays", "gifts", "everyday", "travel"]], ["Home & Outdoors", ["home", "renovation", "moving", "electrical", "pool", "gardening", "agriculture", "fishing", "sports", "rv", "auto", "solar", "woodworking", "cycling", "running", "hiking", "swimming", "skiing", "climbing", "golf", "tennis", "yoga", "meditation", "boating", "surfing", "skateboarding", "archery", "snowboarding", "dance", "motorcycling", "aquarium", "camping", "birdwatching", "pickleball", "beekeeping", "sailing", "rowing", "badminton", "table-tennis", "volleyball", "basketball", "soccer", "hockey"]], ["Creator & Media", ["pdf", "seo", "creator", "photography", "svg", "music", "instruments", "printables", "coffee-brewing"]], ["Tech & Science", ["dev", "math", "science", "3d-printing", "weather", "astronomy", "aviation", "drones"]], ["Learn & More", ["education", "language-learning", "text", "jewelry", "fiber-arts", "genealogy", "pottery"]]];
const NAV_META={"finance": ["Money", "Money", "#10b981", "#059669", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v10M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 3.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5\"/>"], "business": ["Business", "Business", "#8b5cf6", "#7c3aed", "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13h18\"/>"], "tax": ["Tax", "Tax", "#64748b", "#475569", "<path d=\"M6 3h12v18l-2-1.6L14 21l-2-1.6L10 21l-2-1.6L6 21V3z\"/><path d=\"M9 8h6M9 12h6\"/>"], "insurance": ["Insurance", "Insurance", "#0369a1", "#0f766e", "<path d=\"M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z\"/><path d=\"M9 12l2 2 4-4\"/>"], "stocks": ["Stocks", "Stocks & Investing", "#15803d", "#0f766e", "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>"], "real-estate": ["Real Estate", "Real Estate", "#14b8a6", "#0d9488", "<path d=\"M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 10h3a1 1 0 0 1 1 1v10M3 21h18\"/><path d=\"M8 7h3M8 11h3M8 15h3\"/>"], "ecommerce": ["E-commerce", "E-commerce", "#6366f1", "#0ea5e9", "<path d=\"M3 4h2.5l2.4 12.5a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L21 8H6\"/><circle cx=\"10\" cy=\"21\" r=\"1.3\"/><circle cx=\"18\" cy=\"21\" r=\"1.3\"/>"], "retail": ["Retail Operations", "Retail Operations", "#c026d3", "#ea580c", "<path d=\"M4 7l1.5-3h13L20 7\"/><path d=\"M4 7a2.6 2.6 0 0 0 5.2 0A2.6 2.6 0 0 0 14.4 7 2.6 2.6 0 0 0 20 7\"/><path d=\"M5.5 12.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.5\"/><path d=\"M9.5 21v-5h5v5\"/>"], "career": ["HR & Career", "HR & Career", "#0d9488", "#059669", "<circle cx=\"9\" cy=\"8.5\" r=\"3.5\"/><path d=\"M3 20c.8-3.2 3-4.8 6-4.8s5.2 1.6 6 4.8M16 5.6a3.5 3.5 0 0 1 0 5.9M18.5 15.6c1.4.8 2.3 2.2 2.7 4.4\"/>"], "benefits": ["Benefits", "Benefits", "#0891b2", "#155e75", "<path d=\"M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z\"/><path d=\"M9 12l2 2 4-4\"/>"], "legal": ["Legal", "Legal", "#475569", "#1d4ed8", "<path d=\"M12 3v18M6 21h12M12 6H5m7 0h7\"/><path d=\"M5 6l-2.5 6a3.6 3.6 0 0 0 5 0L5 6zM19 6l-2.5 6a3.6 3.6 0 0 0 5 0L19 6z\"/>"], "logistics": ["Logistics & Shipping", "Logistics & Shipping", "#0369a1", "#b45309", "<path d=\"M3 8h11v9H3z\"/><path d=\"M14 11h4l3 3v3h-7z\"/><circle cx=\"7\" cy=\"19\" r=\"1.8\"/><circle cx=\"17\" cy=\"19\" r=\"1.8\"/>"], "health": ["Health", "Health", "#ec4899", "#f43f5e", "<path d=\"M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7z\"/><path d=\"M6.5 12h3l1.5-2.5 2 4 1.5-1.5h3\"/>"], "beauty": ["Beauty", "Beauty", "#f472b6", "#db2777", "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z\"/>"], "food": ["Food", "Food & Cooking", "#f97316", "#dc2626", "<path d=\"M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 12.5V21M17 3c-1.8 1.5-2.5 4-2.5 6.5 0 2 1 3 2.5 3V21\"/>"], "parenting": ["Parenting", "Parenting", "#fbbf24", "#f59e0b", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5h.01M15 9.5h.01\"/>"], "pets": ["Pets", "Pets", "#fb923c", "#ea580c", "<circle cx=\"7\" cy=\"8\" r=\"1.8\"/><circle cx=\"12\" cy=\"5.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"8\" r=\"1.8\"/><path d=\"M12 11c3.2 0 6 2.6 6 5.4 0 2-1.6 3.1-3.6 2.6-1.5-.4-3.3-.4-4.8 0C7.6 19.5 6 18.4 6 16.4 6 13.6 8.8 11 12 11z\"/>"], "vision": ["Vision", "Vision & Eyewear", "#0284c7", "#7c3aed", "<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3.2\"/>"], "wedding": ["Wedding", "Wedding & Events", "#e879f9", "#c026d3", "<circle cx=\"9\" cy=\"15\" r=\"5.5\"/><circle cx=\"15\" cy=\"15\" r=\"5.5\"/><path d=\"M12 4l-2 3h4l-2-3z\"/>"], "holidays": ["Holidays", "Holidays", "#dc2626", "#16a34a", "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"16\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/><path d=\"M12 13l.9 1.9 2.1.3-1.5 1.5.4 2.1L12 17.8l-1.9 1 .4-2.1L9 15.2l2.1-.3L12 13z\"/>"], "gifts": ["Gifts", "Personalized Gifts", "#db2777", "#9333ea", "<rect x=\"4\" y=\"10\" width=\"16\" height=\"4\"/><path d=\"M6 14v7h12v-7M12 10v11M12 10s-4.5.2-4.5-2.2C7.5 5.6 10 5 11 6.5c.8 1.2 1 3.5 1 3.5zm0 0s4.5.2 4.5-2.2C16.5 5.6 14 5 13 6.5c-.8 1.2-1 3.5-1 3.5z\"/>"], "everyday": ["Everyday", "Everyday", "#0ea5e9", "#0284c7", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>"], "travel": ["Travel", "Travel", "#06b6d4", "#0891b2", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5 5-2z\"/>"], "home": ["Home & DIY", "Home & DIY", "#f59e0b", "#d97706", "<path d=\"M4 11l8-7 8 7\"/><path d=\"M6 9.5V20a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9.5\"/><path d=\"M10 21v-6h4v6\"/>"], "renovation": ["Home Renovation", "Home Renovation", "#b45309", "#0f766e", "<path d=\"M4 11l8-7 8 7\"/><path d=\"M6 10v10h12V10\"/><path d=\"M10 20v-6h4v6\"/>"], "moving": ["Moving", "Moving & Renovation", "#b45309", "#92400e", "<path d=\"M3 8l9-4.5L21 8v8l-9 4.5L3 16V8z\"/><path d=\"M3 8l9 4.5L21 8M12 12.5V20.5\"/>"], "electrical": ["Electrical", "Electrical", "#eab308", "#f97316", "<path d=\"M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z\"/>"], "pool": ["Pool & Outdoor", "Pool & Outdoor", "#22d3ee", "#0ea5e9", "<path d=\"M2.5 9c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0 3-1.8 4-1M2.5 15c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0 3-1.8 4-1M2.5 21c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0\"/>"], "gardening": ["Gardening", "Gardening", "#15803d", "#65a30d", "<path d=\"M12 21v-8\"/><path d=\"M12 13c0-4 3-7 8-7 0 5-3 8-8 7z\"/><path d=\"M12 13c0-4-3-7-8-7 0 5 3 8 8 7z\"/>"], "agriculture": ["Agriculture", "Agriculture & Gardening", "#65a30d", "#16a34a", "<path d=\"M12 21v-8\"/><path d=\"M12 13c0-4 3-7 8-7 0 5-3 8-8 7zM12 10C12 6.5 9.5 4 5 4c0 4.5 2.5 7 7 6z\"/>"], "fishing": ["Fishing", "Fishing", "#0369a1", "#0f766e", "<path d=\"M3 12c3-4 7-6 11-6 3 0 5 2 7 6-2 4-4 6-7 6-4 0-8-2-11-6z\"/><circle cx=\"16.5\" cy=\"10.5\" r=\"1\"/><path d=\"M3 12l-1-4M3 12l-1 4\"/>"], "sports": ["Sports", "Sports & Outdoors", "#22c55e", "#16a34a", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M3.5 9h17M3.5 15h17\"/>"], "rv": ["RV & Van Life", "RV & Van Life", "#0e7490", "#b45309", "<path d=\"M3 17V8a2 2 0 0 1 2-2h9l5 5v6\"/><path d=\"M3 17h18\"/><circle cx=\"7.5\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"16.5\" cy=\"17.5\" r=\"1.8\"/><path d=\"M6 10h5v4H6z\"/>"], "auto": ["Auto", "Auto", "#3b82f6", "#2563eb", "<path d=\"M5 16l1.5-6A2 2 0 0 1 8.4 8.5h7.2a2 2 0 0 1 1.9 1.5L19 16\"/><path d=\"M4 16h16v4h-2.5M4 20h2.5M9.5 20h5\"/><circle cx=\"7.5\" cy=\"18\" r=\"1.6\"/><circle cx=\"16.5\" cy=\"18\" r=\"1.6\"/>"], "solar": ["Solar", "Solar", "#d97706", "#f59e0b", "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>"], "woodworking": ["Woodworking", "Woodworking", "#92400e", "#d97706", "<path d=\"M4 20 14 10\"/><path d=\"M14 4l6 6-3 3-6-6z\"/><path d=\"M4 20l-1 1\"/><circle cx=\"17\" cy=\"7\" r=\"1\"/>"], "cycling": ["Cycling", "Cycling", "#0f766e", "#14b8a6", "<circle cx=\"6\" cy=\"17\" r=\"4\"/><circle cx=\"18\" cy=\"17\" r=\"4\"/><path d=\"M6 17 10 8h5l3 9M10 8 8.5 5H6M15 8l-1.5-3H11\"/>"], "running": ["Running", "Running", "#b91c1c", "#ef4444", "<circle cx=\"15\" cy=\"4\" r=\"2\"/><path d=\"M13 8l-3 4 3 3 1 6M10 12l-4 2M13 15l-4 1-2 4M13 8l4 2 3 1\"/>"], "hiking": ["Hiking", "Hiking", "#166534", "#65a30d", "<path d=\"M3 20 9 8l4 6 3-4 5 10z\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/>"], "swimming": ["Swimming", "Swimming", "#0369a1", "#06b6d4", "<circle cx=\"17\" cy=\"6\" r=\"2.2\"/><path d=\"M4 13l6-4 4 3 5-2M3 18c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 6 0M3 21c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 6 0\"/>"], "skiing": ["Skiing", "Skiing", "#075985", "#38bdf8", "<path d=\"M4 20 14 5l6 15M14 5l-2 6M7 14l4 1M3 21h18\"/>"], "climbing": ["Climbing", "Climbing", "#9a3412", "#f59e0b", "<path d=\"M4 20 10 6l3 5 2-3 5 12z\"/><circle cx=\"10\" cy=\"4\" r=\"1.6\"/><path d=\"M10 6v5\"/>"], "golf": ["Golf", "Golf", "#166534", "#4ade80", "<path d=\"M6 21V4\"/><path d=\"M6 4h11l-3 4 3 4H6\"/><ellipse cx=\"15\" cy=\"20\" rx=\"6\" ry=\"1.6\"/>"], "tennis": ["Tennis", "Tennis", "#4d7c0f", "#a3e635", "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M5.5 5.5c3 2.5 3 10.5 0 13\"/><path d=\"M18.5 5.5c-3 2.5-3 10.5 0 13\"/>"], "yoga": ["Yoga", "Yoga", "#6d28d9", "#c084fc", "<path d=\"M12 20c-4 0-7-2.5-8-6 2.5 0 4.5 1 6 2.5C9.5 13 10.5 9 12 6c1.5 3 2.5 7 2 10.5 1.5-1.5 3.5-2.5 6-2.5-1 3.5-4 6-8 6Z\"/>"], "meditation": ["Meditation", "Meditation", "#0f766e", "#5eead4", "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>"], "boating": ["Boating", "Boating", "#0369a1", "#7dd3fc", "<path d=\"M12 3v12M12 5l6 8h-6M12 8L7 15h5M4 18h16l-2.5 3h-11Z\"/>"], "surfing": ["Surfing", "Surfing", "#0e7490", "#67e8f9", "<path d=\"M3 15c3-6 7-9 12-9-1 5-4 9-9 11l-3 0Z\"/><path d=\"M3 19c3-2 6-2 9 0s6 2 9 0\"/>"], "skateboarding": ["Skateboarding", "Skateboarding", "#b45309", "#fcd34d", "<path d=\"M3 14c6 2 12 2 18 0l-1 3H4Z\"/><circle cx=\"8\" cy=\"20\" r=\"1.6\"/><circle cx=\"16\" cy=\"20\" r=\"1.6\"/>"], "archery": ["Archery", "Archery", "#9a3412", "#fdba74", "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 12 20 4\"/><path d=\"M16 4h4v4\"/>"], "snowboarding": ["Snowboarding", "Snowboarding", "#0369a1", "#7dd3fc", "<path d=\"M2 18c7 2 13 2 20-2l-1 3c-6 3-12 3-18 1Z\"/><path d=\"M9 15l2-4M15 15l2-4\"/>"], "dance": ["Dance", "Dance", "#be185d", "#f9a8d4", "<circle cx=\"13\" cy=\"4\" r=\"2\"/><path d=\"M13 7l-3 5 4 3-1 6M10 12l-5 2M14 15l5 3\"/>"], "motorcycling": ["Motorcycling", "Motorcycling", "#0f766e", "#2dd4bf", "<circle cx=\"5\" cy=\"17\" r=\"3.2\"/><circle cx=\"19\" cy=\"17\" r=\"3.2\"/><path d=\"M5 17 10 9h4l5 8M10 9 8 5H5M14 9l-2 8\"/>"], "aquarium": ["Aquarium", "Aquarium", "#0369a1", "#38bdf8", "<path d=\"M3 12c3-4 7-6 11-6 3 0 5 2 7 6-2 4-4 6-7 6-4 0-8-2-11-6Z\"/><circle cx=\"16.5\" cy=\"10.5\" r=\"1\"/><path d=\"M3 12 1.5 8M3 12l-1.5 4\"/>"], "camping": ["Camping", "Camping", "#166534", "#4ade80", "<path d=\"M12 4 3 20h18L12 4Z\"/><path d=\"M12 12 8.5 20h7L12 12Z\"/>"], "birdwatching": ["Birdwatching", "Birdwatching", "#0e7490", "#67e8f9", "<path d=\"M4 16c4-1 7-4 8-9l1-3 2 2c3 0 5 2 5 5-2 0-3 1-3 3 0 4-4 7-8 7H6l-2 2v-7Z\"/><circle cx=\"15\" cy=\"8\" r=\"1\"/>"], "pickleball": ["Pickleball", "Pickleball", "#65a30d", "#bef264", "<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"M14.5 14.5 20 20\"/>"], "beekeeping": ["Beekeeping", "Beekeeping", "#b45309", "#fbbf24", "<path d=\"M12 3l7 4v10l-7 4-7-4V7z\"/><path d=\"M5 11h14M5 15h14\"/>"], "sailing": ["Sailing", "Sailing", "#0369a1", "#38bdf8", "<path d=\"M12 3v13\"/><path d=\"M12 4l6 9h-6z\"/><path d=\"M12 7L7 13h5z\"/><path d=\"M4 19c2-1.5 4-1.5 6 0s4 1.5 6 0 3-1.2 4-.5\"/>"], "rowing": ["Rowing", "Rowing", "#0e7490", "#22d3ee", "<path d=\"M4 18l16-4-3 4H7z\"/><path d=\"M12 14V6\"/><path d=\"M12 9l6-3\"/><path d=\"M12 11l-6-2\"/>"], "badminton": ["Badminton", "Badminton", "#db2777", "#f472b6", "<path d=\"M9 21l3-7\"/><circle cx=\"13\" cy=\"12\" r=\"2\"/><path d=\"M13 10L8 3\"/><path d=\"M14.5 10.5L12 3\"/><path d=\"M15 11l4-6\"/><path d=\"M8 3h8l-1 4H9z\"/>"], "table-tennis": ["Table Tennis", "Table Tennis", "#0369a1", "#38bdf8", "<path d=\"M4 20L14 10\"/><circle cx=\"17\" cy=\"7\" r=\"3.5\"/><path d=\"M3 21h6\"/>"], "volleyball": ["Volleyball", "Volleyball", "#c2410c", "#fb923c", "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M4 9c5 1 11 1 16 0M5 17c4-4 10-6 15-5M9 4c1 5 0 11-3 15\"/>"], "basketball": ["Basketball", "Basketball", "#ea580c", "#fdba74", "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M3.5 12h17M12 3.5v17M6 5.5c3 2 3 11 0 13M18 5.5c-3 2-3 11 0 13\"/>"], "soccer": ["Soccer", "Soccer", "#15803d", "#86efac", "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7l3 2.2-1.1 3.5h-3.8L9 9.2zM12 3.5V7M19.5 8l-4.5 1.2M16.5 19l-2.6-6.3M7.5 19l2.6-6.3M4.5 8L9 9.2\"/>"], "hockey": ["Hockey", "Hockey", "#0369a1", "#7dd3fc", "<path d=\"M6 3v13l8 5\"/><ellipse cx=\"17\" cy=\"19\" rx=\"4\" ry=\"2\"/>"], "pdf": ["PDF & Images", "PDF & Images", "#ef4444", "#f97316", "<path d=\"M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\"/><path d=\"M14 3v5h5M9 17c1.5-2 3-2 4.5 0S16 19 17 17\"/>"], "seo": ["SEO", "SEO & Webmaster", "#4f46e5", "#0891b2", "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.5 15.5L21 21M8 13.5v-3M10.5 13.5v-5M13 13.5V9\"/>"], "creator": ["Creator", "Creator Economy", "#f43f5e", "#8b5cf6", "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M10.5 9.5l5 2.5-5 2.5v-5z\"/>"], "photography": ["Photography", "Photography", "#0f766e", "#b45309", "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8.5 7l1.5-2.5h4L15.5 7\"/><circle cx=\"12\" cy=\"13.5\" r=\"3.5\"/>"], "svg": ["SVG & Design", "SVG & Design", "#7c3aed", "#db2777", "<path d=\"M12 3l7 18-7-4-7 4 7-18z\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>"], "music": ["Music", "Music Production", "#9333ea", "#db2777", "<path d=\"M9 18.5V6l11-2.2V16\"/><circle cx=\"6.2\" cy=\"18.5\" r=\"2.8\"/><circle cx=\"17.2\" cy=\"16\" r=\"2.8\"/>"], "instruments": ["Music Instruments", "Music Instruments", "#b45309", "#7c3aed", "<path d=\"M9 18V5l10-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/>"], "printables": ["Printables", "Printables", "#7c3aed", "#4f46e5", "<path d=\"M7 8V3.5h10V8\"/><rect x=\"4\" y=\"8\" width=\"16\" height=\"8\" rx=\"2\"/><path d=\"M7 13h10v7.5H7z\"/>"], "coffee-brewing": ["Coffee & Brewing", "Coffee & Home Brewing", "#92400e", "#78350f", "<path d=\"M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z\"/><path d=\"M16 10h2a3 3 0 0 1 0 6h-2M8 3c0 1.5-1 2-1 3.5M12 3c0 1.5-1 2-1 3.5\"/>"], "dev": ["Dev Tools", "Dev Tools", "#334155", "#0f766e", "<path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16\"/>"], "math": ["Math", "Math", "#2563eb", "#7c3aed", "<path d=\"M5 4h14M12 4v16M6 20h12\"/>"], "science": ["Physics & Chemistry", "Physics & Chemistry", "#0891b2", "#2563eb", "<circle cx=\"12\" cy=\"12\" r=\"1.6\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.2\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.2\" transform=\"rotate(120 12 12)\"/>"], "3d-printing": ["3D Printing", "3D Printing", "#ea580c", "#b45309", "<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z\"/><path d=\"M12 12l8-4.5M12 12v9M12 12L4 7.5\"/>"], "weather": ["Weather", "Weather & Science", "#38bdf8", "#6366f1", "<circle cx=\"8\" cy=\"8\" r=\"3.2\"/><path d=\"M8 2v1.6M2 8h1.6M3.8 3.8l1.1 1.1M12.2 3.8l-1.1 1.1\"/><path d=\"M10 20h8.5a3.5 3.5 0 0 0 .6-6.95A5 5 0 0 0 9.4 15 3.2 3.2 0 0 0 10 20z\"/>"], "astronomy": ["Astronomy & Space", "Astronomy & Space", "#312e81", "#0891b2", "<circle cx=\"12\" cy=\"12\" r=\"3\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.2\" transform=\"rotate(-20 12 12)\"/><circle cx=\"19.5\" cy=\"6.5\" r=\"1.3\"/>"], "aviation": ["Aviation", "Aviation & Boating", "#2563eb", "#06b6d4", "<path d=\"M21.5 2.5L11 13M21.5 2.5L14.8 21l-3.8-8-8-3.8L21.5 2.5z\"/>"], "drones": ["Drones", "Drones", "#0369a1", "#06b6d4", "<circle cx=\"5\" cy=\"5\" r=\"2.5\"/><circle cx=\"19\" cy=\"5\" r=\"2.5\"/><circle cx=\"5\" cy=\"19\" r=\"2.5\"/><circle cx=\"19\" cy=\"19\" r=\"2.5\"/><path d=\"M6.8 6.8 10 10M17.2 6.8 14 10M6.8 17.2 10 14M17.2 17.2 14 14\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"4\" rx=\"1\"/>"], "education": ["Education", "Education", "#6366f1", "#4f46e5", "<path d=\"M2.5 9L12 4.5 21.5 9 12 13.5 2.5 9z\"/><path d=\"M6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v5\"/>"], "language-learning": ["Language Learning", "Language Learning", "#0d9488", "#2563eb", "<path d=\"M3 4h13v9H8l-5 4z\"/><path d=\"M21 8v9h-6l-3 3v-3\"/>"], "text": ["Language & Text", "Language & Text", "#0e7490", "#7c3aed", "<path d=\"M4 6h16M4 12h16M4 18h10\"/>"], "jewelry": ["Jewelry & Fashion", "Jewelry & Fashion", "#a855f7", "#ec4899", "<path d=\"M7 3h10l4 6-9 12L3 9l4-6z\"/><path d=\"M3 9h18M12 21L8.5 9 12 3l3.5 6L12 21\"/>"], "fiber-arts": ["Fiber Arts", "Fiber Arts & Sewing", "#be185d", "#0f766e", "<circle cx=\"10\" cy=\"14\" r=\"6.5\"/><path d=\"M5 10.5c3 2.5 7 3.5 11 2.5M4.5 15c3.5 2 7.5 2.5 11.5 1M7 8.5c2.5 3.5 6 5.5 10 6M15 9l6-6M18.5 5.5L21 3\"/>"], "genealogy": ["Genealogy & Family History", "Genealogy & Family History", "#15803d", "#a16207", "<path d=\"M12 21v-6\"/><path d=\"M12 15c0-3-2.5-4-5-4H5\"/><path d=\"M12 15c0-3 2.5-4 5-4h2\"/><circle cx=\"12\" cy=\"5\" r=\"2.4\"/><circle cx=\"5\" cy=\"8\" r=\"2\"/><circle cx=\"19\" cy=\"8\" r=\"2\"/><path d=\"M12 7.4V12\"/>"], "pottery": ["Pottery", "Pottery", "#b45309", "#f59e0b", "<path d=\"M8 3h8M9 3c0 3-3 4-3 8a6 6 0 0 0 12 0c0-4-3-5-3-8\"/><path d=\"M6 21h12\"/>"]};

(function(){
  var header=document.querySelector('header.top'); if(!header) return;
  var cur=null;
  var crumb=document.querySelector('.crumb a[href^="/category/"]');
  if(crumb){var m=crumb.getAttribute('href').match(/\/category\/([^.]+)\.html/); if(m) cur=m[1];}
  if(!cur){var m2=location.pathname.match(/^\/category\/([^.]+)\.html/); if(m2) cur=m2[1];}
  // search box
  var sw=document.createElement('div'); sw.className='top-search';
  sw.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8494b3" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
  var inp=document.createElement('input'); inp.type='search'; inp.placeholder='Search tools\u2026';
  inp.setAttribute('aria-label','Search tools'); sw.appendChild(inp);
  var res=document.createElement('div'); res.className='top-results'; sw.appendChild(res);
  header.appendChild(sw);
  var btn=document.createElement('button'); btn.type='button'; btn.className='cat-btn';
  btn.innerHTML='\u2630 Categories'; btn.setAttribute('aria-expanded','false');
  btn.setAttribute('aria-label','Show tool categories'); header.appendChild(btn);
  // mega menu
  var mega=document.createElement('div'); mega.className='mega';
  var grid=document.createElement('div'); grid.className='mega-grid'; mega.appendChild(grid);
  NAV_GROUPS.forEach(function(g){
    var col=document.createElement('div');
    var h=document.createElement('h4'); h.textContent=g[0]; col.appendChild(h);
    g[1].forEach(function(slug){
      var meta=NAV_META[slug]; if(!meta) return;
      var a=document.createElement('a'); a.href='/category/'+slug+'.html';
      if(slug===cur){a.className='active'; a.setAttribute('aria-current','page');}
      var ic=document.createElement('span'); ic.className='ic';
      ic.style.background='linear-gradient(135deg,'+meta[2]+','+meta[3]+')';
      ic.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+meta[4]+'</svg>';
      var nm=document.createElement('span'); nm.textContent=meta[0];
      var cnt=document.createElement('span'); cnt.className='cnt'; cnt.setAttribute('data-cat',meta[1]);
      a.appendChild(ic); a.appendChild(nm); a.appendChild(cnt); col.appendChild(a);
    });
    grid.appendChild(col);
  });
  // Any category not yet assigned to a group (new industries) lands in the last column.
  var grouped={}; NAV_GROUPS.forEach(function(g){g[1].forEach(function(s){grouped[s]=1;});});
  NAV_CATS.forEach(function(c){
    if(grouped[c[0]] || !NAV_META[c[0]]) return;
    var meta=NAV_META[c[0]];
    var a=document.createElement('a'); a.href='/category/'+c[0]+'.html';
    if(c[0]===cur){a.className='active'; a.setAttribute('aria-current','page');}
    var ic=document.createElement('span'); ic.className='ic';
    ic.style.background='linear-gradient(135deg,'+meta[2]+','+meta[3]+')';
    ic.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+meta[4]+'</svg>';
    var nm=document.createElement('span'); nm.textContent=meta[0];
    var cnt=document.createElement('span'); cnt.className='cnt'; cnt.setAttribute('data-cat',meta[1]);
    a.appendChild(ic); a.appendChild(nm); a.appendChild(cnt);
    grid.lastChild.appendChild(a);
  });
  header.appendChild(mega);
  var countsDone=false;
  function fillCounts(){
    if(countsDone || typeof TOOL_INDEX==='undefined' || !TOOL_INDEX.length) return; countsDone=true;
    var counts={};
    TOOL_INDEX.forEach(function(t){counts[t[2]]=(counts[t[2]]||0)+1;});
    mega.querySelectorAll('.cnt').forEach(function(el){
      var n=counts[el.getAttribute('data-cat')];
      el.textContent=n?n.toLocaleString('en-US'):'';
    });
    inp.placeholder='Search '+TOOL_INDEX.length.toLocaleString('en-US')+' free tools\u2026';
  }
  document.addEventListener('DOMContentLoaded',fillCounts);
  document.addEventListener('toolindexready',fillCounts);
  function closeMega(){mega.classList.remove('open'); btn.setAttribute('aria-expanded','false');}
  btn.addEventListener('click',function(e){
    e.stopPropagation(); fillCounts();
    var open=mega.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
  });
  mega.addEventListener('click',function(e){e.stopPropagation();});
  document.addEventListener('click',function(){closeMega(); res.classList.remove('open');});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){closeMega(); res.classList.remove('open');}
  });
  inp.addEventListener('input',function(){
    fillCounts();
    var q=inp.value.trim().toLowerCase();
    if(!q || typeof TOOL_INDEX==='undefined' || !TOOL_INDEX.length){res.classList.remove('open'); res.innerHTML=''; return;}
    var hits=[];
    for(var i=0;i<TOOL_INDEX.length && hits.length<12;i++){
      var t=TOOL_INDEX[i];
      if(t[1].toLowerCase().indexOf(q)>-1 || t[2].toLowerCase().indexOf(q)>-1) hits.push(t);
    }
    res.innerHTML=hits.length?hits.map(function(t){
      return '<a href="/'+t[0]+'"><span>'+t[1]+'</span><small>'+t[2]+'</small></a>';
    }).join(''):'<a href="#" onclick="return false"><span>No tools match</span></a>';
    res.classList.add('open');
  });
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter'){var first=res.querySelector('a[href^="/"]'); if(first) location.href=first.getAttribute('href');}
  });
  sw.addEventListener('click',function(e){e.stopPropagation();});
})();

var TOOL_INDEX=[];
(function(){var n=5,done=0;for(var i=1;i<=n;i++){var s=document.createElement('script');s.src='/assets/tool-index-'+i+'.js';s.async=false;s.onload=s.onerror=function(){if(++done>=n)document.dispatchEvent(new Event('toolindexready'));};document.head.appendChild(s);}})();

function initRelatedTools(){
  var path=location.pathname.replace(/^\//,'');
  var me=null;
  for(var i=0;i<TOOL_INDEX.length;i++){if(TOOL_INDEX[i][0]===path){me=TOOL_INDEX[i];break;}}
  if(!me) return;
  var main=document.querySelector('main'); if(!main) return;
  var same=TOOL_INDEX.filter(function(t){return t[2]===me[2];});
  var pos=same.indexOf(me); if(pos<0||same.length<2) return;
  var picks=[];
  for(var k=1;k<same.length&&picks.length<6;k++) picks.push(same[(pos+k)%same.length]);
  var h=document.createElement('h2'); h.className='sec';
  h.textContent='More in '+me[2]; main.appendChild(h);
  var box=document.createElement('div'); box.className='tools';
  picks.forEach(function(t){
    var a=document.createElement('a'); a.className='tool'; a.href='/'+t[0];
    var tag=document.createElement('span'); tag.className='tag'; tag.textContent=t[2];
    var b=document.createElement('b'); b.textContent=t[1];
    var open=document.createElement('span'); open.className='open'; open.textContent='Open tool \u2192';
    a.appendChild(tag); a.appendChild(document.createElement('br'));
    a.appendChild(b); a.appendChild(open); box.appendChild(a);
  });
  main.appendChild(box);
}
document.addEventListener('toolindexready',initRelatedTools);
