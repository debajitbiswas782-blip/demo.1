const NUM="919863300843",MSG="Hello Designing Dreams, I am interested in your interior design services. I would like to discuss my project. Please share more details.";
const wa=t=>"https://wa.me/"+NUM+"?text="+encodeURIComponent(t||MSG);
const $=s=>document.querySelector(s);
const IMG={"i1": "images/living-room-tray-ceiling.jpg", "i2": "images/modular-kitchen.jpg", "i3": "images/executive-office.jpg", "i4": "images/living-room-linear-lighting.jpg", "i5": "images/pooja-unit.jpg", "i6": "images/tv-display-wall.jpg"};
$("#wa1").href=wa();$("#wa2").href=wa();$("#yr").textContent=new Date().getFullYear();

const PR=[
["Living Room","i1","Tray ceiling living room","Layered cove lighting, a statement chandelier and a marble-look TV wall with display storage.","Marble-look panels, wood slats, gypsum false ceiling, brass lighting","Deep slate walls with warm light and white trim","50% 60%"],
["Residential","i4","Linear-lit living room","A shaped false ceiling with linear LED lines above a teal sofa set and a panelled feature wall.","Gypsum ceiling, LED profiles, wall moulding, vitrified tiles","Soft white base with jewel-tone seating","50% 50%"],
["Residential","i6","Living area with display wall","A marble-look TV wall flanked by lit glass display units and wood-slat panels.","Marble-look laminate, veneer, glass display units, LED strips","Warm timber against pale stone","50% 50%"],
["Residential","i5","Pooja unit","A wall pooja unit with laser-cut panels, a wood-finish back panel and spot lighting.","Wood-finish laminate, laser-cut white panels, spot lights","Traditional motifs in a clean, modern frame","50% 40%"],
["Kitchen","i2","L-shaped modular kitchen","Glossy blue base units, grey wall cabinets with lit glass shutters and concealed cove lighting.","High-gloss laminate, granite counter, patterned tile dado, LED lighting","Bold colour balanced by white and grey","50% 55%"],
["Office","i3","Executive office","A slatted wood wall, lit shelving and a cove-lit ceiling around a timber and black desk.","Wood slats, veneer, black metal, LED strips","Warm wood with matte black accents","50% 50%",1]];
const cats=["All Projects",...new Set(PR.map(p=>p[0]))];
const flt=$("#flt"),pg=$("#pg");
cats.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",i==0);b.onclick=()=>{flt.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));pg.querySelectorAll(".tile").forEach(t=>t.classList.toggle("h",i>0&&t.dataset.c!=c))};flt.append(b)});
PR.forEach(p=>{const t=document.createElement("button");t.className="tile";t.dataset.c=p[0];t.innerHTML=`<div class="ph"><img src="${IMG[p[1]]}" alt="${p[2]}" loading="lazy" decoding="async" style="object-position:${p[6]}"></div><h3>${p[2]}</h3><span>${p[0]}${p[7]?", concept image":""}</span>`;t.onclick=()=>{$("#dv").innerHTML=`<img src="${IMG[p[1]]}" alt="${p[2]}" style="object-position:${p[6]}">`;$("#dt").textContent=p[2];$("#dc").textContent=p[3];$("#dd").innerHTML=`<dt>Category</dt><dd>${p[0]}</dd><dt>Materials and finishes</dt><dd>${p[4]}</dd><dt>Design inspiration</dt><dd>${p[5]}</dd>`;$("#dn").textContent=p[7]?"Concept image shown for inspiration, not a completed project.":"Project photo supplied by Designing Dreams.";$("#dl").showModal()};pg.append(t)});
$("#dx").onclick=()=>$("#dl").close();$("#dl").onclick=e=>{if(e.target.id=="dl")e.target.close()};
$("#ig").innerHTML=["i1","i4","i2","i5"].map(k=>`<img src="${IMG[k]}" alt="Interior by Designing Dreams" loading="lazy" decoding="async" style="width:100%;aspect-ratio:1;object-fit:cover;display:block">`).join("");

