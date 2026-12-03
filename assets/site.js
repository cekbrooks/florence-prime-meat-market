(function(){
// Hours from Google Business listing (Dec 2026). 0=Sun
var HOURS={0:null,1:null,2:[9.5,16],3:[9.5,16],4:[8.5,17.5],5:[10.5,17.5],6:[9,17]};
var DAYN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var DAYF=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function fmtH(h){var hh=Math.floor(h),m=Math.round((h-hh)*60);var ap=hh>=12?"pm":"am";var d=hh%12||12;return d+(m?":"+String(m).padStart(2,"0"):"")+ap;}
function hrs(d){return HOURS[d]?fmtH(HOURS[d][0])+" to "+fmtH(HOURS[d][1]):"Closed";}
var now=new Date(), today=now.getDay();
var days=document.getElementById("days"), table=document.getElementById("hourTable");
[1,2,3,4,5,6,0].forEach(function(d){if(!days&&!table)return;
  var el=document.createElement("div"); if(d===today)el.className="today";
  el.innerHTML="<b>"+DAYN[d]+"</b>"+(HOURS[d]?fmtH(HOURS[d][0])+"<br>"+fmtH(HOURS[d][1]):"Closed");
  if(days)days.appendChild(el);
  var tr=document.createElement("tr"); if(d===today)tr.className="today";
  tr.innerHTML="<td>"+DAYF[d]+"</td><td>"+hrs(d)+"</td>"; if(table)table.appendChild(tr);
});
(function(){var h=now.getHours()+now.getMinutes()/60,t=HOURS[today],st=document.getElementById("status");if(!st)return;
  var open=t&&h>=t[0]&&h<t[1]; st.querySelector("span").textContent=open?"Open until "+fmtH(t[1]):"Closed now"; if(!open)st.classList.add("closed");})();

// Catalog (no prices, no ordering)
var P=[
 {cat:"Beef",name:"Newport Steak",desc:"Our house original from the bottom sirloin. Big flavor, real tenderness.",badge:"House original"},
 {cat:"Beef",name:"Dry-Aged Rib Steak",desc:"Bone-in, aged in house for about 30 days."},
 {cat:"Beef",name:"Prime Strip Steak",desc:"Boneless New York strip, trimmed to order."},
 {cat:"Beef",name:"Porterhouse",desc:"Strip and filet on the bone. Made for two."},
 {cat:"Beef",name:"Skirt Steak",desc:"Outside skirt, cleaned. Fast and hot on the grill."},
 {cat:"Beef",name:"Ground Chuck",desc:"Ground fresh at the counter. 80/20."},
 {cat:"Lamb",name:"Rack of Lamb",desc:"Frenched 8-bone rack, cap trimmed."},
 {cat:"Lamb",name:"Lamb Loin Chops",desc:"Thick-cut little porterhouses."},
 {cat:"Lamb",name:"Leg of Lamb",desc:"Bone-in, or boned and tied."},
 {cat:"Pork",name:"Pork Rib Chops",desc:"Bone-in, cut thick so they stay juicy."},
 {cat:"Pork",name:"Slab Bacon",desc:"Smoked slab, sliced to your thickness."},
 {cat:"Sausage",name:"House Italian Sausage",desc:"Sweet or hot, made here."},
 {cat:"Poultry",name:"Whole Chicken",desc:"Air-chilled. Left whole, spatchcocked or cut in 8."},
 {cat:"Poultry",name:"Chicken Cutlets",desc:"Breast, pounded thin on request."}
];
var H=[
 {cat:"Holiday",name:"Fresh Turkey",desc:"Never frozen.",note:"12 to 14 lb · 16 to 18 lb · 20 to 22 lb"},
 {cat:"Holiday",name:"Standing Rib Roast",desc:"Prime, chine removed and tied. About 2 people per rib.",note:"2, 3 or 4 ribs"},
 {cat:"Holiday",name:"Crown Roast of Pork",desc:"Tied and frenched. A centerpiece for 10 to 12.",note:"12 ribs"}
];
function card(p){
  return '<article class="tagcard">'+(p.badge?'<span class="badge">'+p.badge+'</span>':'')+
    '<div class="cat">'+p.cat+'</div><h3>'+p.name+'</h3><p>'+p.desc+'</p>'+
    (p.note?'<p class="fine">'+p.note+'</p>':'')+'</article>';
}
var grid=document.getElementById("grid"), filters=document.getElementById("filters");
var cats=["All","Beef","Lamb","Pork","Poultry","Sausage"], cur="All";
function renderGrid(){grid.innerHTML=P.filter(function(p){return cur==="All"||p.cat===cur;}).map(card).join("");}
if(grid){filters.innerHTML=cats.map(function(c){return '<button class="chip" type="button" aria-pressed="'+(c===cur)+'" data-cat="'+c+'">'+c+'</button>';}).join("");
filters.addEventListener("click",function(e){var b=e.target.closest("[data-cat]");if(!b)return;cur=b.dataset.cat;
  filters.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===b);});renderGrid();});
renderGrid();}
var hg=document.getElementById("holidayGrid");if(hg){hg.innerHTML=H.map(card).join("");hg.style.gridTemplateColumns="repeat(auto-fill,minmax(220px,1fr))";}
function v(id){var e=document.getElementById(id);return e?e.value.trim():"";}

// Mobile menu
var mb=document.getElementById("menuBtn"),mn=document.getElementById("mobileNav");
mb.onclick=function(){var o=mn.hidden;mn.hidden=!o;mb.setAttribute("aria-expanded",o);};
mn.addEventListener("click",function(e){if(e.target.closest("a")){mn.hidden=true;mb.setAttribute("aria-expanded","false");}});

// Forms (Netlify Forms)
function hook(id,req,errId,okId){var f=document.getElementById(id);if(!f)return;f.addEventListener("submit",function(e){e.preventDefault();var er=document.getElementById(errId);
  var miss=req.some(function(r){return !v(r);}), em=f.querySelector("input[type=email]");
  if(miss||(em&&!/.+@.+\..+/.test(em.value.trim()))){er.textContent="Please fill in the required fields with a valid email.";er.hidden=false;return;}
  er.hidden=true;var btn=f.querySelector("button[type=submit]");btn.disabled=true;
  fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()})
  .then(function(r){if(!r.ok)throw 0;f.hidden=true;document.getElementById(okId).hidden=false;})
  .catch(function(){btn.disabled=false;er.textContent="Something went wrong. Please call the shop on 212-242-6531.";er.hidden=false;});});}
hook("tradeForm",["tName","tBiz","tEmail"],"tErr","tOk");
hook("contactForm",["cfName","cfEmail","cfMsg"],"cfErr","cfOk");

})();
