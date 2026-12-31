(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var E=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var lt=[{id:83,service:"netflix",title:"نتفلكس",type:"ملف خاص",duration:"شهر",order:1},{id:118,service:"netflix",title:"نتفلكس",type:"ملف مشترك",duration:"شهر",order:2},{id:84,service:"shahid",title:"شاهد VIP",type:"ملف خاص",duration:"شهر",order:3},{id:119,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"شهر",order:4},{id:120,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"3 أشهر",order:5},{id:121,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"سنة",order:6},{id:87,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"شهر",order:7},{id:122,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"6 أشهر",order:8},{id:123,service:"osn",title:"أوسن بلس",type:"على إيميلك",duration:"6 أشهر",order:9},{id:85,service:"disney",title:"ديزني بلس",type:"ملف خاص",duration:"شهر",order:10},{id:86,service:"prime",title:"برايم فيديو",type:"ملف خاص",duration:"شهر",order:11},{id:124,service:"prime",title:"برايم فيديو",type:"حساب كامل",duration:"شهر",order:12},{id:125,service:"youtube",title:"يوتيوب بريميوم",type:"على إيميلك",duration:"شهر",order:13}],et={83:{"شهر · ملف خاص":83,"شهر · ملف مشترك":118},84:{"شهر VIP · ملف خاص":84,"شهر · على إيميلك":119,"3 أشهر · على إيميلك":120,"سنة · على إيميلك":121},86:{"شهر · ملف خاص":86,"شهر · حساب كامل":124},87:{"شهر · ملف خاص":87,"6 أشهر · ملف خاص":122,"6 أشهر · على إيميلك":123}};var B=t=>et[t?.id]&&Array.isArray(t.options)?t.options.find(e=>e?.name==="اختر اشتراكك"&&Array.isArray(e.values)&&e.values.length)?.values:void 0,nt=(t,e)=>Object.hasOwn(et[t]||{},e)?et[t][e]:null,$t=t=>Object.keys(et).find(e=>e!=t&&Object.values(et[e]).includes(+t)),zt=t=>t.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:2})+" ريال";var ue={netflix:"نتفلكس",shahid:"شاهد",osn:"أوسن",disney:"ديزني",prime:"برايم",youtube:"يوتيوب"},he=t=>t?'<span class="wm-options">'+(t.tags||[t.duration,t.type]).map(e=>"<bdi>"+e+"</bdi>").join("")+"</span>":"",ot=t=>t.tags?t.title:[t.title,t.duration,t.type].join(" · "),bt=t=>t&&t.is_active!==0&&t.is_active!==!1&&t.is_active!=="0"&&(!t.status||t.status==="active")&&!t.hidden&&!t.is_hidden&&t.visible!==!1,$=t=>typeof t?.slug=="string"&&t.slug&&!/[/?#\\]/.test(t.slug)&&!/^\.{1,2}$/.test(t.slug)?"/p/"+encodeURIComponent(t.slug):"",It=null,Gt=null;function Jt(t){Gt=t,It=new Map(t.filter(bt).map(e=>[+e.id,e]))}function we(){It=Gt=null}var ge=()=>Gt,_=t=>It?.get(+t),fe=t=>t&&lt.find(e=>e.id&&+e.id==+t);function q(t){let e=fe(t),o=B(_(t));if(!e||!o)return e;let r=o.filter(c=>c.available!==!1).map(c=>fe(nt(t,c.label))).filter(Boolean),s=c=>[...new Set(r.map(m=>m[c]))],n=s("type"),a=s("duration"),i=a.length>1?a:n;return{...e,title:e.title.replace(" VIP",""),tags:i,variants:r}}var mt=t=>!!B(_($t(t))),Y=t=>t.tags&&no.includes(t.id)?"service-"+t.id:t.id,no=[83,84,86,87],rt=t=>t?.tags?"من ":"",dt=t=>It&&(!_(t)||mt(t));function be(t,e){let o=e===null?null:t.querySelector(".wm-opening-films + .store-page-slot .store-products-grid");for(let l of t.querySelectorAll(".wm-services"))l.nextElementSibling!==o&&l.remove();for(let l of t.querySelectorAll(".wm-film-grid"))if(l!==o){l.classList.remove("wm-film-grid");for(let u of l.children)u.style.removeProperty("order"),delete u.dataset.wmSpan,delete u.dataset.wmFiltered,delete u.dataset.wmPair,delete u.dataset.wmWide}if(!o)return;let r=[...o.children].filter(l=>l.matches(".store-product-card")&&!l.hasAttribute("data-wm-missing")),s=l=>q(l.querySelector("[data-companion-id]")?.dataset.companionId||l.querySelector(".store-product-card__title")?.pathname?.match(/-(\d+)$/)?.[1]),n=Object.keys(ue).filter(l=>r.some(u=>s(u)?.service===l));if(!n.length){o.previousElementSibling?.matches(".wm-services")&&o.previousElementSibling.remove();return}let a=n.some(l=>r.filter(u=>s(u)?.service===l).length>1),i=a&&n.find(l=>location.hash==="#"+l)||"all",c=o.previousElementSibling;if(!a)c?.matches(".wm-services")&&c.remove();else{c?.matches(".wm-services")||(c=document.createElement("nav"),c.className="wm-services",c.setAttribute("aria-label","تصفية حسب الخدمة"),o.before(c)),c.dataset.keys!==n.join()&&(c.dataset.keys=n.join(),c.innerHTML=["all",...n].map(l=>'<a href="#'+l+'">'+(ue[l]||"الكل")+"</a>").join(""));for(let l of c.children){let u=l.hash==="#"+i;l.getAttribute("aria-current")!==String(u)&&(l.setAttribute("aria-current",u),u&&(c.scrollLeft+=l.getBoundingClientRect().left+l.offsetWidth/2-c.getBoundingClientRect().left-c.clientWidth/2))}}o.classList.add("wm-film-grid");let p=r.sort((l,u)=>(s(l)?.order||99)-(s(u)?.order||99)).filter((l,u)=>{l.style.order=u;let h=i!=="all"&&s(l)?.service!==i;return l.toggleAttribute("data-wm-filtered",h),!h}),d=p.length;p.forEach((l,u)=>{l.dataset.wmSpan=d%3===1&&u===d-1?"1":"3",l.toggleAttribute("data-wm-pair",d%3===2&&u===d-2),l.toggleAttribute("data-wm-wide",d%2===1&&u===d-1)})}var xe=[["ضمان ذهبي على كل منتجاتنا","ضمانك يوم بيوم طول مدة اشتراكك"],["سهرتك تبدأ من ومض","أفلام ومسلسلات","ألعاب إكس بوكس وستيم","ذكاء اصطناعي"],["فريقنا قريب منك","متجر سعودي","تسليم سريع على واتسابك","معك قبل الطلب وبعده","ادفع بمدى أو Apple Pay أو فيزا أو ماستركارد"]];function ye(t,e){let o=["#wm-picks","#wm-categories",e],r=["مختارات ومض","تصفّح الأقسام","كلّمنا على واتساب"],s=xe.map(([a,...i],c)=>{let m=c?"data-src":"src",p=c+1;return`<a class="wm-chapter" draggable="false" href="${o[c]}" aria-label="${a}، ${i.join("، ")}. ${r[c]}" ${c?'aria-hidden="true" tabindex="-1"':""}>
  <picture><source media="(max-width:767px)" ${m}set="${t}pan-phone-${p}.avif"><img ${m}="${t}pan-desktop-${p}.avif" ${c?'loading="lazy"':'fetchpriority="auto"'} width="2240" height="896" draggable="false" alt=""></picture>
  <span class="wm-points" aria-hidden="true">${i.map(d=>"<span>"+d.replace("Apple Pay",'<bdi dir="ltr">Apple Pay</bdi>')+"</span>").join("")}</span></a>`}).join(""),n=(a,i)=>`<button type="button" class="wm-nudge" data-shift="${a}" aria-label="${i}"><svg viewBox="0 0 24 40" width="18" height="30" aria-hidden="true"><path d="M21 2L3 20l18 18" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>`;return`<section class="wm-panorama" aria-label="اكتشف ومض" aria-roledescription="عارض شرائح">
 <div class="wm-window"><div class="wm-take">${s}</div>
 ${n(1,"الشريحة التالية")}${n(-1,"الشريحة السابقة")}</div>
 <div class="wm-marks">${xe.map(([a],i)=>`<button type="button" data-index="${i}" aria-label="عرض ${a}" aria-current="${!i}"></button>`).join("")}</div>
 </section>`}function ve(t,e,o){let r=t.querySelector(".wm-panorama"),s=r.querySelector(".wm-window"),n=s.firstElementChild,a=document.createElement("style");a.textContent=e,r.prepend(a);let i=[...n.children],c=[...r.querySelectorAll("[data-index]")],m=matchMedia("(prefers-reduced-motion: reduce)"),p=w=>(w%3+3)%3,d=(w,T,F,M)=>w.addEventListener(T,F,{signal:o,...M}),l=1,u=0,h=0,g=0,x=0,f=0,k=!1,y=!1,b,v=!1;function L(w){u=w;let T=Math.round(u*l);i.forEach((F,M)=>{let Zt=T-M*l+Math.round((M-u)/3)*3*l;F.style.transform="translate3d("+Zt+"px,0,0)"})}function S(){let w=window.innerWidth;l=Math.round(w<768?w*.88:Math.min(1500,w*.82)),n.style.width=l+"px",L(u)}let K=new ResizeObserver(S);K.observe(s),d(window,"resize",S),S();function pt(w){u=h=g=p(w);let T=i.includes(document.activeElement);L(u),c.forEach((F,M)=>{F.setAttribute("aria-current",String(M===g)),i[M].tabIndex=M===g?0:-1,M===g?i[M].removeAttribute("aria-hidden"):i[M].setAttribute("aria-hidden","true")}),T&&i[g].focus({preventScroll:!0})}function C(w,T=!1){cancelAnimationFrame(x),h=w;let F=u,M=performance.now(),Zt=T?1050:Math.min(560,260+Math.abs(w-F)*300);if(m.matches||F===w)return pt(w);function de(ro){let it=Math.min(1,Math.max(0,(ro-M)/Zt));if(it===1){pt(w);return}let ao=T?it*it*it*(10+it*(6*it-15)):1-(1-it)**3;L(F+(w-F)*ao),x=requestAnimationFrame(de)}x=requestAnimationFrame(de)}function P(w){C(h+w)}function j(){clearTimeout(f),!(!k||document.hidden||y||m.matches)&&(f=setTimeout(()=>{P(1),j()},7e3))}function D(){y=!0,clearTimeout(f)}let gt=new IntersectionObserver(([w])=>{k=w.isIntersecting&&w.intersectionRatio>=.25,j()},{threshold:[0,.25]});gt.observe(s),d(document,"visibilitychange",j),d(m,"change",()=>{m.matches&&(cancelAnimationFrame(x),pt(h)),j()}),d(r,"focusin",D),d(r,"pointerdown",()=>{D(),v=!1}),d(r,"keydown",w=>{D(),!(w.altKey||w.ctrlKey||w.metaKey||b)&&(w.key==="ArrowLeft"||w.key==="ArrowRight")&&(w.preventDefault(),P(w.key==="ArrowLeft"?1:-1))}),d(r,"click",w=>{if(v&&w.detail){w.preventDefault(),w.stopImmediatePropagation(),v=!1;return}let T=w.target.closest("button");T&&(D(),T.dataset.shift?P(+T.dataset.shift):C(h+p(+T.dataset.index-h+1)-1))},{capture:!0}),d(s,"dragstart",w=>w.preventDefault()),d(s,"pointerdown",w=>{!w.isPrimary||w.button!==0||w.target.closest("button")||(v=!1,cancelAnimationFrame(x),b={id:w.pointerId,start:u,x:w.clientX,y:w.clientY,last:w.clientX,time:w.timeStamp,v:0})}),d(window,"pointermove",w=>{if(w.pointerId!==b?.id)return;let T=w.clientX-b.x,F=w.clientY-b.y;if(!b.lock){if(Math.max(Math.abs(T),Math.abs(F))<5)return;if(v=!0,Math.abs(F)>Math.abs(T)){b=null,C(Math.round(u));return}b.lock=!0,s.setPointerCapture(w.pointerId),s.dataset.dragging=""}let M=w.timeStamp-b.time;M>0&&(b.v=.34*b.v+.66*(w.clientX-b.last)/M),b.time=w.timeStamp,b.last=w.clientX,L(b.start+T/l)},{passive:!0});function me(w){if(w.pointerId!==b?.id)return;let T=w.type==="pointerup"&&w.timeStamp-b.time<90?Math.min(.32,Math.max(-.32,b.v*150/l)):0;delete s.dataset.dragging,b=null,C(Math.round(u+T))}d(window,"pointerup",me),d(window,"pointercancel",me),o.addEventListener("abort",()=>{D(),cancelAnimationFrame(x),gt.disconnect(),K.disconnect()},{once:!0})}var Xt=`<button type="button" class="wm-music" aria-pressed="false" aria-label="الموسيقى"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
<circle cx="20" cy="20" r="18.5" stroke="#ccc" fill="#101014"/>
<circle class="wm-groove" cx="20" cy="20" r="15.5" fill="none" stroke="#929298" stroke-width="2" stroke-dasharray="22 27"/>
<circle class="wm-label" cx="20" cy="20" r="12.5" fill="white"/>
<path fill="black" d="M14 16h2v8h-2zM19 12h2v16h-2zM24 15h2v10h-2z"/>
<path fill="black" d="M11 18h3l5-4v12l-5-4h-3Z M21 18l1-1 2.5 2.2L27 17l1 1-2.4 2.4L28 23l-1 1-2.5-2.4L22 24l-1-1 2.4-2.6Z"/>
</svg><b>الموسيقى</b></button>`,xt=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],jt=[83,89,96,95,88,85,92,97],so={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},N=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${so[t]}"/></svg>`,ft='<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22l1.45-5A10.25 10.25 0 1 1 7 20.55Zm2.65-2.65 2.63-.72.36.21a8.3 8.3 0 1 0-2.49-2.5l.2.36Z" fill-rule="evenodd"/><path d="M8.3 6.6c.55 0 .8.04 1 .54l1.05 2.5c.16.42-.21.85-.84 1.6-.22.26-.12.5.03.72a8.7 8.7 0 0 0 3.92 3.38c.36.14.55.06.77-.19l1.07-1.31c.18-.2.41-.27.73-.13l2.55 1.23c.38.19.23 1.36-.13 1.95-.5.84-1.97 1.49-3.27 1.15-4.07-1.06-7.28-4.2-8.48-7.36-.72-1.87.49-4.08 1.6-4.08Z"/></svg>',ut="https://wa.me/966543788610",Z={83:"نتفلكس",84:"شاهد VIP",85:"ديزني بلس",86:"برايم فيديو",87:"أوسن بلس",88:"إي إيه سبورتس إف سي 27",89:"جراند ثفت أوتو 6",90:"كول أوف ديوتي: مودرن وورفير 4",91:"فورزا هورايزن 6",92:"آرك رايدرز",93:"سبليت فيكشن",94:"ريزدنت إيفل ريكويم",95:"هولو نايت: سيلكسونغ",96:"اشتراك شات جي بي تي بلس",97:"اشتراك جوجل جيميناي"};function G(t){return/\bxbox\b|إكس بوكس|اكس بوكس/i.test(t)?"xbox":/\bsteam\b|ستيم/i.test(t)?"steam":""}var Nt=t=>t==="steam"?"ستيم":t==="xbox"?"إكس بوكس":"",V=t=>t.toLocaleString("ar-SA-u-nu-arab",{maximumFractionDigits:2})+" ريال";function _e(t,e,o=""){let r=p=>t+p,s=`<img width="88" height="60" src="${r("wordmark.svg")}" alt="ومض">`,n=(p,d)=>`<img loading="lazy" class="wm-shard wm-${d}" src="${r("s"+p+".avif")}" alt="" width="192" height="192">`,a=(p,d,l,u="",h=!0,g=650)=>{let x=h&&l!=="wm-subject"?"data-src":"src";return`<picture class="${l}"><source media="(max-width:${g}px)" ${x}set="${t+p}.avif"><img ${x}="${t+d}.avif" alt="${u}" ${h?'loading="lazy"':'fetchpriority="high"'}>${l==="wm-cast"?"<i></i>":""}</picture>`},i=xt.map(([p,d,l,u,h,g])=>`<a class="wm-card wm-${p}" href="${o}/category/${u}${p==="steam"||p==="xbox"?"#"+p:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${a(p==="films"?"filmcard320":p+"320",p==="films"?"filmcard576":p+"576","wm-subject")}${n(h,"red")}${n(g,"metal")}
 <span class="wm-copy"><b>${d}</b><span>${l}</span></span>
 <span class="wm-shop">تسوّق الآن ${N("cart")}</span></a>`).join(""),c=jt.map(p=>{let d=e.find(h=>h.larmId===p),l=o+d.url,u=Z[p]||d.title;return`<article class="wm-product" data-wm-id="${p}" ${o?"":"hidden"}><a class="wm-picture" ${o?'href="'+l+'#wm-buy" aria-label="'+u+'"':""}>${a(p+"-400",p+"-640","wm-cover")}<span class="wm-shop" aria-hidden="true">تسوّق الآن${N("cart")}</span></a></article>`}).join(""),m=(p,d)=>`<h2 class="wm-title"><small>${p}</small><strong>${d}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${N("menu")}</button><button aria-label="البحث" data-open="search">${N("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${s}</a>
 <div><a aria-label="السلة" href="${o}/cart">${N("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${o}/orders">${N("user")}</a>
 ${Xt}</div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 <picture class="wm-scene"><source media="(max-width:650px)" srcset="${t}ensemble-m.avif"><source media="(max-width:1120px)" srcset="${t}ensemble-t.avif"><img src="${t}ensemble.avif" alt="" fetchpriority="high"></picture>
 <div class="wm-stage">

 <h1 class="wm-sign">${a("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل المتعة في مكان واحد</p><a href="#wm-categories">تسوّق الآن ${N("arrow")}</a></div>
 </div></section>
 ${ye(t,ut)}
 <section class="wm-rooms wm-wrap" id="wm-categories">${m("تصفّح","الأقسام")}<div class="wm-grid">${i}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${a("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${n(4,"near")}${n(7,"far")}
 <a class="wm-film-line" ${o?'href="'+o+e.find(p=>p.larmId===89).url+'"':"hidden"}>إلى شوارع فايس سيتي ${N("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${m("مختارات","ومض")}<div class="wm-list">${c}</div>
 </section>
 <section class="wm-support wm-wrap"><span class="wm-help">${a("support-phone","support-figure","wm-ad","",!0,760)}${n(4,"ruby")}${n(7,"silver")}</span>
 <div><h2>معك قبل الطلب وبعده</h2><p>محتار وش تختار، أو واجهك شي في طلبك؟ راسلنا في أي وقت، ونبقى معك خطوة بخطوة لين تضبط أمورك.</p><a href="${ut}">${ft} كلّمنا على واتساب</a></div></section>
 </main>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${N("close")}</button></div><div class="wm-body"></div></dialog>`}function co(t){let e=t?.textContent.trim().replace(/[٠-٩]/g,o=>"٠١٢٣٤٥٦٧٨٩".indexOf(o)).replace(/[٬,]/g,"").replace("٫",".");return/^\d+(\.\d{1,2})?$/.test(e)?V(Number(e)):""}function yt(t,e,o,r,s){let n=e.split("#")[0]+"#wm-buy";t.getAttribute("href")!==n&&t.setAttribute("href",n),t.classList.contains("wm-picture")||t.classList.add("wm-picture"),t.toggleAttribute("data-wm-out",!!s);let a=[o,r,s?"نفد المخزون":"تسوّق الآن"].filter(Boolean).join(" — ");t.getAttribute("aria-label")!==a&&t.setAttribute("aria-label",a);let i=t.querySelector(".wm-shop");i||(i=document.createElement("span"),i.className="wm-shop",i.setAttribute("aria-hidden","true"),t.append(i));let c=s?"نفد المخزون":"تسوّق الآن";i.textContent!==c&&(i.innerHTML=c+(s?"":N("cart")))}var vt=t=>t?.soldOut||t?.unlimitedStock===!1&&t.stock!=null&&t.stock<=0;function ke(t){for(let e of t.querySelectorAll(".store-page-slot :is(.store-product-card,.related-products__card,.cart-upsell article)")){if(e.closest(".wm-complete,.wm-hits,.store-search-dialog"))continue;let o=e.querySelector(".store-product-card__media")||e,r=o.querySelector("a[href]:has(img)");if(!r||r.origin!==location.origin||!/^\/(p|product)\//.test(r.pathname))continue;let s=e.querySelector(".store-product-card__title,:scope>div>a:not(:has(img)),h3"),n=e.querySelector(".store-product-card__button,button.is-unavailable"),a=o.dataset.companionId||r.pathname.match(/-(\d+)\/?$/)?.[1],i=_(a),c=q(a),m=G(s?.textContent||"")||G(o.dataset.companionProduct||"")||G(r.pathname)||G(E.find(g=>g[3]==a)?.[2]||"");e.dataset.wmPlatform!==m&&(e.dataset.wmPlatform=m),e.toggleAttribute("data-wm-missing",!!(c&&dt(a)&&!e.closest(".store-products-wrap:has(.store-pagination)")));let p=r.querySelector("img"),d=c?ot(c):Z[a]||s?.textContent.trim()||i?.name||p.alt,l=co(e.querySelector(".store-product-card__price .riyal-amount,.riyal-amount")),u=c?.tags?rt(c)+V(i.price):l||(Number.isFinite(i?.price)?V(i.price):"");if(!d)continue;if(c?.tags){let g=WAMD_ASSETS+Y(c)+"-640.avif";p.src!==g&&(p.removeAttribute("srcset"),p.src=g)}let h=n?.classList.contains("is-unavailable")||vt(i)||!!e.querySelector("[data-sold-out],.is-sold-out");yt(r,r.href,d,u,h),e.toggleAttribute("data-wm-picture",!0),s?.matches("a[href]")&&s!==r&&s.removeAttribute("href")}}var Qt=t=>String(t||"").trim().toLowerCase().replace(/[\s_-]+/g,"-"),po=t=>+(t.querySelector("[data-companion-id]")?.dataset.companionId||t.querySelector("a[href]")?.pathname?.match(/-(\d+)\/?$/)?.[1]),Wt="أفلام-ومسلسلات",ht=12;function lo(t,e,o,r){let s=[...t.querySelectorAll(".store-product-card")].map(po);if(o.some(f=>!f||!Number.isSafeInteger(+f.id)||+f.id<=0||f.categoryIds!=null&&!Array.isArray(f.categoryIds)))return;let n=new Map(o.map(f=>[+f.id,f]));if(!s.length||new Set(s).size!==s.length||n.size!==o.length||s.some(f=>!f||!n.has(f)))return;let a=s.map(f=>n.get(f)),i=f=>Qt(f.category)===e||Qt(f.categorySlug)===e,c=(a[0].categoryIds||[]).filter(f=>a.every(k=>k.categoryIds?.includes(f))),m=c.length===1?c[0]:null;if(!a.some(i)&&(!m||e===Wt&&!a.some(f=>q(f.id))))return;let p=o.filter(f=>i(f)||m!=null&&f.categoryIds?.includes(m));if(a.some(f=>!p.includes(f)))return;let d=[...r?.querySelectorAll("button,a")||[]].map(f=>Number(f.textContent.trim().replace(/[٠-٩]/g,k=>"٠١٢٣٤٥٦٧٨٩".indexOf(k)))).filter(Number.isSafeInteger),l=r?.querySelector("[aria-current=page],.is-current"),u=Number(l?.textContent.trim().replace(/[٠-٩]/g,f=>"٠١٢٣٤٥٦٧٨٩".indexOf(f)))||1,h=Math.max(r?2:1,u,...d),g=Math.max((h-1)*ht+1,(u-1)*ht+s.length);if(p.length<g||u<h&&s.length!==ht)return;let x=p.filter(f=>bt(f)&&!mt(f.id));if(!(!x.length||x.some(f=>!$(f)||!f.slug.trim()||typeof f.name!="string"||!f.name.trim()||!Number.isFinite(f.price)||f.price<0))&&new Set(x.map(f=>f.slug)).size===x.length)return e===Wt&&x.sort((f,k)=>(q(f.id)?.order||99)-(q(k.id)?.order||99)),x}function _t(t){let e=q(t.id),o=e?.title||Z[t.id]||t.name,r=$(t),s=e?ot(e):o,n=G(t.name)||G(t.slug)||G(E.find(p=>p[3]==t.id)?.[2]||""),a=document.createElement("article");a.className="store-product-card",a.dataset.wmPlatform=n,a.dataset.wmPicture="",a.innerHTML='<div class="store-product-card__media"><a><img width="640" height="640" alt=""></a></div>';let i=a.firstChild,c=i.firstChild,m=c.firstChild;return i.dataset.companionId=t.id,yt(c,new URL(r,location.origin).href,s,rt(e)+V(t.price),vt(t)),e?(m.srcset=WAMD_ASSETS+Y(e)+"-400.avif 400w, "+WAMD_ASSETS+Y(e)+"-640.avif 640w",m.sizes="(max-width:920px) 48vw, 400px",m.src=WAMD_ASSETS+Y(e)+"-640.avif"):t.image&&/^(https:\/\/|\/[^/])/.test(t.image)?m.src=t.image:m.src=WAMD_ASSETS+"wordmark.svg",a}var O;function Pt(){O?.cancel(),O=null}function Se(t,e,o){let r=t.querySelector(".store-page-slot"),s=location.pathname.startsWith("/category/")&&r?.querySelector(".store-products-grid:not(.wm-complete)"),n=location.pathname+location.search;if(O&&(O.grid!==s||O.key!==n||O.node&&!O.node.isConnected)&&Pt(),!s)return;let a=r.querySelector(".store-pagination"),i=!!a||Number(new URLSearchParams(location.search).get("page"))>1,c=Qt(decodeURIComponent(location.pathname.split("/")[2]));if(!i&&s.children.length<ht&&c!==Wt&&!O)return;if(e(),O)return O.node||null;let m=ge();if(!m)return null;if(!i&&s.children.length<ht&&m.length&&!m.some(x=>x.category||x.categoryIds))return;let p=lo(s,c,m,a);if(!p)return null;if(!i&&p.length<=ht&&c!==Wt)return;let d=document.createElement("div");d.className="store-products-grid wm-complete",d.append(...p.map(_t));let l=O={grid:s,key:n,cancel(){clearTimeout(h),d.remove()}};function u(){l!==O||l.node||!s.isConnected||n!==location.pathname+location.search||(clearTimeout(h),l.node=d,s.before(d),o(l))}let h=setTimeout(u,180),g=[...d.children].filter(x=>c==="الألعاب"?x.dataset.wmPlatform===location.hash.slice(1):!location.hash||location.hash==="#all"||q(x.firstChild.dataset.companionId)?.service===location.hash.slice(1)).slice(0,4);return Promise.allSettled(g.map(x=>x.querySelector("img").decode())).then(u),null}var qe=`@layer studio{@scope(html.wm-inner){
#app .store-shell :is(.store-product-page__info-col,.market-buy,.cart-market-page){
 --blade:76px;--end:74px;--slash:11px;--space:16px;--display:clamp(26px,2.35vw,36px);
 --glass:linear-gradient(145deg,#38383d,#131315 66%,#1e1e22);
 --red:linear-gradient(107deg,#ad0012,#da0017 48%,#e51117 calc(100% - 25px),#a40012 calc(100% - 24px) calc(100% - 18px),#fa2023 calc(100% - 17px) calc(100% - 7px),#9e0012 calc(100% - 6px))
}
/* The two ends of the diagonal meet across the gap between independent hit targets. */
#app .store-shell button[data-wm-look]{
 display:flex!important;align-items:center!important;justify-content:center!important;position:relative;
 isolation:isolate;box-sizing:border-box!important;min-height:var(--blade)!important;height:var(--blade)!important;
 width:100%!important;min-width:0!important;border:none!important;border-radius:0!important;
 margin:0!important;padding:0 12px!important;gap:8px!important;color:white!important;
 background:none!important;box-shadow:none!important;overflow:visible!important;
 font:900 17px/1.4 WmHead,Tahoma,sans-serif!important;letter-spacing:0!important;white-space:nowrap!important;
 transform:none!important;translate:none!important;scale:none!important;opacity:1!important;
 transition:filter .2s,transform .13s!important;touch-action:manipulation
}
#app .store-shell button[data-wm-look]::before{
 content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
 background:var(--glass);box-shadow:inset 0 1px 0 #ffffff45,inset 0 -1px 0 #fff2
}
#app .store-shell button[data-wm-look=pay]{
 font-size:var(--display)!important;padding-inline:clamp(27px,3vw,42px) clamp(21px,2.25vw,38px)!important;
 filter:drop-shadow(0 5px 11px #cd001527)
}
#app .store-shell button[data-wm-look=pay]::before{
 left:calc(2px - var(--slash));clip-path:polygon(calc(2 * var(--slash)) 0,100% 0,100% 100%,0 100%);
 background:linear-gradient(110deg,transparent 43%,#ffffff3b 50%,transparent 57%) 120% 0/300% 100% no-repeat,var(--red);
 box-shadow:inset 0 1px #ff9389,inset 0 -3px #85001880
}
#app .store-shell .market-quantity:not(:has(+.market-buy-slot .market-buy))>button.market-quantity__extra::before,
#app .store-shell button.cart-checkout[data-wm-look]::before{left:0}
#app .store-shell button[data-wm-look=pay] i{display:none!important}
#app .store-shell button[data-wm-total]{justify-content:space-between!important}
#app .store-shell button[data-wm-total]::after{
 content:attr(data-wm-total);font:700 clamp(16px,1.6vw,22px)/1.4 WmText,Tahoma,sans-serif;
 white-space:nowrap;direction:rtl;unicode-bidi:isolate;font-variant-numeric:tabular-nums
}
#app .store-shell button[data-wm-look=add]{
 font-size:0!important;gap:0!important;padding:0!important
}
#app .store-shell button:is([data-wm-look=add],[data-wm-look=added])::before{
 right:calc(-1 * var(--slash));clip-path:polygon(0 0,100% 0,calc(100% - 2 * var(--slash)) 100%,0 100%)
}
#app .store-shell button[data-wm-look=add] i{font-size:33px!important;color:white!important}
#app .store-shell button[data-wm-look=add][data-wm-received],#app .store-shell button[data-wm-look=added]{
 font:700 15px/1.25 WmText,Tahoma,sans-serif!important;white-space:normal!important;
 flex-direction:column!important;padding:0 5px!important;text-align:center!important;gap:3px!important
}
#app .store-shell button[data-wm-look=add][data-wm-received]{font-size:0!important}
#app .store-shell button[data-wm-look=add][data-wm-received]::after{content:"أضيف للسلة";font:700 14px/1.25 WmText,Tahoma,sans-serif}
#app .store-shell button:is([data-wm-received],[data-wm-look=added]) i::before{
 content:""!important;display:block;width:16px;height:9px;border:solid white;border-width:0 0 2px 2px;transform:translateY(-3px) rotate(-45deg)
}
#app .store-shell button[data-wm-look]:is(:disabled,[aria-disabled=true]){color:#dedee1!important;cursor:not-allowed!important}
#app .store-shell button[data-wm-look]:is(:disabled,[aria-disabled=true])::before{background:#29292f;box-shadow:none}
#app .store-shell button:is([data-wm-look=wait],[data-wm-look][aria-busy=true]){cursor:wait!important}
#app .store-shell [data-wm-look=wait] i::before{content:""!important;display:block;width:18px;height:18px;box-sizing:border-box;border:2px solid #ffffff50;border-top-color:white;border-radius:50%}
/* Desktop. Flatten only the two layout wrappers. The original nodes stay in Vue order. */
#app .store-shell .store-product-page__info-col:has(>.service-request-actions:not(.market-quantity)+.phys-pd-secondary-btn){
 display:grid!important;grid-template-columns:minmax(0,1fr) var(--end)!important;column-gap:0!important;
 align-content:start!important;row-gap:12px!important
}
#app .store-shell .store-product-page__info-col>*{grid-column:1/-1}
#app .store-shell .store-product-page__info-col:has(>.phys-pd-secondary-btn) .service-request-actions:not(.market-quantity),
#app .store-shell .service-request-actions:not(.market-quantity)>div:has(>button[data-wm-look]){display:contents!important}
#app .store-shell .store-product-page__info-col :is(.service-request-actions>div,.phys-pd-secondary-btn) [data-wm-look],
#app .store-shell .store-product-page__info-col>.phys-pd-secondary-btn{grid-column:2}
#app .store-shell .store-product-page__info-col .service-request-actions>div>button[data-wm-look=pay],
#app .store-shell .store-product-page__info-col>.phys-pd-secondary-btn[data-wm-look=pay]{grid-column:1}
#app .store-shell .store-product-page__info-col:has(>.phys-pd-secondary-btn) {grid-auto-flow:row dense!important}
#app .store-shell .store-product-page__info-col>.phys-pd-secondary-btn~*{order:2}
#app .store-shell .service-request-actions .product-apple-pay{grid-column:1/-1;grid-row:auto!important;order:1}
#app .store-shell :is(.market-buy,.service-request-actions) button.product-apple-pay{
 width:100%!important;max-width:none!important;height:var(--blade)!important;min-height:var(--blade)!important;
 border-radius:100px!important;box-shadow:0 0 0 1px #ffffff3d,0 3px 9px #0005!important;
 margin:0!important;box-sizing:border-box!important
}
/* Android has both actions in the slot. The Apple branch leaves the buy action with quantity. */
#app .store-shell .service-request-actions,#app .store-shell .market-buy .market-buy__actions{
 display:grid!important;grid-template-columns:minmax(0,1fr) var(--end)!important;
 align-items:center!important;gap:var(--space) 0!important;padding:0!important;margin:0!important;grid-auto-flow:row dense!important
}
#app .store-shell .market-quantity>span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
#app .store-shell .market-buy-slot,#app .store-shell .market-buy{--buy-height:var(--blade)!important;height:auto!important;min-height:var(--blade)!important}
#app .store-shell .market-buy:not(.market-buy-dock){background:none!important;padding:0!important}
#app .store-shell .market-buy__actions>button{grid-column:2}
#app .store-shell .market-buy__actions>button[data-wm-look=pay]{grid-column:1}
#app .store-shell .market-buy__actions>button:is(:only-child,.product-apple-pay){grid-column:1/-1}
#app .store-shell .market-quantity:has(.market-quantity__extra)+.market-buy-slot:has(.market-buy):not(:has([data-wm-look=wait],[data-wm-look=out],[data-wm-look=service])){
 margin-top:calc(-1 * var(--blade) - 9px)!important;pointer-events:none
}
#app .store-shell .market-buy-slot button{pointer-events:auto}
#app .store-shell .market-quantity:not(:has(+.market-buy-slot .market-buy))>button.market-quantity__extra{grid-column:1/-1;justify-self:center;width:calc(100% - var(--end))!important}
#app .store-shell .market-buy-dock{
 background:linear-gradient(#19191bf9,#060607fc)!important;border-top:1px solid #ffffff26!important;
 padding:12px max(16px,env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))!important
}
#app .store-shell .market-buy-dock .market-buy__actions:has(.product-apple-pay){gap:14px!important}
#app .store-shell .market-buy-dock .market-buy__actions>.product-apple-pay{grid-column:1}
#app .store-shell .market-buy-dock:has(.product-apple-pay) button[data-wm-look=add]::before{right:0;clip-path:none;border-radius:50%}
/* Feedback, notification and service labels get their own row, with enough room for Arabic. */
#app .store-shell .store-product-page__info-col:has(button:is([data-wm-look=wait],[data-wm-look=out],[data-wm-look=service])) button[data-wm-look],
#app .store-shell .market-buy:has(button:is([data-wm-look=wait],[data-wm-look=out],[data-wm-look=service])) button[data-wm-look]{grid-column:1/-1}
#app .store-shell .market-quantity>.market-quantity__extra:is([data-wm-look=add],[data-wm-look=added]){grid-column:2}
#app .store-shell .market-quantity:has(+.market-buy-slot :is([data-wm-look=wait],[data-wm-look=out],[data-wm-look=service]))>button::before{left:0}
#app .store-shell .market-buy__actions:has(.product-apple-pay):not(:has([data-wm-look=add],[data-wm-look=added],[data-wm-look=pay]))>.product-apple-pay{grid-column:1/-1}
/* Quantity controls float independently. */
#app .store-shell :is(.service-request-actions,.cart-line__controls)>[data-wm-step]{
 grid-column:1/-1;justify-self:center;align-self:center!important;
 display:grid!important;grid-template-columns:48px minmax(74px,auto) 48px!important;
 align-items:center!important;min-width:0!important;width:max-content!important;box-sizing:border-box!important;
 height:60px!important;min-height:60px!important;overflow:visible!important;
 background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;gap:0!important;padding:0!important;margin:0!important
}
#app .store-shell [data-wm-step]>span{
 display:grid;place-items:center;min-width:0;width:100%!important;padding:0 8px!important;
 color:white!important;font:900 37px/1.2 WmHead,Tahoma,sans-serif!important;font-variant-numeric:tabular-nums;direction:ltr;border:none!important
}
#app .store-shell button.cart-line__remove,#app .store-shell [data-wm-step]>button{
 display:grid!important;place-items:center!important;min-height:44px!important;height:48px!important;width:48px!important;min-width:44px!important;
 padding:0!important;background:var(--glass)!important;color:#fff!important;border:0!important;box-shadow:inset 0 1px 1px #fff5,0 5px 12px #0006!important;
 border-radius:50%!important;scale:none!important;transform:none!important;opacity:1!important;
 touch-action:manipulation;transition:filter .16s!important
}
#app .store-shell :is([data-wm-step]>button,.cart-line__remove) i{color:inherit!important;font-size:22px!important}
#app .store-shell :is([data-wm-step=max]>button:last-child,[data-wm-step]>button:disabled,[data-wm-step]>button[aria-disabled=true]){
 color:#92929b!important;background:#1b1b1e!important;cursor:not-allowed!important;box-shadow:inset 0 1px 0 #fff2!important
}
#app .store-shell .cart-line__controls>.cart-line__qty[data-wm-step]{
 flex:none!important;grid-template-columns:44px minmax(40px,auto) 44px!important;height:48px!important;min-height:48px!important
}
#app .store-shell .cart-line__controls{flex-wrap:wrap!important;gap:10px!important}
#app .store-shell .cart-line__qty[data-wm-step]>span{font-size:24px!important}
#app .store-shell .cart-line__qty[data-wm-step]>button,#app .store-shell button.cart-line__remove{width:44px!important;height:44px!important}
#app .store-shell button.cart-line__remove{color:#ff897c!important;--glass:linear-gradient(135deg,#44191d,#1d0b0e)}
#app .store-shell .cart-checkout[data-wm-look=pay]{font-size:clamp(22px,2vw,29px)!important}
#app .store-shell :is([data-wm-step]>button,[data-wm-look],.product-apple-pay,.cart-line__remove):focus-visible{
 outline:2px solid white!important;outline-offset:3px!important;z-index:2
}
@media(hover:hover){
 #app .store-shell button:is([data-wm-look],.cart-line__remove,[data-wm-step]>button):hover:not(:disabled,[aria-disabled=true]){filter:brightness(1.03)}
}
@media(prefers-reduced-motion:no-preference){
 @keyframes wm-flare{to{background-position:-20% 0,0 0}}
 @keyframes wm-busy{to{transform:rotate(1turn)}}
 #app .store-shell [data-wm-look=wait] i{animation:wm-busy .9s linear infinite!important}
 #app .store-shell button[data-wm-look=pay]::before{animation:wm-flare 1.35s .25s ease-in-out both}
 #app .store-shell button:is([data-wm-look],.cart-line__remove):active:not(:disabled,[aria-disabled=true]){transform:translateY(2px) scale(.985)!important}
}
@media(prefers-reduced-motion:reduce){
 #app .store-shell :is([data-wm-step] button,[data-wm-look],.cart-line__remove,.product-apple-pay,.market-buy),#app .store-shell [data-wm-look] i{
  animation:none!important;transition:none!important;transform:none!important
 }
}
#app .store-shell .store-product-page__info-col .product-pay-methods{
 display:flex!important;justify-content:center!important;flex-wrap:nowrap!important;align-self:center;
 gap:4px!important;border:0!important;padding:0!important;background:none!important
}
#app .store-shell .product-pay-methods .product-pay-methods__item{
 display:grid!important;place-items:center;width:42px!important;min-width:0;flex:0 1 42px!important;
 height:24px!important;padding:1px!important;border:none!important;border-radius:4px!important;background:#fff!important
}
#app .store-shell .product-pay-methods__item img{width:100%!important;height:22px!important;object-fit:contain!important;min-width:0}
@media(max-width:767px){
 #app .store-shell :is(.store-product-page__info-col,.market-buy,.cart-market-page){--display:clamp(21px,5.9vw,29px);--end:65px;--slash:9px;--blade:74px;--space:14px}
 #app .store-shell .market-buy-dock{--blade:74px;--end:64px}
 #app .store-shell button[data-wm-total]::after{font-size:clamp(14px,3.85vw,18px)}
 #app .store-shell button[data-wm-total][data-wm-wide]::after{font-size:13px}
}
@media(max-width:430px){
 #app .store-shell button[data-wm-total][data-wm-wide]{flex-direction:column!important;gap:0!important;justify-content:center!important}
}
@media(max-width:374px){
 #app .store-shell :is(.store-product-page__info-col,.market-buy,.cart-market-page){--end:59px;--blade:72px}
 #app .store-shell .market-buy-dock{--blade:72px}
 #app .store-shell button[data-wm-total]{flex-direction:column!important;gap:0!important;justify-content:center!important;font-size:23px!important}
}
/* Preserve the original labelled list in the accessibility tree. */
#app .store-shell .product-device-panel:has(>.wm-device-scene){
 background:#080609!important;position:relative;isolation:isolate;overflow:hidden!important;
 border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:0 0 5px!important
}
#app .store-shell .product-device-panel:has(>.wm-device-scene)>:not(.wm-device-scene){
 position:absolute!important;clip-path:inset(50%)!important;width:1px!important;height:1px!important;overflow:hidden!important;white-space:nowrap!important
}
.wm-device-scene{height:clamp(180px,15vw,218px)!important;background-size:100% 100%;container-type:size;position:relative;overflow:hidden;pointer-events:none}
.wm-device-scene>div{font-size:min(66cqh,calc(96cqw / var(--span)));position:absolute;left:50%;top:80%;direction:ltr}
.wm-device-scene span{position:absolute;left:calc(1em * var(--x));bottom:calc(1em * (var(--lift) - .39 * var(--h)));width:calc(1em * var(--w));height:calc(1.39em * var(--h));transform:translateX(-50%)}
.wm-device-scene .wm-device-screen{background:var(--art) center/100% 100% no-repeat}
.wm-device-scene svg{width:100%;height:72%;color:#fce6e3;filter:drop-shadow(0 0 6px #ff281b)}
@media(max-width:767px){.wm-device-scene{height:clamp(150px,43vw,185px)!important}}
@media(prefers-reduced-motion:no-preference){
 @keyframes wm-ray{to{background-position:-25% center}}
 .wm-device-scene .wm-device-screen:after{content:"";position:absolute;inset:0;mask:var(--art) center/100% 100% no-repeat;
 background:linear-gradient(110deg,transparent 41%,#fff3,transparent 59%) 125% center/300% 100% no-repeat;
 animation:wm-ray 3.9s .45s ease-in-out both}
}
}}
`;var Ae=new WeakMap;function uo(t){let e=(t.querySelector("strong")||t).textContent.trim().toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا");return/تلفزيون|تلفاز|تليفزيون|\btv\b|television/.test(e)?"tv":/لاب\s*توب|محمول حاسوبي|حاس[وب]+ محمول|laptop|notebook|macbook/.test(e)?"laptop":/ايباد|اي باد|تابلت|لوحي|tablet|ipad/.test(e)?"tablet":/جوال|هاتف|موبايل|ايفون|phone|mobile/.test(e)?"phone":"other"}function Ee(t){for(let e of t.querySelectorAll(".product-device-panel")){let o=[...e.querySelectorAll(".product-device-panel__item")],r=[...new Set(o.map(uo))],s=r.join(","),n=Ae.get(e);if(n?.key===s&&n.node.parentElement===e||(n?.node.remove(),!o.length))continue;let a=document.createElement("div");a.className="wm-device-scene",a.setAttribute("aria-hidden","true"),a.style.backgroundImage='url("'+WAMD_ASSETS+'device-stage.avif")';let i=r.includes("tv"),c=r.includes("laptop"),m=r.includes("other"),p=["tv","laptop","tablet","phone","other"].filter(y=>r.includes(y)),d=p.length,l=!i||d===1,u={tv:1.71,laptop:1.585,tablet:.782,phone:.518,other:.6},h=y=>d===1||y===p[0]?1:y==="other"?.5:i?y==="laptop"?.64:y==="tablet"?.75:.54:y==="phone"?.7:.88,g=p.map(y=>u[y]*h(y)),x=g.reduce((y,b)=>y+b,0),f=document.createElement("div");f.style.setProperty("--span",l?x:m?3.32:d===2?2.28:2.88),a.append(f);let k=-x/2;for(let[y,b]of p.entries()){let v=document.createElement("span"),L=h(b),S=l?k+g[y]/2:b==="tv"?d===2?-.19:0:b==="laptop"?d===2?.61:-.85:b==="tablet"?c?.99:-.79:b==="other"?c&&r.includes("tablet")?1.45:.95:r.includes("tablet")&&c?.62:.87;d===2&&b!=="tv"&&!l&&(S=b==="laptop"?.61:.79),k+=g[y],v.style.cssText="--x:"+S+";--h:"+L+";--w:"+g[y]+";--lift:"+(l?.02:b==="tv"?.1:b==="phone"?-.036:0),b==="other"?v.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="7" width="38" height="29" rx="5"/><path d="M15 42h18M24 36v6M17 20a10 10 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-5 4h2"/></svg>':(v.style.setProperty("--art",'url("'+WAMD_ASSETS+"device-"+b+'.avif")'),v.className="wm-device-screen"),f.append(v)}e.append(a),Ae.set(e,{key:s,node:a})}}var Te=new WeakMap,Le=new WeakSet,fo=matchMedia("(prefers-reduced-motion: reduce)"),Ft=t=>t.trim().replace(/[٠-٩]/g,e=>e.charCodeAt(0)-1632).replace(/٫/g,".");function ho(t){if(!t)return"";let e=t.querySelectorAll(".service-price-row .riyal-amount"),o=Ft(t.querySelector(".service-request-actions [data-wm-step] span")?.textContent||"");if(e.length!==1||!/^\d{1,3}$/.test(o)||+o<1||t.querySelector(".pcp-group:has(input[required]):not(:has(input:checked))"))return"";let r=Ft(e[0].textContent);if(!/^\d{1,6}(?:\.\d{1,2})?$/.test(r))return"";let s=Math.round(Number(r)*100)*Number(o);return s>0?String(s/100)+" ريال":""}function wo(t){if(Le.has(t))return;Le.add(t);let e;t.addEventListener("click",o=>{if(o.defaultPrevented||t.dataset.wmLook!=="add"||t.matches(":disabled,[aria-disabled=true]"))return;let r=t.closest(".store-shell")?.querySelector(".store-header");if(!r)return;let s=()=>Number(Ft(r.querySelector(".store-cart-control__badge")?.textContent||"0")),n=s(),a=location.href,i=new MutationObserver(()=>{if(!t.isConnected||location.href!==a)return i.disconnect();s()<=n||!Number.isFinite(s())||(i.disconnect(),t.toggleAttribute("data-wm-received",!0),clearTimeout(e),e=setTimeout(()=>t.removeAttribute("data-wm-received"),2200))});i.observe(r,{subtree:!0,childList:!0,characterData:!0}),setTimeout(()=>i.disconnect(),3e3)},!0)}function Ce(t){Ee(t);for(let o of t.querySelectorAll(".service-request-actions>div:has(>button .ph-minus)>span,.cart-line__qty>span")){let r=o.parentElement,s=Number(Ft(o.textContent));if(!Number.isFinite(s))continue;let n=Te.get(o),a=s===1?"min":s===100?"max":"mid";r.dataset.wmStep!==a&&(r.dataset.wmStep=a);let i=r.firstElementChild;!r.matches(".cart-line__qty")&&i.disabled!==s<=1&&(i.disabled=s<=1);let c=String(s<=1||i.disabled);i.getAttribute("aria-disabled")!==c&&i.setAttribute("aria-disabled",c),n!==void 0&&n!==s&&!fo.matches&&o.animate([{transform:"translateY("+(n<s?3:-3)+"px)",opacity:.55},{transform:"none",opacity:1}],{duration:145,easing:"ease-out"}),Te.set(o,s)}let e=ho(t.querySelector(".store-product-page__info-col"));for(let o of t.querySelectorAll(".store-product-page__info-col button[data-wm-action],.market-buy__actions>button:not(.product-apple-pay),.service-request-actions>div>button:not([aria-label],.product-apple-pay),.market-quantity__extra,.phys-pd-secondary-btn,.cart-checkout")){let r=o.textContent.trim().replace(/[\u064b-\u065f\u200e\u200f]/g,""),s=/جار|انتظار/.test(r)?"wait":/أضيف|تمت الإضافة|تم إضافة/.test(r)?"added":/نفد|غير متوفر|أعلمني/.test(r)?"out":/^(شراء|اشتري|اشتر) |^متابعة الدفع/.test(r)||o.matches(".cart-checkout")?"pay":/^أضف/.test(r)?"add":"service";o.matches(".market-buy-dock .market-buy__secondary")&&(s==="pay"||s==="add"?o.dataset.wmAction=s==="pay"?"buy":"cart":delete o.dataset.wmAction),s==="add"?(wo(o),o.title!==r&&(o.title=r),o.setAttribute("aria-live","polite")):o.dataset.wmLook==="add"&&(o.removeAttribute("title"),o.removeAttribute("data-wm-received")),s==="pay"&&e&&!o.matches(".cart-checkout")?(o.dataset.wmTotal!==e&&(o.dataset.wmTotal=e),o.toggleAttribute("data-wm-wide",e.length>10)):delete o.dataset.wmTotal,o.toggleAttribute("data-wm-long",r.length>16),o.dataset.wmLook!==s&&(o.dataset.wmLook=s)}}var Me=`@layer studio{@scope(html.wm-inner){
.wm :is(.wm-film-line,.wm-product,.wm-best)[hidden],.store-products-grid .store-product-card:is([data-wm-filtered],[data-wm-missing]){display:none!important}
.wm-options{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin:6px 0 0;font:500 clamp(13px,1.08vw,16px)/1.55 WmText,Tahoma,sans-serif;color:#eee}
.wm-options bdi{white-space:nowrap;background:#19191c;border:1px solid #ffffff24;padding:2px .56em;border-radius:8px 3px 8px 8px}
.wm-options bdi:first-child{border-color:#fa584542;color:#ffb5ab;background:#2a100f}
.wm-product .wm-options{margin-inline:5%}
.wm-details:has(.wm-options) .wm-caption{min-height:44px;margin:0;align-items:end}
.wm-services{display:flex;gap:9px;overflow:auto;scrollbar-width:none;max-width:100%;padding:4px 1px 8px;margin:0 auto clamp(12px,2vw,28px);justify-content:safe center;align-items:center}
.wm-services a{display:grid;place-items:center;flex:none;min-height:44px;padding:0 clamp(16px,2vw,32px);border:1px solid #ffffff33;border-radius:24px;font:700 clamp(15px,1.2vw,18px)/1.4 WmText,sans-serif;text-decoration:none;background:linear-gradient(#1a1a1c,#0b0b0d);color:#eee}
.wm-services a:hover{border-color:#ddd}
.wm-services a[aria-current=true]{background:#ff3527;color:#080000;box-shadow:inset 0 1px #ff8f83;border-color:#ff584a}
.wm-services a:focus-visible,.wm-variants a:focus-visible{outline:2px solid white;outline-offset:-3px}
.store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid{grid-template-columns:repeat(12,minmax(0,1fr))!important;gap:34px 16px!important}
.store-products-grid.wm-film-grid>.store-product-card[data-wm-span]{grid-column:span 4;width:100%!important}
.store-products-grid.wm-film-grid>.store-product-card[data-wm-span="4"][data-wm-span]{grid-column:span 3}
.store-products-grid.wm-film-grid>.store-product-card[data-wm-span="2"][data-wm-span]{grid-column:span 6;max-width:390px}
.store-products-grid.wm-film-grid>.store-product-card[data-wm-span="2"][data-wm-pair]{justify-self:end}
.store-products-grid.wm-film-grid>.store-product-card[data-wm-span="1"][data-wm-span]{grid-column:1/-1;max-width:360px;justify-self:center}
.wm-matches{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:48px 16px;margin-bottom:48px;justify-content:center}
.wm-matches .wm-result{width:100%;max-width:400px;justify-self:center;min-width:0}
@media(max-width:680px){.wm-matches:not(:has(>:only-child)){grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 10px}}
.wm-matches>a{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;border:1px solid #ffffff30;background:#101012;color:white;font:700 16px/1.5 WmText,sans-serif}
.wm-matches>a img{width:76px}
.wm-matches strong{margin-inline-start:auto;white-space:nowrap}
.store-products-wrap:has(.wm-matches) :is(.store-products-empty,.empty-state,[class*=empty]){display:none!important}
.store-search-dialog .wm-aliases:has(~.store-search-results>.store-search-results__empty:only-child){height:5.5rem;max-height:32vh}
.store-search-dialog .wm-aliases a{gap:10px;min-height:44px}
@media(max-width:920px){
 .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid{gap:25px 9px!important}
 .store-products-grid.wm-film-grid>.store-product-card[data-wm-span][data-wm-span]{grid-column:span 6;max-width:none}
 .store-products-grid.wm-film-grid>.store-product-card[data-wm-wide][data-wm-span]{grid-column:1/-1;flex-direction:row!important;align-items:center!important;justify-content:center!important;max-width:590px;justify-self:center}
 .wm-film-grid>[data-wm-wide] .store-product-card__media{width:50%!important;flex:none}
 .wm-film-grid>[data-wm-wide] .store-product-card__body{padding:0 2%!important;min-width:0}
 .wm-services{gap:6px;margin-bottom:9px}
 .wm-services a{min-height:44px;padding-inline:15px}
 .wm-options{gap:4px;margin-top:4px}
 .wm-options bdi{padding:2px 6px}
 .wm-matches>a{font-size:14px}
 .wm-matches>a img{width:58px}
}
@media(max-width:359px){.wm-options{font-size:12px}.wm-options bdi{padding-inline:4px}}
}}
@layer studio{@scope(html.wm-inner){
.wm-plan{order:-1;font:500 16px/1.55 WmText,Tahoma,sans-serif;display:grid;gap:15px}
.wm-promises,.wm-promises span,.wm-variants a{display:flex;align-items:center}
.wm-promises{gap:10px 18px;flex-wrap:wrap;padding-block:6px 10px;border-bottom:1px solid #ffffff1c;font-size:clamp(14px,1.08vw,17px)}
.wm-promises span{gap:6px;color:#f6f6f6}
.wm-promises span+span{color:#f6d89a}
.wm-promises svg{width:19px;height:21px;flex:none}
.wm-promises span:first-child svg,.product-description [data-wm-section=delivery] svg{color:#71e4ac}
.wm-variants{display:grid;gap:7px;margin-bottom:8px}
.wm-variants a{gap:9px;background:#080809a6;border:1px solid #ffffff29;border-radius:13px 5px 13px 13px;padding:9px 13px;min-height:48px;color:#e4e4e6!important;text-decoration:none!important}
.wm-variants a:before{content:"";width:15px;height:15px;flex:none;border-radius:100%;border:1px solid #858587;box-sizing:border-box}
.wm-variants strong{margin-inline-start:auto;white-space:nowrap;font-weight:700;color:#fff}
.wm-variants a:hover{border-color:#bcbcc0}
.wm-variants a[aria-current]{background:linear-gradient(108deg,#170d0e,#321312);border-color:#ff5244;color:white!important;font-weight:700}
.wm-variants a[aria-current]:before{background:#ff483b;border-color:#ff483b;box-shadow:inset 0 0 0 3px #29100e}
.product-description[data-wm-copy]{direction:rtl;text-align:right;line-height:1.78!important;color:#eee!important}
.product-description[data-wm-copy]>:is(p,ul,h3,ol){margin:0!important;padding:0!important}
.product-description[data-wm-copy]>p:first-child{font-weight:700!important;font-size:clamp(18px,1.45vw,22px)!important;color:white!important;line-height:1.7!important;text-wrap:pretty}
.product-description[data-wm-copy]>h3[data-wm-section]{display:flex;align-items:center;gap:9px;margin-top:24px!important;margin-bottom:7px!important;font:700 clamp(19px,1.5vw,23px)/1.55 WmText,Tahoma,sans-serif!important;color:#fff!important}
.product-description[data-wm-copy] ul{list-style:none!important;display:grid;gap:6px}
.product-description[data-wm-copy] li{position:relative;padding-inline-start:28px;margin:0!important}
.product-description[data-wm-copy] li:before{content:"";position:absolute;right:5px;top:.52em;width:12px;height:7px;transform:rotate(-45deg);border:solid #ff5447;border-width:0 0 2px 2px}
.product-description[data-wm-copy]>h3[data-wm-section=gold],.product-description[data-wm-copy]>[data-wm-section=gold]+*{background:linear-gradient(105deg,#fbb34808,#fcb44618);border:1px solid #e2ba684d}
.product-description[data-wm-copy]>h3[data-wm-section=gold]{padding:15px 17px 6px!important;border-bottom:0;border-radius:17px 6px 0 0;color:#ffdc94!important;margin-bottom:0!important}
.product-description[data-wm-copy]>[data-wm-section=gold]+*{border-top:0;border-radius:0 0 17px 17px;padding:0 17px 16px!important;color:#fff2db}
.product-description[data-wm-copy]>h3[data-wm-section=before]{padding-top:18px!important;border-top:1px solid #ffffff24;font-size:18px!important;color:#e2e2e5!important}
.product-description [data-wm-section=before]+*{color:#c2c2c7;font-size:15px}
.product-description [data-wm-section=before]+ul li{padding-inline-start:18px}
.product-description [data-wm-section=before]+ul li:before{top:.75em;width:5px;height:5px;background:#99999f;border:0;border-radius:50%}
@media(max-width:767px){
 .wm-plan{font-size:15px;gap:12px}
 .wm-promises{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:13px;line-height:1.35}
 .wm-promises span{gap:4px;text-wrap:balance}
 .wm-variants a{padding-inline:10px;gap:7px}
}
}}
@layer studio{@scope(html.wm-inner){
.store-product-page__info-col:has(.wm-plan) .service-request-fields:has(input){display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:9px;background:#09090b!important;border:1px solid #ffffff29!important;padding:14px!important;border-radius:15px!important;min-width:0;scroll-margin-block:100px}
.store-product-page__info-col:has(.wm-plan) .service-request-fields label{display:block;margin-bottom:6px;color:white;font:700 16px/1.5 WmText,Tahoma,sans-serif}
.store-product-page__info-col:has(.wm-plan) :is(.service-request-fields input:not([type=checkbox],[type=radio]),input[type=email]){width:100%;box-sizing:border-box;min-width:0;min-height:50px!important;padding:10px 13px!important;border:1px solid #ffffff52!important;border-radius:10px!important;background:#18181c!important;color:white!important;direction:ltr;font:500 16px/1.5 WmText,Tahoma,sans-serif!important;scroll-margin-block:120px}
.store-product-page__info-col:has(.wm-plan) :is(.service-request-fields input,input[type=email]):focus{border-color:#ff675c!important;outline:2px solid #ff5d483d!important;outline-offset:2px}
.store-product-page__info-col:has(.wm-plan) input[aria-invalid=true]{border-color:#ff5344!important}
:scope:has(.store-product-page__info-col :is(.service-request-fields,input[type=email]):focus-within) .wm-return{display:none!important}
}}
@layer studio{@scope(html.wm-inner){
.store-search-dialog .wm-aliases[data-wm-many]:has(~.store-search-results>.store-search-results__empty:only-child){height:auto}
}}
@layer studio{@scope(html.wm-inner){
@media(min-width:1024px){
 .product-description[data-wm-copy]:has(>[data-wm-section=before]:nth-child(8)){display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(24px,3vw,48px);grid-template-rows:auto auto auto auto auto}
 .product-description[data-wm-copy]>p:first-child{grid-column:1/-1;text-align:start}
 .product-description[data-wm-copy]>h3[data-wm-section=included]{grid-area:2/1}
 .product-description[data-wm-copy]>[data-wm-section=included]+*{grid-area:3/1}
 .product-description[data-wm-copy]>h3[data-wm-section=gold]{grid-area:2/2}
 .product-description[data-wm-copy]>[data-wm-section=gold]+*{grid-area:3/2}
 .product-description[data-wm-copy]>h3[data-wm-section=delivery]{grid-area:4/1;border-top:1px solid #ffffff24;padding-top:18px!important}
 .product-description[data-wm-copy]>[data-wm-section=delivery]+*{grid-area:5/1}
 .product-description[data-wm-copy]>h3[data-wm-section=before]{grid-area:4/2}
 .product-description[data-wm-copy]>[data-wm-section=before]+*{grid-area:5/2}
}
}}
@layer studio{@scope(html.wm-inner){
.store-page-slot .store-products-grid.wm-complete+.store-products-grid,
.store-page-slot:has(.wm-complete) .store-pagination{display:none!important}
.wm-complete .store-product-card__media a,.wm-complete .store-product-card__media img{display:block;width:100%;height:100%;object-fit:contain}
.wm-complete .store-product-card__body{align-items:stretch!important}
.wm-complete .wm-caption{overflow-wrap:anywhere}
}}
@layer studio{@scope(html.wm-inner){
/* Native Larm service radios. The labels remain the only controls. */
.pcp-group[data-wm-choice]{width:100%;min-width:0;scroll-margin-block:110px}
[data-wm-choice] .pcp-legend{font:700 17px/1.45 WmText,Tahoma,sans-serif}
[data-wm-choice] .pcp-legend small{font-size:12px;font-weight:500;color:#f7a59d;margin-inline-start:4px}
[data-wm-choice] .pcp-options{display:grid!important;grid-template-columns:minmax(0,1fr);gap:7px!important}
[data-wm-choice] label.pcp-option{position:relative;display:flex!important;width:100%;min-height:50px!important;box-sizing:border-box;gap:10px!important;padding:9px 13px!important;border-radius:13px 5px 13px 13px!important;border:1px solid #ffffff36!important;background:#080809a6!important;box-shadow:none!important;cursor:pointer;font:500 16px/1.45 WmText,Tahoma,sans-serif}
[data-wm-choice] label.pcp-option:hover{border-color:#bcbcc0!important}
[data-wm-choice] label.pcp-option:has(:checked){background:linear-gradient(108deg,#170d0e,#321312)!important;border-color:#ff5244!important;font-weight:700}
[data-wm-choice] label.pcp-option:has(:focus-visible){outline:2px solid white!important;outline-offset:2px}
[data-wm-choice] label.pcp-option:has(:disabled){opacity:.6;cursor:not-allowed}
[data-wm-choice] .pcp-option:before{content:"";width:16px;height:16px;flex:none;border-radius:50%;border:1px solid #99999d;box-sizing:border-box}
[data-wm-choice] .pcp-option:has(:checked):before{background:#ff483b;border-color:#ff483b;box-shadow:inset 0 0 0 3px #29100e}
[data-wm-choice] .pcp-input{position:absolute;clip-path:inset(50%);width:1px;height:1px}
[data-wm-choice] .pcp-label{font:inherit!important}
[data-wm-choice] .pcp-option:has(.wm-total) .pcp-price{display:none!important}
.wm-total{margin-inline-start:auto;white-space:nowrap;font-weight:700;font-variant-numeric:tabular-nums}
.store-product-page__info-col:has(.wm-plan) [data-wm-skip][data-wm-skip]{display:none!important}
.wm-email-error{color:#ff9d92;font:500 15px/1.6 WmText,sans-serif;margin-top:6px}
.store-product-page__info-col:has(.wm-plan) .product-device-panel__grid:has(>:nth-child(4):last-child){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}
.store-product-page__info-col:has(.wm-plan) .service-request-actions{display:grid!important;grid-template-columns:auto minmax(0,1fr);gap:10px!important;align-items:stretch!important}
.store-product-page__info-col:has(.wm-plan) .service-request-actions>div:first-child{height:50px!important;align-self:stretch!important;justify-content:space-between}
.store-product-page__info-col:has(.wm-plan) .service-request-actions>div:has(>.product-apple-pay){display:contents!important}
.store-product-page__info-col:has(.wm-plan) .service-request-actions .product-apple-pay{grid-column:1/-1;grid-row:1;width:100%!important;height:50px!important}
.store-product-page__info-col:has(.wm-plan) :is(.service-request-actions,.market-buy__actions)>[data-wm-action],.store-product-page__info-col:has(.wm-plan)>[data-wm-action]{min-height:50px!important;width:100%;justify-content:center;align-items:center;margin:0!important}
.store-product-page__info-col:has(.wm-plan) .market-buy__actions{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(125px,1fr))!important;gap:10px!important}
@media(max-width:500px){
 [data-wm-choice] label.pcp-option{padding:8px 10px!important;gap:7px!important;font-size:14px}
 .store-product-page__info-col:has(.wm-plan) .service-request-actions>div:first-child span{width:30px}
}
}}
@layer studio{@scope(html.wm-inner){
.store-products-wrap:has(.wm-hits) :is(.store-products-empty,.empty-state,[class*=empty]),.store-search-result[data-wm-replaced],.store-search-result:has(.wm-suggestion)>:not(.wm-suggestion){display:none!important}
.store-products-wrap .store-products-grid.wm-hits{grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))!important;gap:22px!important;margin-bottom:22px}
.wm-hits .store-product-card__media :is(a,img){display:block;width:100%;height:100%;object-fit:contain}
.wm-hits .store-product-card__body{align-items:stretch!important}
.wm-fallback{width:min(92%,1300px);margin:36px auto}
.wm-suggestion{display:flex;align-items:center;gap:9px;width:100%;font:700 15px/1.45 WmText,Tahoma,sans-serif;color:white;flex-wrap:wrap;padding:6px 0}
.wm-suggestion img{width:54px;height:54px;object-fit:contain}
.wm-suggestion strong{margin-inline-start:auto;white-space:nowrap}
.wm-suggestion .wm-options{font-size:12px;gap:3px;margin-top:3px}
.store-search-dialog .wm-aliases:has(.wm-suggestion){height:auto!important;max-height:38vh!important}
@media(max-width:500px){
 .store-product-page__info-col:has(.wm-plan) .service-request-actions.market-quantity{grid-template-columns:repeat(2,minmax(0,1fr))}
 .store-product-page__info-col:has(.wm-plan) .market-buy__actions:has(>.product-apple-pay){grid-template-columns:repeat(2,minmax(0,1fr))!important}
 .store-product-page__info-col:has(.wm-plan) .market-buy__actions button{font-size:14px!important}
 .wm-suggestion img{width:40px;height:40px}
 .wm-suggestion .wm-options bdi{padding-inline:3px}
}
}}

/* Picture links share the category badge. Keep the bottom line of the art clear. */
@layer studio{@scope(html.wm-inner){
.store-page-slot :is(.store-product-card,.related-products__card)[data-wm-picture],
.wm .wm-list>.wm-product:not([hidden]){
 padding:0!important;border:0!important;background:none!important;box-shadow:none!important;
 overflow:visible!important;height:auto!important;min-width:0;align-self:start;position:relative
}
.store-page-slot [data-wm-picture]>.store-product-card__media{
 width:100%!important;aspect-ratio:1!important;margin:0!important;padding:0!important;
 overflow:visible!important;background:none!important;border:0!important;flex:none!important
}
.store-page-slot .store-product-card:has(>.store-product-card__media a[href]:is([href*="/p/"],[href*="/product/"]) img)>.store-product-card__body,
.store-page-slot [data-wm-picture]>:not(.store-product-card__media,.wm-picture),
.store-page-slot [data-wm-picture]>.store-product-card__media>:not(.wm-picture),
.store-page-slot .wm-picture>:not(img,.wm-shop),
.store-page-slot [data-wm-picture]::before,.store-page-slot [data-wm-picture]::after{display:none!important}
.wm .wm-list .wm-product>a.wm-picture,.store-page-slot [data-wm-picture] a.wm-picture{
 display:block!important;position:relative!important;container-type:inline-size;
 width:100%!important;height:auto!important;aspect-ratio:1!important;margin:0!important;padding:0!important;
 border:0!important;border-radius:0!important;overflow:visible!important;background:none!important;
 color:white;text-decoration:none!important;outline-offset:5px
}
.wm .wm-list .wm-picture .wm-cover,.wm .wm-list .wm-picture img,
.store-page-slot [data-wm-picture] .wm-picture img{
 display:block!important;width:100%!important;height:100%!important;object-fit:contain!important;
 aspect-ratio:1;margin:0!important;overflow:visible!important;border-radius:0!important;transform:none!important
}
.wm .wm-list a.wm-picture .wm-shop,.store-page-slot a.wm-picture .wm-shop{
 display:flex;align-items:center;justify-content:center;gap:.4em;background:#fff!important;color:#070707!important;
 border-radius:clamp(7px,3cqw,9px)!important;position:absolute;z-index:2;bottom:clamp(-3px,4cqw - 11px,6px)!important;left:50%;transform:translate(-50%,50%);
 padding:0 .78em;font:900 clamp(12px,6cqw,21px)/2.1 WmHead,Tahoma,sans-serif!important;
 white-space:nowrap;min-height:clamp(29px,12cqw,34px)!important
}
a.wm-picture .wm-shop svg{width:1.05em!important;height:1.05em!important;stroke-width:2.4;fill:none!important}
a.wm-picture:focus-visible{outline:2px solid white!important}
@media(hover:hover){
 .wm .wm-list a.wm-picture:not([data-wm-out]):hover .wm-shop,
 .store-page-slot a.wm-picture:not([data-wm-out]):hover .wm-shop{background:var(--red,#ff2a1d)!important}
}
.wm .wm-best .wm-list,.store-page-slot .store-products-wrap .store-products-grid:has(>[data-wm-picture]){
 column-gap:clamp(10px,1.25vw,24px)!important;row-gap:clamp(40px,4vw,68px)!important;
 padding:6px 0 34px!important;overflow:visible!important
}
.store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid:has(>[data-wm-picture]){
 grid-template-columns:repeat(6,minmax(0,1fr))!important
}
.store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid>[data-wm-picture][data-wm-span]{
 grid-column:span 2!important;width:100%!important;max-width:none!important
}
.store-page-slot .store-products-wrap .store-products-grid:has(>[data-wm-picture]):has(> :only-child){
 grid-template-columns:minmax(0,400px)!important;justify-content:center!important
}
.store-page-slot :has(>.related-products__card[data-wm-picture]){padding-block:10px 32px!important}
@media(min-width:921px){
 .store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid>[data-wm-picture][data-wm-span="1"]{grid-column:3/span 2!important}
 .store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid>[data-wm-picture][data-wm-pair]{grid-column:2/span 2!important}
}
@media(max-width:920px){
 .store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid:has(>[data-wm-picture]){grid-template-columns:repeat(4,minmax(0,1fr))!important}
 .store-page-slot .store-products-wrap .store-products-grid.wm-film-grid.wm-film-grid>[data-wm-picture][data-wm-wide]{grid-column:2/span 2!important}
 .store-page-slot .store-products-wrap .store-products-grid.wm-hits:has(>[data-wm-picture]:nth-child(2)){
  grid-template-columns:repeat(2,minmax(0,1fr))!important
 }
}
}}
`;var bo=".pcp-option input[type=radio]",$e=new WeakMap,ze=!1,Ie='[data-wm-action="cart"],[data-wm-action="buy"],.product-apple-pay,.phys-pd-secondary-btn,.market-buy__primary,.market-quantity__extra,.service-request-actions>button:not([aria-label])';function Ne(t){return t.querySelector(".service-request-fields input[type=email],input[type=email]")||[...t.querySelectorAll("label")].find(e=>e.textContent.includes("إيميلك للتفعيل"))?.control}function We(t){t.removeAttribute("aria-invalid"),t.removeAttribute("aria-errormessage"),t.parentElement.querySelector(".wm-email-error")?.remove()}function Pe(t){let e=Ne(t);if(!e)return;let o=t.querySelector(".pcp-group[data-wm-choice] input:checked")?.value.includes("إيميلك")||!1,r=e.closest(".service-request-fields");return(r&&r.querySelectorAll("input,select,textarea").length===1?r:e.parentElement).toggleAttribute("data-wm-skip",!o),e.required=o,o||(We(e),e.value&&(e.value="",e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))),o?e:null}function xo(t){let e=t.target,o=t.type==="click"?e.closest?.(Ie):t.submitter;if(t.type==="click"&&!o)return;let r=document.querySelector('.store-product-page__info-col:has(.pcp-group:is([data-wm-choice="84"],[data-wm-choice="87"]) input:checked)');if(!r)return;let s=i=>i&&(r.contains(i)||i.closest(".market-buy-dock,.market-buy,.service-request-actions")||i.closest(".store-page-slot")===r.closest(".store-page-slot")&&i.matches(Ie))&&!i.closest(".store-product-card,.related-products,.store-header,.market-quantity__stepper");if(t.type==="invalid"){if(e!==Ne(r))return}else if(o){if(!s(o))return}else if(!s(e)&&!e.contains(r)&&!e.querySelector(".market-buy-dock"))return;let n=Pe(r);if(!n||n.value.trim()&&n.validity.valid&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.value.trim()))return;t.preventDefault(),t.stopImmediatePropagation();let a=n.parentElement.querySelector(".wm-email-error");a||(a=document.createElement("p"),a.className="wm-email-error",a.id="wm-email-error",a.role="alert",n.after(a)),a.textContent=n.value.trim()?"اكتب بريدًا إلكترونيًا صحيحًا للتفعيل.":"أدخل إيميلك للتفعيل قبل متابعة الشراء.",n.setAttribute("aria-invalid","true"),n.setAttribute("aria-errormessage",a.id),n.focus({preventScroll:!0}),n.scrollIntoView({block:"center",behavior:"instant"})}function yo(){if(!ze){ze=!0;for(let t of["click","submit","invalid"])document.addEventListener(t,xo,!0);document.addEventListener("input",t=>{t.target.getAttribute?.("aria-errormessage")==="wm-email-error"&&We(t.target)})}}function je(t,e,o){let r=e.querySelector("input:checked");(o==84||o==87)&&Pe(t);let s=nt(o,r?.value),n=t.closest(".store-product-page__grid")?.querySelector(".store-product-page__main-stage img");if(!s||!n)return;let a=WAMD_ASSETS+s+"-640.avif";(n.src!==a||n.hasAttribute("srcset"))&&(n.removeAttribute("srcset"),n.src=a);let i=t.querySelector("h1")?.textContent+" — "+r.value;n.alt!==i&&(n.alt=i)}function Fe(t,e){if(!et[e])return!1;let o=[...t.querySelectorAll(".pcp-group")].find(p=>p.querySelector("legend")?.textContent.includes("اختر اشتراكك")),r=[...o?.querySelectorAll(bo)||[]];if(!r.length)return!1;let s=_(e),n=B(s);o.dataset.wmChoice=e,(e==84||e==87)&&yo();for(let p of r){let d=n?.find(g=>g.label===p.value)?.price;if(!Number.isFinite(d)||!Number.isFinite(s?.price))continue;let l=p.closest("label"),u=l.querySelector(".wm-total");u||(u=document.createElement("strong"),u.className="wm-total",l.append(u));let h=zt((Math.round(s.price*100)+Math.round(d*100))/100);u.textContent!==h&&(u.textContent=h)}let a=Number(new URLSearchParams(location.search).get("plan")),i=r.find(p=>!p.disabled&&nt(e,p.value)===a),c=r.find(p=>p.checked&&!p.disabled),m=i||c||r.find(p=>!p.disabled);return m&&$e.get(o)!==e+":"+a&&($e.set(o,e+":"+a),o.hasAttribute("data-wm-listening")||(o.toggleAttribute("data-wm-listening",!0),o.addEventListener("change",()=>je(t,o,o.dataset.wmChoice))),m.checked||m.click()),je(t,o,e),!0}var Re='<svg viewBox="0 0 32 36" width="24" height="27" fill="none" aria-hidden="true"><path d="M9 20L4 33l6-2 3 4 3-11 3 11 3-4 6 2-5-13" fill="#af7426" stroke="#ffdf93"/><circle cx="16" cy="13" r="12" fill="#744111" stroke="#ffe2a0" stroke-width="2"/><circle cx="16" cy="13" r="9" fill="#f5c96f"/><path d="m11 13 3 3 6-6" stroke="#4b2704" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg>';function vo(t){if(t){for(let e of t.querySelectorAll(":scope>h3")){let o=e.textContent.trim(),r=o==="وش يوصلك؟"?"included":o==="ضمان ذهبي يوم بيوم"?"gold":/^(التفعيل والتسليم|تسليم سريع على واتسابك)$/.test(o)?"delivery":o==="قبل ما تطلب"?"before":"";r&&(e.dataset.wmSection=r,!e.querySelector("svg")&&["gold","delivery"].includes(r)&&e.insertAdjacentHTML("afterbegin",r==="gold"?Re:ft))}t.toggleAttribute("data-wm-copy",!!t.querySelector("[data-wm-section]"))}}function De(t){let e=t.querySelector(".store-product-page__info-col"),o=/^\/(?:product|p)\/.*-(\d+)\/?$/.exec(location.pathname)?.[1],r=q(o),s=e?.querySelector(".service-price-row"),n=t.querySelector(".wm-plan");if(!s||!r||dt(o)){n?.remove();return}vo(t.querySelector(".product-description"));let i=Fe(e,o)||B(_(o))?[]:lt.filter(p=>p.service===r.service&&$(_(p.id))&&Number.isFinite(_(p.id).price)),c=JSON.stringify([o,i.map(p=>[p.id,_(p.id).price,_(p.id).slug])]);if(n&&n.previousElementSibling===s&&n.dataset.key===c)return;let m=document.createElement("div");if(m.className="wm-plan",m.dataset.key=c,m.innerHTML='<div class="wm-promises"><span>'+ft+"تسليم سريع على واتسابك</span><span>"+Re+"ضمان ذهبي طول المدة</span></div>",i.length>1&&i.includes(r)){let p=document.createElement("div");p.className="wm-variants",p.setAttribute("role","group"),p.setAttribute("aria-label","خيارات الاشتراك");for(let d of i){let l=document.createElement("a"),u=document.createElement("span"),h=document.createElement("strong"),g=_(d.id);l.href=$(g),u.textContent=(d.title.endsWith("VIP")?"VIP · ":"")+d.duration+" · "+d.type,h.textContent=zt(g.price),l.append(u,h),d===r&&l.setAttribute("aria-current","page"),p.append(l)}m.append(p)}n?.remove(),s.after(m)}var Oe=`.wm .wm-panorama{position:relative;isolation:isolate;direction:rtl;margin:clamp(18px,2.7vw,52px) 0 clamp(12px,1.7vw,30px);background:#000}
.wm .wm-window{position:relative;overflow:clip;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.wm .wm-take{position:relative;width:min(82vw,1500px);aspect-ratio:5/2;margin:auto;container-type:inline-size;direction:ltr}
.wm .wm-chapter{position:absolute;inset:0;display:block;direction:rtl;touch-action:pan-y pinch-zoom;will-change:transform;cursor:grab}
.wm .wm-window[data-dragging] .wm-chapter{cursor:grabbing}
.wm .wm-chapter:focus-visible{outline:3px solid white;outline-offset:-5px;box-shadow:none}
.wm .wm-chapter picture,.wm .wm-chapter img{width:100%;height:100%;pointer-events:none}
.wm .wm-window:after{content:"";position:absolute;inset:0;pointer-events:none;--side:max(9vw,50% - 750px);background:linear-gradient(90deg,#000a,transparent calc(var(--side) + 1%),transparent calc(99% - var(--side)),#000a)}
.wm .wm-points{position:absolute;top:44%;left:74%;width:42%;transform:translateX(-50%);display:grid;justify-items:center;gap:.47cqw;font:500 clamp(14px,2.25cqw,35px)/1.4 var(--text);color:#fff;text-shadow:0 2px 3px #000,0 0 9px #000,0 0 20px #000;pointer-events:none}
.wm .wm-points span{white-space:nowrap}
.wm .wm-chapter:nth-child(3) .wm-points{left:71%;font-size:clamp(13px,2.06cqw,32px);gap:.69cqw}
.wm .wm-chapter:first-child .wm-points{top:68%;width:46%;font-size:clamp(14px,2.22cqw,38px);font-weight:700}
.wm .wm-chapter:first-child .wm-points span{display:flex;align-items:center;gap:.6em}
.wm .wm-chapter:first-child .wm-points span:before,.wm .wm-chapter:first-child .wm-points span:after{content:"";width:.55em;height:1px;background:linear-gradient(90deg,#fff,transparent)}
.wm .wm-chapter:first-child .wm-points span:after{transform:rotate(180deg)}
.wm .wm-nudge{width:48px;height:58px;display:grid;place-items:center;position:absolute;top:50%;transform:translateY(-50%);z-index:1;filter:drop-shadow(0 2px 5px #000)}
.wm .wm-nudge[data-shift="1"]{left:max(4.5vw,50% - 375px - 25vw);translate:-50%}
.wm .wm-nudge[data-shift="-1"]{right:max(4.5vw,50% - 375px - 25vw);translate:50%}
.wm .wm-nudge[data-shift="-1"] svg{transform:rotate(180deg)}
.wm .wm-nudge:hover{color:var(--red)}
.wm .wm-marks{display:flex;justify-content:center;gap:0;margin-top:4px}
.wm .wm-marks button{display:grid;place-items:center;width:44px;height:44px}
.wm .wm-marks button:after{content:"";display:block;width:8px;height:8px;transform:skew(-23deg);background:#79797d;transition:width .3s,background .3s}
.wm .wm-marks button[aria-current=true]:after{width:30px;background:var(--red)}
@media(max-width:767px){
 .wm .wm-take{width:88vw;aspect-ratio:4/5}
 .wm .wm-window:after{--side:6vw}
 .wm .wm-nudge{display:none}
 .wm .wm-chapter .wm-points,.wm .wm-chapter:nth-child(3) .wm-points{top:74.5%;left:50%;width:100%;font-size:4.85cqw;gap:1cqw;line-height:1.31}
 .wm .wm-chapter:nth-child(3) .wm-points{top:73%;font-size:4.48cqw;gap:1cqw}
 .wm .wm-chapter:first-child .wm-points{top:87%;left:50%;width:100%;font-size:4.92cqw}
 .wm .wm-marks{margin-top:0}
}
`;function He(t,e){let o=t.querySelector(".store-footer__main");if(!o)return;let r=o.querySelector(".store-footer__column nav");if(r&&!r.querySelector(".wm-destinations")){let a=document.createElement("div");a.className="wm-destinations",a.innerHTML='<a href="/">الرئيسية</a>'+xt.map(([i,c,m,p])=>`<a href="/category/${p}${["xbox","steam"].includes(i)?"#"+i:""}">${c} ${m}</a>`).join("")+'<a href="/orders">طلباتي</a>',r.prepend(a)}let s=o.querySelector(".store-footer__contact-list");if(s&&!s.querySelector(".wm-chat")){let a=document.createElement("a");a.href=ut,a.className="wm-chat",a.innerHTML=ft+" كلّمنا على واتساب",s.prepend(a)}let n=o.querySelector(".store-footer__brand");if(n||(n=document.createElement("section"),n.className="store-footer__brand",o.prepend(n)),!n.querySelector("img")){let a=document.createElement("a"),i=document.createElement("img");a.className="store-footer__identity",a.href="/",i.alt="ومض",i.width=104,i.height=71,i.src=e+"wordmark.svg",a.append(i),n.prepend(a)}n&&!n.querySelector(".wm-motto")&&n.insertAdjacentHTML("beforeend",'<p class="wm-motto">كل المتعة في مكان واحد</p>')}var te=t=>/^\/catalog\/?$/.test(t),Rt=t=>new URLSearchParams(t.search).get("q")?.trim(),kt=t=>t.toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)).replace(/[\u064b-\u065fـ]/g,"").replace(/[:+|·\s-]+/g," ").trim(),ee={netflix:"netflix نتفليكس نتفلكس",shahid:"shahid shahed شاهد",osn:"osn plus أوسن او اس ان",disney:"disney plus ديزني",prime:"prime video amazon امازون برايم فيديو",youtube:"يوتيوب يو تيوب بريميوم youtube you tube premium","ملف خاص":"private profile individual","ملف مشترك":"shared profile مشترك","على إيميلك":"email e-mail mail ايميل بريدك بريد شخصي","حساب كامل":"full account entire",شهر:"month monthly 1 شهر واحد","3 أشهر":"3 months ثلاثة ثلاث شهور","6 أشهر":"6 months ستة ست شهور",سنة:"1 year annual سنوي عام 12 شهر"};function St(t){let e=kt(t);if(!e)return[];let o=e.split(" "),r=[];for(let s of lt){let n=q(s.id),a=_(n.id),i=$(a);if(!i||mt(n.id))continue;let c=ot(n),m=kt([c,"اشتراك",ee[n.service],...(n.variants||[n]).flatMap(p=>[p.title,p.type,p.duration,ee[p.type],ee[p.duration]]),...(B(a)||[]).map(p=>p.label),a.name].join(" "));o.every(p=>m.includes(p))&&r.push([c,"",i,n.id])}for(let s of E){let[n,a,,i]=s,c=_(i),m=$(c);!q(i)&&m&&[Z[i],n,a].some(p=>p&&kt(p).includes(e))&&r.push([n,a,m,i])}return r}function ko(t,e){let o=e.filter(([,,,c])=>q(c)&&!t.querySelector('.store-products-grid:not(.wm-hits) .store-product-card [data-companion-id="'+c+'"]')),r=o.filter(([,,,c])=>q(c).tags),s=t.querySelector(".wm-hits");if(!r.length)s?.remove();else{s||(s=document.createElement("div"),s.className="store-products-grid wm-hits",t.querySelector(".wm-search-title").after(s));let c=JSON.stringify(r.map(([,,,m])=>[m,_(m).price,_(m).slug,_(m).soldOut]));s.dataset.key!==c&&(s.dataset.key=c,s.replaceChildren(...r.map(([,,,m])=>_t(_(m)))))}let n=o.filter(([,,,c])=>!q(c).tags),a=t.querySelector(".wm-matches");if(!n.length){a?.remove();return}let i=JSON.stringify(n);a?.dataset.key!==i&&(a||(a=document.createElement("div"),a.className="wm-matches",t.querySelector(".wm-search-title").after(a)),a.dataset.key=i,a.replaceChildren(...n.map(([c,,m,p])=>{let d=document.createElement("a"),l=document.createElement("img"),u=document.createElement("strong");return d.href=m,l.alt="",l.src=WAMD_ASSETS+p+"-400.avif",u.textContent=V(_(p).price),d.append(l,c,u),d})))}function Ot(){let t=document.querySelector(".store-search-overlay .store-search-input,.store-search-dialog .store-search-input"),e=t?.closest(".store-search")||t?.parentElement,o=t?.closest(".store-search-dialog,.store-search-overlay"),r=e?.nextElementSibling;r?.matches(".wm-aliases")||(r=null);for(let i of document.querySelectorAll(".wm-aliases"))i!==r&&i.remove();if(!t)return;for(let i of o.querySelectorAll(".store-search-result[href]")){let c=i.pathname.match(/-(\d+)\/?$/)?.[1];i.toggleAttribute("data-wm-replaced",mt(c));let m=q(c),p=i.querySelector(".wm-suggestion");if(!m?.tags){p?.remove();continue}Be(i,m)}let s=o.querySelectorAll(".store-search-result[href]:not([data-wm-replaced])"),n=St(t.value).filter(([,,,i])=>!o.querySelector('a:not(.wm-aliases a)[href$="-'+i+'"]')).slice(0,Math.max(0,4-s.length)),a=JSON.stringify(n);if(!n.length){r?.remove();return}r?.dataset.key!==a&&(r||(r=document.createElement("div"),r.className="wm-aliases",e.after(r),r.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&i.button===0&&!i.metaKey&&!i.ctrlKey&&!i.shiftKey&&!i.altKey&&i.preventDefault()},!0),r.addEventListener("click",i=>{i.target.closest?.("a")&&i.button===0&&!i.metaKey&&!i.ctrlKey&&!i.shiftKey&&!i.altKey&&i.stopPropagation()},!0)),r.dataset.key=a,r.toggleAttribute("data-wm-many",n.length>2&&n.every(i=>q(i[3])?.service===q(n[0][3])?.service)),r.replaceChildren(...n.map(([i,,c,m])=>{let p=document.createElement("a");p.href=c;let d=q(m);return d?.tags?Be(p,d):p.textContent=d?i:Z[m]+" · "+i,p})))}function Be(t,e){let o=rt(e)+V(_(e.id).price),r=t.querySelector(".wm-suggestion"),s=e.id+o;if(r?.dataset.key===s)return;let n=document.createElement("span");n.className="wm-suggestion",n.dataset.key=s,n.innerHTML='<img alt=""><span>'+e.title+he(e)+"</span><strong></strong>",n.firstChild.src=WAMD_ASSETS+Y(e)+"-400.avif",n.lastChild.textContent=o,r?.remove(),t.append(n)}var oe,re=0,ae=!1;function Dt(t,e=!1){let o=t?.trim();if(!o||ae)return!1;let r="/catalog?q="+encodeURIComponent(o);return location.pathname==="/catalog"&&Rt(location)===o||(ae=!0,location[e?"replace":"assign"](r)),!0}function So(){document.documentElement.dataset.wmSearchBound||(document.documentElement.dataset.wmSearchBound="1",window.addEventListener("pageshow",()=>{ae=!1}),document.addEventListener("keydown",t=>{let e=t.target.closest?.(".store-search-input");e&&t.key==="Enter"&&e.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Dt(e.value))},!0),document.addEventListener("click",t=>{let e=t.target.closest?.(".store-search-btn,.store-search-icon"),o=e?.closest(".store-search")?.querySelector(".store-search-input");e&&o?.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Dt(o.value))},!0))}function ie(){So();let t=te(location.pathname),e=Rt(location);if(location.pathname==="/"&&e)return Dt(e,!0),!0;if(t&&!e)return clearTimeout(re),re=setTimeout(()=>{te(location.pathname)&&!Rt(location)&&location.replace("/#wm-categories")},180),!0;clearTimeout(re),document.documentElement.classList.toggle("wm-results",t);for(let a of document.querySelectorAll('a[href*="/catalog"]'))a.origin!==location.origin||!te(a.pathname)||Rt(a)||(a.href="/#wm-categories",/^(كل المنتجات|الكتالوج|جميع المنتجات)$/.test(a.textContent.trim())&&(a.hidden=!0),a.dataset.wmRouted||(a.dataset.wmRouted="1",a.addEventListener("click",i=>{a.getAttribute("href")==="/#wm-categories"&&i.stopImmediatePropagation()},!0)));if(location.pathname!=="/"||location.hash!=="#wm-categories")oe=null;else{let a=document.querySelector("#wm-categories");a&&oe!==a&&(oe=a,requestAnimationFrame(()=>a.scrollIntoView({behavior:"instant"})))}let o=document.querySelector(".store-page-slot"),r=t&&o?.querySelector(".store-products-wrap:not(.wm-fallback)"),s=document.querySelector(".wm-fallback");!t||r||!o?s?.remove():St(e).some(([,,,a])=>q(a))?(r=s||document.createElement("section"),r.className="store-products-wrap wm-fallback",r.isConnected||o.prepend(r)):s?.remove();let n=document.querySelector(".wm-search-title");if(n&&n.parentNode!==r&&(n.parentNode?.querySelectorAll(".wm-hits,.wm-matches").forEach(a=>a.remove()),n.remove()),r&&!r.querySelector(".wm-search-title")){let a=document.createElement("h2");a.className="wm-search-title",a.textContent="نتائج البحث",r.prepend(a)}if(r){let a=St(e);ko(r,a),a.length===1&&!q(a[0][3])&&!r.querySelector(".store-product-card")&&r.querySelector(".store-products-empty,.empty-state,[class*=empty]")&&kt(e)!==kt(a[0][0])&&Dt(a[0][0],!0)}return!1}var Ve=new Map,H;function qo(){let t=window.navigation?.currentEntry?.key;if(t)return"wm.y."+t;let e=history.state?.position;return Number.isSafeInteger(e)?"wm.y.vue."+e:null}function Ao(t){if(!t){let e=history.state?.__wmListingY;return Number.isFinite(e)&&e>=0?e:void 0}try{let e=sessionStorage.getItem(t);if(e!==null&&Number.isFinite(+e)&&+e>=0)return+e}catch{}return Ve.get(t)}function Eo(t,e){if(!(!t||!Number.isFinite(e))){Ve.set(t,e);try{sessionStorage.setItem(t,String(e))}catch{}}}function qt(){H?.close(),H=null}function Ue(t,e){let o=location.pathname;if(!o.startsWith("/category/")&&o!=="/catalog"&&o!=="/catalog/"){qt();return}let r=qo(),s=location.href;if(H?.url===s&&H.key===r&&!t?.persisted){H.layout?.();return}let n=H&&H.path===o&&H.hash!==location.hash,a=t?.persisted||t?.navigationType==="traverse"||t?.type==="popstate"||e&&performance.getEntriesByType("navigation")[0]?.type==="back_forward";qt();let i=a?Ao(r):n?void 0:0,c=new AbortController,m={signal:c.signal,passive:!0,capture:!0},p=Math.max(0,scrollY),d=i!==void 0;function l(){!d&&s===location.href&&(p=Math.max(0,scrollY))}function u(){c.abort(),Eo(r,p)}if(H={key:r,url:s,path:o,hash:location.hash,close:u},window.navigation?.addEventListener("navigate",l,m),window.addEventListener("click",l,m),!r){let v,L=()=>{if(clearTimeout(v),s!==location.href||d)return;l();let S=history.state;if(!(S!==null&&(!Number.isFinite(S?.__wmListingY)||Object.keys(S).length!==1))&&S?.__wmListingY!==p)try{history.replaceState({__wmListingY:p},"")}catch{}};window.addEventListener("scroll",()=>{clearTimeout(v),v=setTimeout(L,90)},{signal:c.signal,passive:!0});for(let S of["scrollend","click","pagehide"])window.addEventListener(S,L,m);c.signal.addEventListener("abort",()=>clearTimeout(v))}if(window.addEventListener("pagehide",()=>{l(),qt()},m),window.addEventListener("scroll",()=>{d?b():l()},{signal:c.signal,passive:!0}),!d)return;let h=new AbortController,g,x,f,k=!1;function y(){d&&(d=!1,H.layout=null,h.abort(),x?.disconnect(),clearTimeout(f),cancelAnimationFrame(g),c.signal.aborted||l())}function b(){if(!d||s!==location.href)return;let v=a&&document.querySelector(".store-page-slot :is(.store-home,.store-products-wrap,.store-products-grid)");if(a&&!v)return;let L=Math.max(0,document.scrollingElement.scrollHeight-document.documentElement.clientHeight),S=Math.min(i,L);Math.abs(scrollY-S)>.5&&window.scrollTo({top:S,behavior:"instant"}),p=S,!k&&L>=i&&(!a||v.querySelector(".store-product-card"))&&(k=!0,clearTimeout(f),f=setTimeout(y,2500))}c.signal.addEventListener("abort",y,{once:!0});for(let v of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown"])window.addEventListener(v,y,{signal:h.signal,capture:!0,passive:!0});f=setTimeout(()=>{b(),y()},a?8e3:2500),x=new ResizeObserver(b),x.observe(document.body),H.layout=()=>{g||(g=requestAnimationFrame(()=>{g=0,b()}))},H.layout()}var To=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function Ke(t){let e=t.textContent.trim(),o=e.split(/\s+—\s+/u);if(o.length===2&&/^[\p{L}\p{N}]/u.test(o[0])&&/[A-Za-z0-9]/.test(o[0])&&/^\p{Script=Arabic}/u.test(o[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(e)&&!t.querySelector("button,input,svg,img")){let[s,n]=o;t.dataset.wmName!==s&&(t.dataset.wmName=s),t.dataset.wmDetail!==n&&(t.dataset.wmDetail=n)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function Ye(){for(let t of document.querySelectorAll(".store-search-result__content strong"))Ke(t)}var st;function wt(){st?.abort(),st=null}function Lo(t,e,o){if(st?.target===e&&st.second===o&&st.bar.isConnected){st.update();return}wt();let r=st=new AbortController,{signal:s}=r,n=document.createElement("aside");n.className="wm-return",n.dir="rtl",n.hidden=!0,n.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let a=n.querySelector("bdi"),i=n.querySelector("strong"),c=e.closest(".service-request-actions,.market-buy__actions")||e,m=t.closest(".store-shell")?.querySelector(".store-header"),p;function d(){p=0;let h=e.getBoundingClientRect(),g=o?.isConnected?o.getBoundingClientRect():h,x=Math.min(h.top,g.height?g.top:h.top),f=Math.max(h.bottom,g.bottom),k=document.querySelector(".market-buy-dock,.aj-pd-bar"),y=t.querySelector(".service-request-fields,input[type=email]")?.getBoundingClientRect(),b=!!(t.querySelector(".wm-plan")&&f>(m?.getBoundingClientRect().bottom||0))||!!(y&&y.bottom>0&&y.top<innerHeight)||!h.height||!!(k?.getClientRects().length&&getComputedStyle(k).position==="fixed")||!i.textContent||!a.textContent||f>(m?.getBoundingClientRect().bottom||0)&&x<innerHeight;n.hidden!==b&&(n.hidden=b)}function l(){p||(p=requestAnimationFrame(d))}r.target=e,r.second=o,r.bar=n,r.update=()=>{let h=t.querySelector("h1"),g=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),x=h?.dataset.wmName||h?.textContent.trim()||"",f=g?.textContent.trim()||"",k=f&&/[0-9٠-٩]/.test(f)?f+(/[ر﷼]|SAR/.test(f)?"":" ر.س"):"",y=x.endsWith("+")?x+"‎":x;a.textContent!==y&&(a.textContent=y),i.textContent!==k&&(i.textContent=k),l()},n.querySelector("button").onclick=()=>{e.isConnected&&(c.scrollIntoView({block:"center",behavior:"instant"}),e.focus({preventScroll:!0}),d())};let u=new ResizeObserver(l);u.observe(t),u.observe(c),u.observe(document.body);for(let h of["scroll","resize","pageshow"])window.addEventListener(h,l,{passive:!0,signal:s});s.addEventListener("abort",()=>{u.disconnect(),cancelAnimationFrame(p),n.remove()}),document.body.append(n),r.update()}var ne;function Ze(t){location.hash!=="#wm-buy"&&(ne=null);for(let s of t.querySelectorAll(To))Ke(s);let e=t.querySelector(".store-product-page__info-col"),o,r;if(e)for(let s of e.querySelectorAll("button,a[role=button]")){let n=s.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),a=/^شراء (الآن|الان|سريع)$/.test(n)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(n)?"cart":"";a!==s.dataset.wmAction&&(a?s.dataset.wmAction=a:s.dataset.wmAction&&delete s.dataset.wmAction),!(!a||!s.getClientRects().length||s.matches(":disabled,[aria-disabled=true]"))&&(a==="cart"?o=s:r=s)}if(location.hash==="#wm-buy"&&(o||r)&&ne!==e){ne=e;let s=e.querySelector(".pcp-group[data-wm-choice]")||e.querySelector(".service-request-fields input:not(:disabled),input[type=email]:not(:disabled)")||e.querySelector("select:not(:disabled),.pcp-option:not(:disabled),input[required]:not(:disabled)")||r||o;requestAnimationFrame(()=>{if(!s.isConnected||location.hash!=="#wm-buy")return;s.scrollIntoView({block:"center",behavior:"instant"}),(s.querySelector("input:checked:not(:disabled)")||s.querySelector("input:not(:disabled)")||s).focus({preventScroll:!0})})}(o||r)&&matchMedia("(max-width:767px)").matches?Lo(e,o||r,r):wt()}var Ge=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var Je=`@layer studio{@scope (html.wm-inner){/* Opening */
.wm-opening{position:relative;isolation:isolate;container-type:inline-size;width:min(88%,1230px);aspect-ratio:4.8;margin:clamp(88px,9.8vw,143px) auto 24px}
.wm-horizon,.wm-horizon:before{position:absolute;inset:0;background:linear-gradient(160deg,#eee,#494949 27%,#eee 48%,#454545 74%,#ddd);clip-path:polygon(4% 0,100% 0,100% 100%,0 100%,0 21%);border-radius:0 5cqw 5cqw 5cqw}
.wm-horizon:before{content:"";inset:1.5px;background:radial-gradient(ellipse 37% 160% at 29% 75%,#f12a19ad,transparent 80%),linear-gradient(110deg,transparent 24%,#0a0a0b 58%,#1118),var(--wa-scene) center/cover}
.wm-figure{position:absolute;left:11%;bottom:0;width:29%;mask-image:linear-gradient(black 76%,transparent);pointer-events:none}
.wm-figure img{display:block;width:100%}
.wm-opening h2{position:absolute;inset:0 6% 0 auto;display:grid;align-content:center;text-align:right;color:white;font:900 8.35cqw/1.06 var(--face);margin:0;text-shadow:0 4px 12px #0009}
.wm-opening h2 span{font:500 3.45cqw/1.45 WmText,Tahoma,sans-serif}
.wm-chip,.wm-slice{position:absolute;width:10%;left:-2%;bottom:9%;filter:drop-shadow(0 10px 8px #0008)}
.wm-slice{width:7%;left:46%;bottom:73%;rotate:18deg}

/* Overlays and footer */
.store-mobile-drawer,.auth-modal-card,.store-search-dialog,.store-search-results,.terra-toast-item{background:#101012!important;border:1px solid #ffffff35!important;color:white!important;--dash-text:#fff;--dash-muted:#ccc;--dash-text-secondary:#ddd}
.store-mobile-drawer__header,.auth-modal-header,.store-search-dialog__head{background:linear-gradient(90deg,#0007,#000d),var(--wa-scene) center/cover!important;padding:22px 16px!important;border-bottom:1px solid #ffffff32!important}
.store-mobile-drawer__login,.store-mobile-drawer__link,.store-search-result,.auth-input-shell,.store-search-input{border:1px solid #ffffff24!important;border-radius:14px!important;background:#070708!important;color:#fff!important;min-height:48px!important}
.store-mobile-drawer__link{margin-bottom:6px!important}
.store-mobile-drawer__brand-logo{height:50px!important;width:74px!important}
.store-mobile-drawer__support,.store-mobile-drawer__close,.auth-modal-close,.store-search-dialog__head button,.terra-toast-close{min-width:44px!important;min-height:44px!important;border:1px solid #ffffff35!important;border-radius:50%!important;background:#101012!important;color:#fff!important}
.auth-modal-backdrop,.store-search-overlay{background:#000b!important;backdrop-filter:blur(6px)}
.auth-modal-content,.store-search-dialog{padding:18px!important}
.auth-modal-card,.store-search-dialog{border-radius:24px!important;overflow:auto!important;max-height:90dvh!important;width:min(94vw,580px)!important}
.auth-modal-header,.store-search-dialog__head{margin:-18px -18px 16px!important}
.store-search-result__content>strong{white-space:normal!important;line-height:1.55!important;overflow:visible!important}
.store-search-result__image{border-radius:9px!important;object-fit:contain!important}
.terra-toast-item{border-inline-start:4px solid #ff4033!important;border-radius:16px!important;box-shadow:0 8px 24px #000a!important}
.terra-toast-stack{z-index:100!important}

.store-search-result-skeleton :is(span,i,b),.legal-skeleton,.store-reviews__skeleton i{background:#ffffff14!important;border-radius:10px!important}
}}@layer studio{@scope(html.wm-inner){

.store-search-overlay,.auth-modal-backdrop{display:grid!important;place-items:center!important;position:fixed!important;inset:0!important;z-index:150!important;padding:12px!important}
.auth-modal-card,.store-search-dialog{position:relative!important;inset:auto!important;margin:auto!important;transform:none!important}
.auth-modal-card{max-width:450px!important}
.auth-modal-header,.store-search-dialog__head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:22px!important;font:900 21px/1.4 var(--face)!important}
.auth-modal-header{justify-content:center!important;padding-inline:56px!important}
.auth-modal-close{position:absolute!important;left:14px!important;top:12px!important;right:auto!important}
.auth-modal-content form{display:grid!important;gap:14px!important}
.auth-input-shell{display:flex!important;align-items:center!important;padding-inline:14px!important}
.auth-input-shell input{min-width:0!important;color:white!important;background:none!important}
.store-search-dialog .store-search{position:relative!important}
.store-search-dialog .store-search-input{padding:0 44px!important;width:100%!important;font-size:16px!important}
.store-search-dialog .store-search-icon{position:absolute!important;right:14px!important;top:15px!important}
.store-search-dialog .store-search-results{position:static!important;margin:12px auto 0!important;max-height:54dvh!important;border:0!important}
.store-search-result{display:grid!important;grid-template-columns:55px 1fr auto!important;align-items:center!important;gap:10px!important;padding:8px!important;margin:6px 0!important}
.store-search-result__image{width:55px!important;height:55px!important}
.store-search-results__all{min-height:44px!important;display:grid!important;place-items:center!important;color:#ff766b!important}
.terra-toast-stack{position:fixed!important;bottom:30px!important;left:4%!important;width:min(365px,92%)!important;right:auto!important}
.terra-toast-item{display:flex!important;align-items:center!important;gap:10px!important;padding:12px!important}
.terra-toast-copy{flex:1;color:white!important}
.terra-toast-action{min-height:44px!important;color:#ff786f!important}
.terra-toast-icon{color:#ff6558!important}
@media(max-width:767px){.terra-toast-stack{bottom:calc(86px + env(safe-area-inset-bottom))!important}}
.cart-layout{display:grid!important;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr)!important;gap:22px!important;align-items:start!important}
.cart-line{display:grid!important;grid-template-columns:clamp(64px,9vw,118px) minmax(0,1fr) auto!important;align-items:center!important;gap:14px!important;padding-block:16px!important;border-bottom:1px solid #ffffff24!important}
.cart-line h3,.cart-summary h2{font-size:18px!important;color:white!important;font-weight:700!important}
.cart-line__controls,.cart-line__qty,.cart-coupon,.cart-summary__total{display:flex!important;align-items:center!important;justify-content:space-between!important}
.cart-line__controls{justify-content:flex-start!important;margin-top:10px!important}
.cart-coupon,.cart-summary__total{margin:16px 0!important}
.cart-coupon__apply,.cart-coupon__input{padding:8px 14px!important}
.cart-line__remove{color:#ff766b!important}
.cart-line__image img{width:100%!important;object-fit:contain!important}
.cart-line__total{white-space:nowrap}
@media(max-width:900px){.cart-layout{grid-template-columns:minmax(0,1fr)!important}.cart-line{grid-template-columns:68px minmax(0,1fr)!important;gap:7px!important}.cart-line__total{grid-column:2}.cart-line h3{font-size:15px!important}.cart-line__qty button{padding:0!important}}
.pcp-options{display:flex!important;gap:8px!important;flex-wrap:wrap!important}
.pcp-option{display:flex!important;align-items:center!important;gap:8px!important;padding:8px 15px!important}
.product-body-split__tab{padding-inline:16px!important}
.product-body-split,.store-footer{scroll-margin-top:78px}
}}

@layer studio{@scope(html.wm-inner){
.auth-modal-card,.auth-modal-content,.auth-modal-card form,.auth-modal-card label,.auth-input-shell,.auth-modal-card input,.auth-modal-card [type=submit]{box-sizing:border-box!important;min-width:0!important;max-width:100%!important}
.auth-modal-card form{grid-template-columns:minmax(0,1fr)!important}
.auth-modal-card .auth-modal-content,.auth-modal-card [type=submit],.auth-modal-card input{width:100%!important;margin-inline:0!important}
.auth-modal-card input{font:500 16px WmText,sans-serif!important}
.auth-input-shell{height:auto!important;padding-block:8px!important}
.store-product-card__title,.store-product-page__info-col h1,.store-search-result__content strong,.cart-line h3,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.related-products__card>div>a,.store-search-result__content,.cart-line__title,.cart-upsell h3,.wm-body bdi{unicode-bidi:plaintext!important;font-family:WmText,Tahoma,sans-serif!important}
.store-product-card__title,.store-search-result__content strong,.cart-line h3,.related-products__card>div>a{display:block!important;text-align:right!important}
.store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.store-search-result__content strong{font-weight:700!important}
.store-header .wm-inner-audio .wm-tools{margin-inline:0!important;width:auto!important}
.store-header .wm-inner-audio .wm-music{margin-left:11px!important}

.related-products__card>div>a{min-height:0!important;overflow-wrap:break-word!important;white-space:normal!important}
.related-products__card>a:first-child img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important}

.cart-line__image{width:100%!important;height:auto!important;aspect-ratio:1}
.cart-line__controls{padding-top:0!important}
.store-product-card__button-label{overflow-wrap:break-word!important}
.store-search-result__aside{grid-column:3!important;grid-row:1!important;min-width:0!important}
.store-search-result__content{grid-column:2!important;grid-row:1!important}
.store-search-result__image{grid-column:1!important;grid-row:1!important}
@media(min-width:1001px){
}
@media(max-width:950px){.store-header .wm-inner-audio .wm-music{margin-left:0!important}}
@media(max-width:767px){
 .wm-opening{margin:clamp(53px,12vw,92px) auto 6px;aspect-ratio:2.95}
 .wm-horizon,.wm-horizon:before{clip-path:polygon(6% 0,100% 0,100% 100%,0 100%,0 18%);border-radius:0 8cqw 8cqw 8cqw}
 .wm-figure{width:43%;left:4%}
 .wm-opening h2{font-size:11.4cqw;right:5%}.wm-opening h2 span{font-size:5.05cqw}
 .wm-slice{bottom:82%;width:10%;left:48%}.wm-chip{width:13%;bottom:12%}


}
}}
@layer studio{@scope(html.wm-inner){
.store-header .wm-inner-audio .wm-tools{display:flex!important;width:max-content!important}
.store-header .store-header__main .wm-inner-audio{width:max-content!important}
.related-products__buy{background:#ff392d!important;color:#000!important}
.related-products__buy:is([disabled],[aria-disabled=true]){background:#28282a!important;color:white!important;opacity:1!important}
.wm-opening-games{margin-bottom:66px}
.wm-platform{display:flex;position:absolute;top:calc(100% + 14px);right:0;gap:8px}
.wm-platform a{display:grid;place-items:center;padding:0 20px;min-height:44px;border:1px solid #ffffff45;color:white;font:600 16px WmText,Tahoma,sans-serif;border-radius:14px 6px 14px 14px;background:#0e0e10;text-decoration:none}
.wm-platform a[aria-current=true]{background:white;color:#090909}
.wm-platform a:hover{border-color:#ff4b3e}
.wm-opening-games{z-index:12}
@media(max-width:767px){.wm-platform a{padding:0 13px;font-size:14px}}
}}

@layer studio{@scope(html.wm-inner){
@supports (content:attr(data-wm-name) / ""){
:is(.store-shell,.store-search-result__content) [data-wm-name][data-wm-detail]{display:block!important;font-size:0!important;line-height:0!important;direction:rtl!important;unicode-bidi:isolate!important;text-align:right!important;white-space:normal!important;overflow-wrap:anywhere!important}
[data-wm-name]::before,[data-wm-detail]::after{display:block;unicode-bidi:isolate;text-wrap:pretty;letter-spacing:normal;font:700 clamp(15px,1.22vw,19px)/1.4 WmText,Tahoma,sans-serif}
[data-wm-name]::before{content:attr(data-wm-name) / "";unicode-bidi:plaintext;color:white}
[data-wm-name$="+"]::before{content:attr(data-wm-name) "\\200e" / ""}
nav:has(+.store-product-page__grid)>span[data-wm-name]::before{font:500 14px/1.5 WmText,Tahoma,sans-serif}
nav:has(+.store-product-page__grid)>span[data-wm-detail]::after{display:none}
.store-search-result__content{min-width:0!important}
[data-wm-detail]::after{content:attr(data-wm-detail) / "";direction:rtl;color:#c3c3c7;font-size:clamp(13px,1.02vw,16px);font-weight:500;line-height:1.55;margin-top:2px}
.store-product-page__info-col h1[data-wm-name]::before{font-size:clamp(21px,2.15vw,35px)}
.store-product-page__info-col h1[data-wm-detail]::after{font-size:clamp(16px,1.36vw,22px)}
@media(max-width:767px){.store-product-card__title[data-wm-name]::before{font-size:14px}}
}
}}

@layer studio{@scope(html.wm-inner){
.wm-return{display:none}
@media(max-width:767px){
:scope:has(.wm-return){scroll-padding-bottom:calc(84px + env(safe-area-inset-bottom));scroll-padding-top:72px}
body:has(>.wm-return){padding-bottom:calc(80px + env(safe-area-inset-bottom))!important}
body:has(>.wm-return) .store-mobile-nav{display:none!important}
body:not(:has(.store-mobile-drawer.is-open,.auth-modal-backdrop,.store-search-overlay,dialog[open],input:focus,textarea:focus,select:focus,[role=dialog][aria-modal=true]:not([aria-hidden=true],[inert])))>.wm-return:not([hidden]){
 display:flex;justify-content:space-between;align-items:center;gap:12px;position:fixed;inset: auto 0 0;z-index:51;box-sizing:border-box;
 background:#0d0d0f;color:white;border-top:1px solid #ffffff3a;box-shadow:0 -8px 28px #0006;
 padding:10px max(4%,env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) max(4%,env(safe-area-inset-left));font:700 15px/1.5 WmText,Tahoma,sans-serif
}
.wm-return div{min-width:0;text-align:right}
.wm-return bdi{display:block;font-size:14px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.wm-return strong{color:#ddd}
.wm-return button{flex:none;min-height:48px;color:black;background:#ff3023;padding:0 16px;border:0;border-radius:14px 5px 14px 14px;font:inherit}
.wm-return button:focus-visible{outline:2px solid white;outline-offset:3px}
}
}}

@scope (html.wm-inner){.wm-opening .wm-wide{left:8%;width:30%}@media(max-width:767px){.wm-opening .wm-wide{left:3%;width:43%}}}@media(max-width:334px){html.wm-inner .store-header__main:has(.wm-inner-audio) .store-header__brand{translate:8px}}
@layer studio{@scope(html.wm-inner){
.store-product-card:has(.wm-details) .store-product-card__title,.store-product-card.wm-priced .store-product-card__price,.wm-details [hidden]{display:none!important}
.store-product-card__meta:not(:has(>:not(.store-product-card__price))):has(+.wm-details):is(.wm-priced *){display:none!important}
.store-product-card .wm-details{align-self:stretch!important;display:flex;flex-direction:column;flex:1}
.wm-details .wm-caption{flex:1;min-height:44px;display:flex;align-items:center;color:white!important;text-decoration:none}
.store-product-card .wm-details+button.is-available{background:#131315!important;color:#f6f6f6!important;border:1px solid #ffffff40!important;font-weight:500!important}
.store-product-card .wm-details+button.is-available:hover{border-color:white!important}
.store-products-grid:has(>.store-product-card:only-child){grid-template-columns:minmax(0,355px)!important;justify-content:center!important}
@media(min-width:768px){
.wm-opening-ai+.store-page-slot .store-products-grid:has(>.store-product-card:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,454px))!important;justify-content:center!important;gap:clamp(32px,5vw,80px)!important}
.store-products-grid:not(.wm-film-grid):has(>.store-product-card:nth-child(5):last-child){grid-template-columns:repeat(6,minmax(0,1fr))!important}
.store-products-grid:not(.wm-film-grid):has(>.store-product-card:nth-child(5):last-child)>*{grid-column:span 2}
.store-products-grid:not(.wm-film-grid):has(>.store-product-card:nth-child(5):last-child)>:nth-child(4){grid-column:2/span 2}
}
@media(max-width:767px){
.store-products-grid:not(.wm-film-grid):has(>.store-product-card:nth-child(5):last-child)>:last-child{grid-column:span 2;width:calc(50% - 5px)!important;justify-self:center}
}
}}
@layer studio{@scope(html.wm-inner){
.wm-opening-games[data-first=xbox]+.store-page-slot .store-product-card[data-wm-platform=steam],
.wm-opening-games[data-first=steam]+.store-page-slot .store-product-card[data-wm-platform=xbox],
.wm-opening-games[data-first=""]+.store-page-slot{display:none!important}
.wm-opening-games[data-first=""]{aspect-ratio:auto;margin:clamp(30px,5vw,80px) auto}
.wm-doors{display:grid;grid-template-columns:1fr 1fr;gap:3vw}
.wm-doors a{position:relative;display:flex;align-items:center;justify-content:center;gap:16px;padding:63% 0 7%;overflow:hidden;background:radial-gradient(ellipse at 23% 5%,#92221c,transparent 60%),repeating-radial-gradient(circle at 50% 35%,#ffffff0b 1px,transparent 2px 13px),#0e0e10;border:1px solid #ffffff63;border-radius:40px 8px 40px 40px;color:white;text-decoration:none;font:900 clamp(23px,3.1vw,55px)/1.3 WmHead,Tahoma,sans-serif}
.wm-doors a:hover{border-color:#ff3022}
.wm-doors .wm-figure{width:65%;left:17.5%;top:0;bottom:auto}
.wm-doors svg{position:relative;color:#ff493e;width:1em;height:1em}
.wm-opening-games:not([data-first=""]) .wm-wide{width:30%;left:10%}
@media(min-width:768px){
.wm-opening-games+.store-page-slot .store-products-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(min-width:1050px){
.wm-opening-games+.store-page-slot .store-products-wrap{width:min(91%,1300px)!important}
.wm-opening-games+.store-page-slot .store-products-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;column-gap:16px!important}
}
:scope.wm-gallery .store-page-slot{min-height:0!important}
:scope.wm-gallery .store-home section:has(.store-products-wrap){padding-bottom:0!important}
:scope.wm-gallery .store-footer{margin-top:clamp(18px,2.5vw,36px)!important}
@media(max-width:767px){
.wm-doors{grid-template-columns:1fr;gap:18px}
.wm-doors a{justify-content:flex-start;padding:0 5%;height:clamp(169px,52vw,295px);border-radius:30px 5px 30px 30px;font-size:clamp(18px,5vw,32px);gap:7px}
.wm-doors .wm-figure{width:49%;left:0;top:auto;bottom:0}
.wm-opening-games:not([data-first=""]) .wm-wide{width:44%;left:4%}
}
}}
@layer studio{@scope(html.wm-inner){
:scope.wm-results .store-home :is(.hero-slider-area,.store-home-search),:scope.wm-results .store-products-wrap:has(.wm-search-title) .section-title,[data-wm-routed][hidden]{display:none!important}
.wm-search-title{font:900 clamp(30px,4vw,62px)/1.45 WmHead,sans-serif;color:white;margin:36px 0;text-align:center}
.wm-aliases{display:grid;grid-template-columns:minmax(0,1fr);width:100%;margin-top:12px;max-height:28vh;overflow:auto;border-radius:12px}
.wm-aliases a{display:flex;align-items:center;padding-inline:12px;min-height:44px;color:white;background:#19191c;font:500 16px/1.5 WmText,sans-serif;overflow-wrap:anywhere}
.wm-aliases a+a{border-top:1px solid #ffffff20}
.wm-aliases a:is(:hover,:focus-visible){background:#28282c;outline-offset:-3px}
.wm-aliases a:after{content:"";width:8px;height:8px;flex:none;border:solid #ccc;border-width:0 0 2px 2px;transform:rotate(45deg);margin-inline-start:auto}
:is(.store-search-dialog,.store-search-overlay):has(.wm-aliases) .store-search-results__empty{display:none!important}
/* Retain the native empty row's footprint in the centred dialog. */
.wm-aliases:has(~.store-search-results>.store-search-results__empty:only-child){height:5.5rem;align-content:start}
.wm-aliases a:only-child{min-height:56px;border-radius:12px}
.wm-aliases~.store-search-results:has(>.store-search-results__empty:only-child){display:none!important}
}}
@layer studio{@scope(html.wm-inner .store-footer){
.store-footer__shell{max-width:1230px!important;margin:auto!important}
.store-footer__brand{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:12px!important}
.store-footer__logo,.store-footer__identity{width:105px!important;height:71px!important;margin:0!important;padding:0!important}
.wm-motto{margin:0;font:900 clamp(15px,1.3vw,20px)/1.6 WmHead,Tahoma,sans-serif;color:white}
.store-footer__brand:has(.wm-motto) .store-footer__description,nav:has(.wm-destinations)>a,.store-footer__contact-list:has(.wm-chat)>a[href*="wa.me"]:not(.wm-chat){display:none!important}
.store-footer__main h2{font-family:WmHead,Tahoma,sans-serif!important}
.store-footer__main :is(nav,.store-footer__contact-list){display:block!important}
.wm-destinations{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.store-footer__main a{font:500 15px/1.55 WmText,Tahoma,sans-serif!important;justify-content:flex-start!important;gap:9px!important;text-decoration:none!important}
.store-footer__main a:hover{color:#ff6459!important}
.store-footer__main .wm-chat{background:white!important;color:black!important;padding:0 18px!important;justify-content:center!important;border-radius:13px 5px 13px 13px!important;width:fit-content!important;font-weight:700!important;margin:0 0 8px!important}
.store-footer__main .wm-chat:hover{background:#ff493e!important;color:#000!important}
.store-footer__default{display:grid!important;grid-template-columns:1fr auto!important;align-items:center!important;gap:24px!important}
.store-footer__main{grid-column:1/-1!important;border-bottom:1px solid #39393c!important;padding-bottom:26px!important}
.store-footer__payments,.store-footer__bottom{border:0!important;margin:0!important;padding:0!important;display:flex!important;gap:12px!important}
.store-footer__payment-list img{object-fit:contain!important}
@media(max-width:950px){
.store-footer__default{grid-template-columns:1fr!important}
.store-footer__brand{align-items:center!important}
.store-footer__main .wm-chat{width:100%!important}
.store-footer__contact-list a[href^="mailto:"],.store-footer__bottom,.store-footer__payments{justify-content:center!important;text-align:center!important;flex-wrap:wrap!important}
.store-footer__payments-title{display:none!important}
}
}}
@layer studio{@scope(html.wm-inner){
.store-shell:has(.wm-chat) .store-contact-dock:has(>.is-whatsapp:only-child){display:none!important}
.store-footer__main .store-footer__contact-list a[href^="mailto:"]{width:fit-content!important;height:auto!important;border-radius:0!important;border:0!important;background:transparent!important;padding:0!important}
.store-footer__main .store-footer__contact-list a[href^="mailto:"] strong{display:block!important;position:static!important;width:auto!important;height:auto!important;clip-path:none!important;opacity:1!important;font:500 15px WmText,sans-serif!important;direction:ltr}
.store-footer__main .store-footer__column nav{border:none!important}
.store-footer__main .store-footer__column .wm-destinations{grid-template-columns:repeat(2,minmax(0,1fr));max-width:410px}
.wm-opening-games .wm-figure{mask-image:linear-gradient(black 60%,transparent 99%),linear-gradient(90deg,transparent 0,#000 13% 87%,transparent);mask-composite:intersect}
@media(max-width:950px){
.store-footer__main .store-footer__contact-list a[href^="mailto:"]{margin-inline:auto!important}
.store-footer__main .store-footer__column .wm-destinations{max-width:none}
}
@media(max-width:767px){
.wm-doors a svg{display:none}
.wm-doors a strong{width:47%;line-height:1.45}
}
}}
@layer studio{@scope(html.wm-inner .store-footer){
.store-footer__shell,.store-footer__default{padding:0!important;min-height:0!important;margin-block:0!important}
.store-footer__column,.store-footer__contact,.store-footer__brand{border:0!important}
.store-footer__main .store-footer__brand{display:flex!important;padding:0!important}
.store-footer__brand .store-footer__identity{display:flex!important}
.store-footer__column nav:has(.wm-destinations){display:block!important;width:100%!important}
.store-footer__contact-list .store-footer__contact-icon{width:32px!important;height:32px!important;min-width:32px!important;flex:none!important}
}}
`;var I=WAMD_ASSETS,pe=E.map(([t,e,o,r])=>({title:t,keywords:e,url:o,larmId:r})),Q=document.documentElement,Ct=document.getElementById("wm-top")?.hasAttribute("data-preview"),W=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(U(()=>decodeURIComponent(location.pathname))()||location.pathname),Xe=Ct?"https://xn--1gb3ai.com":"",U=t=>(...e)=>{try{return t(...e)}catch{}},z,A,R=!1,Tt=!1,Ht,at,ct,X,le,At,Mt=0,Ut=0,J,se="wamd.music.muted";function Et(){if(!(!A||!at?.isConnected||R||document.hidden||W())){if(!A.paused){Lt();return}A.volume=0,A.play().then(()=>{if(R||!at?.isConnected||document.hidden||W())return tt();Tt=!0,Lt(),clearInterval(Ht),Ht=setInterval(()=>{A.volume=Math.min(.35,A.volume+.025),A.volume>=.35&&clearInterval(Ht)},60)}).catch(Lt)}}function tt(){clearInterval(Ht),A?.pause(),Lt()}function Lt(){let t=!!A&&!A.paused&&!R;at?.setAttribute("title",t?"كتم الموسيقى":"تشغيل الموسيقى"),at?.setAttribute("aria-pressed",String(t))}function to(t,e){if(at=t.querySelector(".wm-music"),!A){R=U(()=>localStorage.getItem(se))()==="yes",A=new Audio,A.preload="none",A.loop=!0,A.src=I+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?tt():Tt&&Et()),window.addEventListener("pagehide",()=>{!W()&&Tt&&!R&&U(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),A.currentTime])))(),tt()});let o=U(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(o)&&Date.now()-o[0]<3e4&&!R&&U(()=>{A.currentTime=o[1]})(),U(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",s=>{s.key===se&&!W()&&(R=s.newValue==="yes",R&&tt())}),window.addEventListener("pageshow",()=>Tt&&Et());let r=s=>{!W()&&A.paused&&!R&&!s.target.closest?.(".wm-music")&&Et()};for(let s of["click","keydown"])document.addEventListener(s,r,!0)}Lt(),Tt&&Et(),at.addEventListener("click",()=>{R=!A.paused&&!R,U(()=>localStorage.setItem(se,R?"yes":"no"))(),R?tt():Et()},{signal:e})}function $o(t,e){let o=matchMedia("(prefers-reduced-motion: reduce)"),r=t.querySelector(".wm-screen"),s="https://www.youtube-nocookie.com",n="QdBZY2fkU-0",a,i,c=!1,m=!1,p=!1,d=null,l=0,u=-1,h=!1,g=!1,x=()=>m&&!document.hidden&&!o.matches&&!e.aborted,f=(C,P=[])=>a?.contentWindow?.postMessage(JSON.stringify(C?{event:"command",func:C,args:P,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),s),k=()=>{t.classList.remove("wm-playing"),d=null,l=0};function y(){k(),clearInterval(i),a?.remove(),a=null,p=!1,u=-1,h=!1}function b(){if(o.matches||e.aborted||g)return y();c&&!a&&!document.hidden&&(a=document.createElement("iframe"),a.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",a.tabIndex=-1,a.id="wm-trailer",a.allow="autoplay; encrypted-media; picture-in-picture",a.referrerPolicy="strict-origin-when-cross-origin",a.src=s+"/embed/"+n+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(x()?1:0)+"&controls=0&loop=1&playlist="+n+"&origin="+encodeURIComponent(location.origin),a.addEventListener("load",()=>{let C=0;clearInterval(i),i=setInterval(()=>{if(p||++C>60)return clearInterval(i);f()},200)},{signal:e}),r.append(a)),x()||k(),p&&(f("mute"),f(x()?"playVideo":"pauseVideo"))}window.addEventListener("message",U(C=>{if(C.origin!==s||!a||C.source!==a.contentWindow)return;let{event:P,info:j}=JSON.parse(C.data);if(P==="onReady"){p=!0,f("addEventListener",["onError"]),b();return}if(P==="onError"){g=!0,y();return}if(!(P!=="infoDelivery"&&P!=="initialDelivery")){if(j.muted!=null&&(h=j.muted),h||f("mute"),j.playerState!=null&&(u=j.playerState),!x()&&u===1&&f("pauseVideo"),!x()||!h||u!==1){k();return}if(typeof j.currentTime=="number"){if(d!==null){let D=j.currentTime-d;D>0&&D<1.5&&(l+=D),l>=3&&t.classList.add("wm-playing")}d=j.currentTime}}}),{signal:e});let v;function L(){v=0;let{top:C,bottom:P,height:j}=t.getBoundingClientRect(),D=C<innerHeight+230&&P>-230,gt=C<innerHeight-j*.06&&P>j*.06;(D!==c||gt!==m)&&(c=D,m=gt,b())}function S(){v||(v=setTimeout(L,80))}for(let C of["scroll","resize","pageshow","load"])window.addEventListener(C,S,{signal:e,passive:!0});let K=setInterval(()=>{document.hidden||S()},750),pt=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(K),S()},{rootMargin:"230px 0px"});pt?.observe(t),S(),document.addEventListener("visibilitychange",()=>{S(),b()},{signal:e}),o.addEventListener("change",b,{signal:e}),e.addEventListener("abort",()=>{clearInterval(K),clearTimeout(v),pt?.disconnect(),y()})}function zo(t,e){let o=t.querySelector("dialog"),r=o.querySelector("strong"),s=o.querySelector(".wm-body");o.querySelector("button").onclick=()=>o.close(),o.onclick=a=>{(a.target===o||a.target.closest("a"))&&o.close()};let n=(a,i,c)=>{let m=document.createElement("a");m.href=c;let p=document.createElement("bdi");p.textContent=i,m.append(p),m.insertAdjacentHTML("beforeend",N("arrow")),a.append(m)};for(let a of t.querySelectorAll("[data-open]"))a.addEventListener("click",()=>{if(!Ct&&a.dataset.open==="search"){let i=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(i&&!i.disabled){i.click();return}}if(s.replaceChildren(),a.dataset.open==="menu"){r.textContent="القائمة",n(s,"الأقسام","#wm-categories"),n(s,"مختارات ومض","#wm-picks");for(let[i,c,m,p]of xt)n(s,c+" "+m,Xe+"/category/"+p+(["xbox","steam"].includes(i)?"#"+i:""));n(s,"تواصل معنا",ut),o.showModal()}else{r.textContent="البحث";let i=document.createElement("input"),c=document.createElement("div");i.type="search",i.placeholder="ابحث عن منتج",i.setAttribute("aria-label",i.placeholder),s.append(i,c);let m=()=>{let p=i.value.trim();if(c.replaceChildren(),Ct)for(let d of pe.filter(l=>(l.title+" "+l.keywords).toLowerCase().includes(p.toLowerCase())))n(c,d.title,Xe+d.url);else for(let[d,,l]of St(p).slice(0,4))n(c,d,l);c.children.length||(c.textContent="لا توجد نتائج")};i.oninput=m,m(),o.showModal(),i.focus()}},{signal:e});t.addEventListener("click",a=>{let i=a.target.closest('a[href^="#wm-"]');i&&(a.preventDefault(),o.close(),document.querySelector(i.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:e})}function Io(t,e){let o=new Set,r=[...jt,...pe.map(n=>n.larmId)].filter(n=>{let a=q(n)?.service||n;return o.has(a)||dt(n)||!$(_(n))?!1:(o.add(a),!0)}),s=r.filter(n=>!jt.includes(n));for(let n of t.querySelectorAll("[data-wm-id]")){let a=+n.dataset.wmId,i=r.includes(a)?a:s.shift(),c=_(i);if(!bt(c)||!$(c)||typeof c.price!="number"||!Number.isFinite(c.price)||c.price<0||typeof c.unlimitedStock!="boolean"||!c.unlimitedStock&&!Number.isFinite(c.stock))continue;let m=q(i);if(m?.tags||i!==a){n.dataset.wmId=i;let d=I+(m?Y(m):i);for(let[l,u,h]of[["source","srcset",400],["img","src",640]]){let g=n.querySelector(l);g.setAttribute(g.hasAttribute("data-"+u)?"data-"+u:u,d+"-"+h+".avif")}}let p=n.querySelector("a");if(yt(p,$(c),m?ot(m):Z[i]||c.name,rt(m)+V(c.price),vt(c)),n.hidden=!1,c.id==89){let d=t.querySelector(".wm-film-line");d.href=p.href,d.hidden=!1}}}function jo(t,e){let o=!1,r=!1,s=0,n;async function a(){if(o||r||e.aborted||W())return;o=!0;let i=new AbortController,c=()=>i.abort(),m=setTimeout(c,18e3);e.addEventListener("abort",c,{once:!0});try{let p=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:i.signal});if(!p.ok)return;let d=await p.json();if(e.aborted||W()||d.ok===!1||!Array.isArray(d.products))return;Jt(d.products),Io(t,d.products),Ot(),t.querySelector(".wm-best").hidden=!t.querySelector(".wm-product:not([hidden])"),r=!t.querySelector(".wm-product[hidden]")}catch{}finally{o=!1,clearTimeout(m),e.removeEventListener("abort",c),!e.aborted&&!r&&!document.hidden&&++s<3&&(n=setTimeout(a,s*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!r&&(clearTimeout(n),s=0,a())},{signal:e}),e.addEventListener("abort",()=>clearTimeout(n)),a()}function eo(){if(location.pathname!=="/"||document.querySelector("link[data-wm-scene]"))return;let t=document.createElement("link");t.rel="preload",t.as="image",t.fetchPriority="high",t.dataset.wmScene="",t.href=I+"ensemble"+(matchMedia("(max-width:650px)").matches?"-m":matchMedia("(max-width:1120px)").matches?"-t":"")+".avif",document.head.append(t)}function No(t,e){let o=t.querySelector(".wm-scene"),r=t.querySelector(".wm-xbox .wm-subject"),s=t.querySelector('[data-wm-id="89"] .wm-cover'),n=t.querySelector(".wm-film"),a=[89].map(l=>[l,t.querySelector('[data-wm-id="'+l+'"] .wm-cover')]),i,c,m=()=>{c=0;let l=o.getBoundingClientRect(),u=r.getBoundingClientRect(),h=s.getBoundingClientRect(),g=l.top+l.height*.48>0,x=h.top<innerHeight&&h.bottom>0,f=n.classList.contains("wm-playing");for(let[y,b]of a){let v=b.querySelector("source"),L=b.querySelector("img"),S=g||y===89&&f;if(b.dataset.plain==="yes"===S||b.getBoundingClientRect().top>innerHeight+320&&!b.dataset.plain)continue;let K=I+(S?"mark-":"")+y+"-";L.dataset.src?(v.dataset.srcset=K+"400.avif",L.dataset.src=K+"640.avif"):(v.srcset=K+"400.avif",L.src=K+"640.avif"),b.dataset.plain=S?"yes":"no"}let k=!g&&!x&&!f;if(!i&&k&&u.top<innerHeight+350&&u.bottom>0){i=r.cloneNode(!0),i.style.visibility="hidden",i.querySelector("source").srcset=I+"duo320.avif";let y=i.querySelector("img");y.src=I+"duo576.avif",y.addEventListener("load",p,{signal:e}),r.after(i)}if(i){let y=k&&i.querySelector("img").naturalWidth>0;i.style.visibility=y?"visible":"hidden",r.style.visibility=y?"hidden":"visible"}};function p(){c||(c=requestAnimationFrame(m))}for(let l of["scroll","resize","pageshow","load"])window.addEventListener(l,p,{signal:e,passive:!0});let d=new MutationObserver(p);d.observe(n,{attributes:!0,attributeFilter:["class"]}),e.addEventListener("abort",()=>{d.disconnect(),cancelAnimationFrame(c)}),p()}function Wo(t,e){let o=s=>{let n=s.querySelector("source"),a=s.querySelector("img");n.srcset=n.dataset.srcset,a.src=a.dataset.src,n.removeAttribute("data-srcset"),a.removeAttribute("data-src")},r=window.IntersectionObserver&&new IntersectionObserver(s=>{for(let{target:n,isIntersecting:a}of s)a&&(r.unobserve(n),o(n))},{rootMargin:"300px 0px"});for(let s of t.querySelectorAll("img[data-src]"))r?r.observe(s.parentElement):o(s.parentElement);e.addEventListener("abort",()=>r?.disconnect())}function oo(t,e){ve(t,Oe,e),Wo(t,e),No(t,e);let o=t.querySelector(".wm-cast img"),r=()=>t.style.setProperty("--wm-mask",'url("'+(o.currentSrc||o.src)+'")');o.addEventListener("load",r,{signal:e}),o.complete&&o.currentSrc&&r(),zo(t,e),to(t,e),$o(t.querySelector(".wm-film"),e)}function Po(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function Bt(){X?.abort(),X=null,le=null,at=null,Q.classList.remove("wm-active")}function Fo(){document.hidden||Mt++,Ut=Date.now()+750,Bt(),tt(),!document.hidden&&Mt<3&&setTimeout(U(Yt),800)}function Ro(t){let e=X=new AbortController,o=e.signal;le=t;let r=document.createElement("div");r.id="wm-top",r.dir="rtl",r.className="wm",r.hidden=!0,o.addEventListener("abort",()=>r.remove());try{if(t.before(r),getComputedStyle(r).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");r.innerHTML=_e(I,pe),r.addEventListener("error",i=>{let c=i.target;c.tagName!=="IMG"||c.dataset.fallback||(c.dataset.fallback="1",c.closest(".wm-cast")?(c.parentElement.querySelector("source")?.remove(),c.src=I+"wordmark.svg"):c.style.opacity="0")},{capture:!0,signal:o}),oo(r,o),r.hidden=!1,Q.classList.add("wm-active"),jo(r,o),ie();let s=r.querySelector(".wm-count"),n=()=>{let i=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";s.textContent!==i&&(s.textContent=i),s.hidden=!i},a=new MutationObserver(n);a.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),n(),o.addEventListener("abort",()=>a.disconnect())}catch{X===e&&Fo()}}function Do(t){if(J?.isConnected)return;let e=t.querySelector(".store-header__main");e&&(J=document.createElement("div"),J.className="wm wm-inner-audio",J.innerHTML='<div class="wm-tools">'+Xt+"</div>",e.append(J),to(J,new AbortController().signal))}function ce(){J&&(J.remove(),J=null,at=null)}function Qe(){z?.remove(),z=null,Q.classList.remove("wm-away","wm-gallery","wm-results")}function Oo(t){let e=location.pathname;Q.classList.toggle("wm-away",e!=="/");let o=e.startsWith("/category/")?U(()=>decodeURIComponent(e.split("/")[2]))():"",r=o==="الألعاب"&&["#steam","#xbox"].includes(location.hash)?location.hash.slice(1):"",s=o+r,n=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب",r?Nt(r):"إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]]]).get(o),a=n&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(z&&(!a||z.nextElementSibling!==a||z.dataset.key!==s)&&(z.remove(),z=null),Q.classList.toggle("wm-gallery",!!a),!a||z)return;let[i,c,m,p,d]=n,l=(h,g="")=>'<picture class="wm-figure '+g+'"><source media="(max-width:700px)" srcset="'+I+h+'320.avif"><img src="'+I+h+'576.avif" alt=""></picture>',u=i==="ai"?l(i):l({games:r==="xbox"?"duo":"hornet",films:"marquee"}[i],"wm-wide");if(z=document.createElement("section"),z.className="wm-opening wm-opening-"+i,z.dataset.key=s,z.innerHTML='<div class="wm-horizon"></div>'+u+"<h2>"+c+"<span>"+m+'</span></h2><img class="wm-chip" src="'+I+"s"+p+'.avif" alt=""><img class="wm-slice" src="'+I+"s"+d+'.avif" alt="">',i==="games"){z.dataset.first=r;let h=g=>`<a href="#${g}">${l(g==="steam"?"hornet":"duo")}<strong>ألعاب ${Nt(g)}</strong>${N("arrow")}</a>`;r?z.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="منصة الألعاب">'+["xbox","steam"].map(g=>`<a href="#${g}" aria-current="${r===g}">${Nt(g)}</a>`).join("")+"</nav>"):z.innerHTML=`<nav class="wm-doors" aria-label="اختر منصة الألعاب">${h("xbox")}${h("steam")}</nav>`}a.before(z)}var Kt;function Vt(){if(Kt||location.pathname==="/"||W())return;let t=Kt=new AbortController,e=setTimeout(()=>t.abort(),18e3);fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:t.signal}).then(o=>o.ok?o.json():null).then(o=>{t.signal.aborted||W()||!o||o.ok===!1||!Array.isArray(o.products)||location.pathname.startsWith("/category/")&&(o.ok!==!0||o.hasMore||o.nextPage||o.total>o.products.length)||(Jt(o.products),Yt())}).catch(()=>{}).finally(()=>clearTimeout(e))}function Ho(t){let e=new URL(location.href);if(e.searchParams.has("page")){e.searchParams.delete("page"),ct=t.key=e.pathname+e.search;try{history.replaceState(history.state,"",e)}catch{ct=t.key=location.pathname+location.search}}Yt()}function Yt(t){if(Ct)return;let e=location.pathname+location.search,o=ct===void 0;if(e!==ct&&(ct=e,Mt=0,Ut=0,Kt?.abort(),Kt=null,(location.pathname!=="/"||!X)&&we()),W()){Pt(),qt(),wt(),Qe(),X&&Bt(),ce(),A&&!A.paused&&tt(),At?.remove(),Q.classList.remove("wm-inner");return}let r=location.pathname.match(/^\/(?:product|p)\/.*-(\d+)\/?$/)?.[1],s=$t(r);if(s){Vt();let c=_(s);if($(c)&&B(c)?.some(m=>nt(s,m.label)===+r)){let m=new URL($(c),location.origin);if(m.pathname!==location.pathname){m.search=location.search,m.searchParams.set("plan",r),m.hash=location.hash,location.replace(m);return}}}if(ie())return;!o&&location.pathname==="/"&&eo(),Ue(t,o);let n=document.querySelector("#app .store-shell[data-market-front]");if(!n){Pt(),wt(),Qe(),Bt(),ce(),tt(),Q.classList.remove("wm-inner");return}At?.isConnected||(At=document.createElement("style"),At.textContent=Je+Me+qe+Ge.replaceAll("@ASSETS@",I)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(c=>"--wa-"+c+':url("'+I+c+'.avif")').join(";")+';--wa-word:url("'+I+'wordmark.svg")}@media(max-width:767px){html.wm-inner{--wa-scene:var(--wa-scene-m)}}',document.head.append(At)),Q.classList.add("wm-inner"),Oo(n);let a=Se(n,Vt,Ho);location.pathname!=="/"&&ke(n),be(n,a),(document.querySelector(".store-search-input,.wm-opening-films")||location.pathname.startsWith("/catalog")||n.querySelector(".store-product-page__info-col"))&&Vt(),De(n),He(n,I),Ye(),Ot();for(let c of n.querySelectorAll(".store-page-slot .wm-matches")){let m=[...c.querySelectorAll(":scope>a[href]")];if(!m.length)continue;let p=m.map(d=>_(d.pathname.match(/-(\d+)\/?$/)?.[1]));p.every(d=>$(d)&&Number.isFinite(d.price))&&c.replaceChildren(...p.map(d=>{let l=_t(d);return l.className="wm-result",l}))}location.pathname!=="/"?(Ze(n),Ce(n)):wt();let i=Po();X&&(i!==le||!document.getElementById("wm-top"))&&Bt(),location.pathname!=="/"&&getComputedStyle(Q).getPropertyValue("--wm-theme").trim()==="1"?Do(n):ce(),i&&!X&&Mt<3&&Date.now()>=Ut&&Ro(i),location.pathname==="/"&&!X&&A&&!A.paused&&tt()}if(!window.__wamdFlash&&!W())if(window.__wamdFlash=!0,eo(),Ct)oo(document.getElementById("wm-top"),new AbortController().signal);else{let t=U(Yt);document.addEventListener("input",o=>{!W()&&o.target.matches(".store-search-input")&&(Vt(),Ot())});let e=new MutationObserver(o=>{ct===location.pathname+location.search&&(W()||o.every(r=>r.attributeName==="class"&&!r.target.matches(".store-product-card__button,.store-home")||r.type==="characterData"&&!r.target.parentElement?.closest(".store-product-card__title,.store-product-card__price,.store-product-page__info-col,.market-buy,.cart-line,.cart-checkout,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),e.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled","href","data-companion-id","data-companion-product","class"]});for(let o of["popstate","pageshow","load","hashchange"])window.addEventListener(o,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!W()&&(Mt=0,Ut=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{ct!==location.pathname+location.search&&t()},500),t()}})();
})();