const SV=[
["Home interior design","Complete design for apartments, houses and villas, planned room by room around how you live.","Cohesive look, better use of space, one design direction","Contemporary, classic, minimal"],
["Modular kitchen design","Kitchens built from factory-finished modules with layouts that suit how you cook.","Smart storage, easy cleaning, efficient layout","L-shaped, parallel, island, U-shaped"],
["Bedroom design","Restful bedrooms with wardrobes, headboards and lighting planned together.","Better storage, calmer atmosphere","Panelled headboards, walk-in wardrobes"],
["Living room design","Seating, media, display and lighting arranged for family time and guests.","Comfort, flow, a welcoming first impression","TV units, accent walls, statement lighting"],
["Office interior design","Workspaces planned for focus, collaboration and a professional image.","Productive layouts, durable materials","Open plan, cabins, meeting rooms"],
["Commercial interior design","Shops, showrooms and studios designed to reflect your brand and guide customers through the space.","Brand-led look, practical operations","Reception, display, seating areas"],
["False ceiling design","Gypsum and POP ceilings that hide wiring and add layered lighting.","Concealed services, mood lighting, visual depth","Cove, peripheral, island, designer"],
["Furniture & home decor","Custom furniture, curtains, art and accessories chosen to finish the room.","Pieces that fit your space exactly","Bespoke wood furniture, soft furnishings"],
["Renovation & remodeling","Updating existing homes and offices with new layouts, finishes and fittings.","A fresh look without moving","Wall changes, flooring, bathrooms"],
["3D interior visualization","Realistic 3D views of your design before work starts so you can decide with confidence.","See it first, fewer surprises","Walkthrough images, material options"],
["Turnkey interior solutions","One team handling design, execution and handover.","One point of contact, simpler coordination","Full home or full office"]];
const esc=s=>s.replace(/&/g,"&amp;");
const SI={"Home interior design":"i6","Modular kitchen design":"i2","Living room design":"i1","Office interior design":"i3","False ceiling design":"i4","Furniture & home decor":"i5"};
$("#sv").innerHTML=SV.map(s=>`<details><summary>${esc(s[0])}</summary><div class="body"><div><p>${s[1]}</p>${SI[s[0]]?`<img class="si" src="${IMG[SI[s[0]]]}" alt="${esc(s[0])} example" loading="lazy" decoding="async">`:""}<p style="margin-top:1rem"><a class="btn" href="#contact" data-s="${esc(s[0])}">Discuss this service</a></p></div><ul><li>Benefits: ${s[2]}</li><li>Possibilities: ${s[3]}</li></ul></div></details>`).join("");
$("#sv").onclick=e=>{const a=e.target.closest("[data-s]");if(a)f.service.value=SV.find(s=>esc(s[0])==a.dataset.s)[0]};
$("#ph").innerHTML=[["Functionality","Layouts that make daily routines easier."],["Aesthetics","A clear, consistent visual language."],["Comfort","Spaces that feel good to spend time in."],["Space optimization","Every square foot put to use."],["Material selection","Finishes chosen for look and durability."],["Lighting","Layers of light for every hour."],["Personalized design","Shaped around you, not a template."]].map(x=>`<div class="rv"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("");

const F=[["name","Full name","text",1],["phone","Phone number","tel",1],["email","Email address","email",1],["service","Service required","select",1,SV.map(s=>s[0])],["ptype","Property type","select",1,["Apartment","Independent House","Villa","Office","Commercial Space","Other"]],["size","Property size (sq ft)","text",0],["budget","Estimated budget","select",0,["Not decided yet","Under ₹5 lakh","₹5–10 lakh","₹10–20 lakh","Above ₹20 lakh"]],["date","Preferred consultation date","date",0],["loc","Project location","text",1],["desc","Project description","textarea",0]];
const f=$("#f");
f.innerHTML=F.map(x=>{const w=x[0]=="desc"?" w":"";const id="i_"+x[0];const r=x[3]?" *":"";const c=x[2]=="select"?`<select id="${id}" name="${x[0]}"><option value="">Select</option>${x[4].map(o=>`<option>${esc(o)}</option>`).join("")}</select>`:x[2]=="textarea"?`<textarea id="${id}" name="${x[0]}" rows="4"></textarea>`:`<input id="${id}" name="${x[0]}" type="${x[2]}"${x[2]=="date"?` min="${new Date().toISOString().slice(0,10)}"`:""}>`;return`<div class="f${w}"><label for="${id}">${x[1]}${r}</label>${c}<div class="err" id="e_${x[0]}" aria-live="polite"></div></div>`}).join("")+`<div class="f w"><button class="btn solid" id="sb" type="submit">Send enquiry on WhatsApp</button></div><div id="status" role="status"></div>`;
const V={name:v=>v.trim().length<2&&"Enter your full name.",phone:v=>!/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,""))&&"Enter a valid 10-digit Indian mobile number.",email:v=>!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)&&"Enter a valid email address, like name@example.com.",service:v=>!v&&"Choose a service.",ptype:v=>!v&&"Choose a property type.",loc:v=>v.trim().length<2&&"Enter the project location."};
f.onsubmit=ev=>{ev.preventDefault();let bad=null;for(const k in V){const el=f[k],m=V[k](el.value);$("#e_"+k).textContent=m||"";el.setAttribute("aria-invalid",!!m);if(m&&!bad)bad=el}
const st=$("#status");if(bad){bad.focus();st.style.display="block";st.textContent="Please fix the highlighted fields.";return}
const g=n=>f[n].value.trim()||"Not specified";const t=`Hello Designing Dreams, I would like a consultation.\nName: ${g("name")}\nPhone: ${g("phone")}\nEmail: ${g("email")}\nService: ${g("service")}\nProperty: ${g("ptype")}, ${g("size")}\nBudget: ${g("budget")}\nPreferred date: ${g("date")}\nLocation: ${g("loc")}\nDetails: ${g("desc")}`;
const b=$("#sb");b.disabled=true;b.textContent="Opening WhatsApp…";
const w=window.open(wa(t),"_blank","noopener");
setTimeout(()=>{b.disabled=false;b.textContent="Send enquiry on WhatsApp";st.style.display="block";st.innerHTML=w?"WhatsApp has opened with your details. Press send there to deliver your enquiry.":`Your browser blocked the new tab. <a href="${wa(t)}" target="_blank" rel="noopener">Open WhatsApp</a> to send your enquiry.`},600)};
f.addEventListener("input",e=>{const k=e.target.name;if(V[k]&&!V[k](e.target.value)){$("#e_"+k).textContent="";e.target.setAttribute("aria-invalid","false")}});

(function(){const s=$("#scene");s.src=IMG.i6;
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){addEventListener("pointermove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;s.style.transform=`translate(${-x*24}px,${-y*14}px)`});addEventListener("scroll",()=>{if(scrollY<innerHeight)s.style.marginTop=(scrollY*.25)+"px"},{passive:true})}})();

const nav=$("#nav"),lk=$("#lk"),bg=$("#bg");
const sc=()=>nav.classList.toggle("s",scrollY>60);sc();addEventListener("scroll",sc,{passive:true});
bg.onclick=()=>{const o=lk.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"Close":"Menu";document.body.style.overflow=o?"hidden":""};
lk.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{lk.classList.remove("open");bg.textContent="Menu";bg.setAttribute("aria-expanded",false);document.body.style.overflow=""}));
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&lk.classList.contains("open"))bg.click()});
const secs=[...document.querySelectorAll("section[id]")],ls=[...lk.querySelectorAll("a:not(.btn)")];
addEventListener("scroll",()=>{let c="top";secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)c=s.id});ls.forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+c))},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
