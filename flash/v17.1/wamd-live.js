(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var E=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var ft=[{id:83,service:"netflix",title:"نتفلكس",type:"ملف خاص",duration:"شهر",order:1},{id:118,service:"netflix",title:"نتفلكس",type:"ملف مشترك",duration:"شهر",order:2},{id:84,service:"shahid",title:"شاهد VIP",type:"ملف خاص",duration:"شهر",order:3},{id:119,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"شهر",order:4},{id:120,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"3 أشهر",order:5},{id:121,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"سنة",order:6},{id:87,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"شهر",order:7},{id:122,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"6 أشهر",order:8},{id:123,service:"osn",title:"أوسن بلس",type:"على إيميلك",duration:"6 أشهر",order:9},{id:85,service:"disney",title:"ديزني بلس",type:"ملف خاص",duration:"شهر",order:10},{id:86,service:"prime",title:"برايم فيديو",type:"ملف خاص",duration:"شهر",order:11},{id:124,service:"prime",title:"برايم فيديو",type:"حساب كامل",duration:"شهر",order:12},{id:125,service:"youtube",title:"يوتيوب بريميوم",type:"على إيميلك",duration:"شهر",order:13}],rt={83:{"شهر · ملف خاص":83,"شهر · ملف مشترك":118},84:{"شهر VIP · ملف خاص":84,"شهر · على إيميلك":119,"3 أشهر · على إيميلك":120,"سنة · على إيميلك":121},86:{"شهر · ملف خاص":86,"شهر · حساب كامل":124},87:{"شهر · ملف خاص":87,"6 أشهر · ملف خاص":122,"6 أشهر · على إيميلك":123}};var B=t=>rt[t?.id]&&Array.isArray(t.options)?t.options.find(e=>e?.name==="اختر اشتراكك"&&Array.isArray(e.values)&&e.values.length)?.values:void 0,pt=(t,e)=>Object.hasOwn(rt[t]||{},e)?rt[t][e]:null,Nt=t=>Object.keys(rt).find(e=>e!=t&&Object.values(rt[e]).includes(+t)),Wt=t=>t.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:2})+" ريال";var xe={netflix:"نتفلكس",shahid:"شاهد",osn:"أوسن",disney:"ديزني",prime:"برايم",youtube:"يوتيوب"},ye=t=>t?'<span class="wm-options">'+(t.tags||[t.duration,t.type]).map(e=>"<bdi>"+e+"</bdi>").join("")+"</span>":"",at=t=>t.tags?t.title:[t.title,t.duration,t.type].join(" · "),_t=t=>t&&t.is_active!==0&&t.is_active!==!1&&t.is_active!=="0"&&(!t.status||t.status==="active")&&!t.hidden&&!t.is_hidden&&t.visible!==!1,M=t=>typeof t?.slug=="string"&&t.slug&&!/[/?#\\]/.test(t.slug)&&!/^\.{1,2}$/.test(t.slug)?"/p/"+encodeURIComponent(t.slug):"",Pt=null,te=null;function ee(t){te=t,Pt=new Map(t.filter(_t).map(e=>[+e.id,e]))}function ve(){Pt=te=null}var _e=()=>te,y=t=>Pt?.get(+t),be=t=>t&&ft.find(e=>e.id&&+e.id==+t);function _(t){let e=be(t),o=B(y(t));if(!e||!o)return e;let r=o.filter(c=>c.available!==!1).map(c=>be(pt(t,c.label))).filter(Boolean),a=c=>[...new Set(r.map(l=>l[c]))],n=a("type"),i=a("duration"),s=i.length>1?i:n;return{...e,title:e.title.replace(" VIP",""),tags:s,variants:r}}var ht=t=>!!B(y(Nt(t))),K=t=>t.tags&&mo.includes(t.id)?"service-"+t.id:t.id,mo=[83,84,86,87],it=t=>t?.tags?"من ":"",wt=t=>Pt&&(!y(t)||ht(t));function ke(t,e){let o=e===null?null:t.querySelector(".wm-opening-films + .store-page-slot .store-products-grid");for(let d of t.querySelectorAll(".wm-services"))d.nextElementSibling!==o&&d.remove();for(let d of t.querySelectorAll(".wm-film-grid"))if(d!==o){d.classList.remove("wm-film-grid");for(let u of d.children)u.style.removeProperty("order"),delete u.dataset.wmSpan,delete u.dataset.wmFiltered,delete u.dataset.wmPair,delete u.dataset.wmWide}if(!o)return;let r=[...o.children].filter(d=>d.matches(".store-product-card")&&!d.hasAttribute("data-wm-missing")),a=d=>_(d.querySelector("[data-companion-id]")?.dataset.companionId||d.querySelector(".store-product-card__title")?.pathname?.match(/-(\d+)$/)?.[1]),n=Object.keys(xe).filter(d=>r.some(u=>a(u)?.service===d));if(!n.length){o.previousElementSibling?.matches(".wm-services")&&o.previousElementSibling.remove();return}let i=n.some(d=>r.filter(u=>a(u)?.service===d).length>1),s=i&&n.find(d=>location.hash==="#"+d)||"all",c=o.previousElementSibling;if(!i)c?.matches(".wm-services")&&c.remove();else{c?.matches(".wm-services")||(c=document.createElement("nav"),c.className="wm-services",c.setAttribute("aria-label","تصفية حسب الخدمة"),o.before(c)),c.dataset.keys!==n.join()&&(c.dataset.keys=n.join(),c.innerHTML=["all",...n].map(d=>'<a href="#'+d+'">'+(xe[d]||"الكل")+"</a>").join(""));for(let d of c.children){let u=d.hash==="#"+s;d.getAttribute("aria-current")!==String(u)&&(d.setAttribute("aria-current",u),u&&(c.scrollLeft+=d.getBoundingClientRect().left+d.offsetWidth/2-c.getBoundingClientRect().left-c.clientWidth/2))}}o.classList.add("wm-film-grid");let p=r.sort((d,u)=>(a(d)?.order||99)-(a(u)?.order||99)).filter((d,u)=>{d.style.order=u;let h=s!=="all"&&a(d)?.service!==s;return d.toggleAttribute("data-wm-filtered",h),!h}),m=p.length;p.forEach((d,u)=>{d.dataset.wmSpan=m%3===1&&u===m-1?"1":"3",d.toggleAttribute("data-wm-pair",m%3===2&&u===m-2),d.toggleAttribute("data-wm-wide",m%2===1&&u===m-1)})}var Se=[["ضمان ذهبي على كل منتجاتنا","ضمانك يوم بيوم طول مدة اشتراكك"],["سهرتك تبدأ من ومض","أفلام ومسلسلات","ألعاب إكس بوكس وستيم","ذكاء اصطناعي"],["فريقنا قريب منك","متجر سعودي","تسليم سريع على واتسابك","معك قبل الطلب وبعده","ادفع بمدى أو Apple Pay أو فيزا أو ماستركارد"]];function qe(t,e){let o=["#wm-picks","#wm-categories",e],r=["مختارات ومض","تصفّح الأقسام","كلّمنا على واتساب"],a=Se.map(([i,...s],c)=>{let l=c?"data-src":"src",p=c+1;return`<a class="wm-chapter" draggable="false" href="${o[c]}" aria-label="${i}، ${s.join("، ")}. ${r[c]}" ${c?'aria-hidden="true" tabindex="-1"':""}>
  <picture><source media="(max-width:767px)" ${l}set="${t}pan-phone-${p}.avif"><img ${l}="${t}pan-desktop-${p}.avif" ${c?'loading="lazy"':'fetchpriority="auto"'} width="2240" height="896" draggable="false" alt=""></picture>
  <span class="wm-points" aria-hidden="true">${s.map(m=>"<span>"+m.replace("Apple Pay",'<bdi dir="ltr">Apple Pay</bdi>')+"</span>").join("")}</span></a>`}).join(""),n=(i,s)=>`<button type="button" class="wm-nudge" data-shift="${i}" aria-label="${s}"><svg viewBox="0 0 24 40" width="18" height="30" aria-hidden="true"><path d="M21 2L3 20l18 18" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>`;return`<section class="wm-panorama" aria-label="اكتشف ومض" aria-roledescription="عارض شرائح">
 <div class="wm-window"><div class="wm-take">${a}</div>
 ${n(1,"الشريحة التالية")}${n(-1,"الشريحة السابقة")}</div>
 <div class="wm-marks">${Se.map(([i],s)=>`<button type="button" data-index="${s}" aria-label="عرض ${i}" aria-current="${!s}"></button>`).join("")}</div>
 </section>`}function Ae(t,e,o){let r=t.querySelector(".wm-panorama"),a=r.querySelector(".wm-window"),n=a.firstElementChild,i=document.createElement("style");i.textContent=e,r.prepend(i);let s=[...n.children],c=[...r.querySelectorAll("[data-index]")],l=matchMedia("(prefers-reduced-motion: reduce)"),p=w=>(w%3+3)%3,m=(w,$,F,C)=>w.addEventListener($,F,{signal:o,...C}),d=1,u=0,h=0,g=0,x=0,f=0,k=!1,v=!1,b,q=!1;function L(w){u=w;let $=Math.round(u*d);s.forEach((F,C)=>{let Xt=$-C*d+Math.round((C-u)/3)*3*d;F.style.transform="translate3d("+Xt+"px,0,0)"})}function S(){let w=window.innerWidth;d=Math.round(w<768?w*.88:Math.min(1500,w*.82)),n.style.width=d+"px",L(u)}let G=new ResizeObserver(S);G.observe(a),m(window,"resize",S),S();function ut(w){u=h=g=p(w);let $=s.includes(document.activeElement);L(u),c.forEach((F,C)=>{F.setAttribute("aria-current",String(C===g)),s[C].tabIndex=C===g?0:-1,C===g?s[C].removeAttribute("aria-hidden"):s[C].setAttribute("aria-hidden","true")}),$&&s[g].focus({preventScroll:!0})}function T(w,$=!1){cancelAnimationFrame(x),h=w;let F=u,C=performance.now(),Xt=$?1050:Math.min(560,260+Math.abs(w-F)*300);if(l.matches||F===w)return ut(w);function ge(co){let ct=Math.min(1,Math.max(0,(co-C)/Xt));if(ct===1){ut(w);return}let po=$?ct*ct*ct*(10+ct*(6*ct-15)):1-(1-ct)**3;L(F+(w-F)*po),x=requestAnimationFrame(ge)}x=requestAnimationFrame(ge)}function P(w){T(h+w)}function j(){clearTimeout(f),!(!k||document.hidden||v||l.matches)&&(f=setTimeout(()=>{P(1),j()},7e3))}function D(){v=!0,clearTimeout(f)}let vt=new IntersectionObserver(([w])=>{k=w.isIntersecting&&w.intersectionRatio>=.25,j()},{threshold:[0,.25]});vt.observe(a),m(document,"visibilitychange",j),m(l,"change",()=>{l.matches&&(cancelAnimationFrame(x),ut(h)),j()}),m(r,"focusin",D),m(r,"pointerdown",()=>{D(),q=!1}),m(r,"keydown",w=>{D(),!(w.altKey||w.ctrlKey||w.metaKey||b)&&(w.key==="ArrowLeft"||w.key==="ArrowRight")&&(w.preventDefault(),P(w.key==="ArrowLeft"?1:-1))}),m(r,"click",w=>{if(q&&w.detail){w.preventDefault(),w.stopImmediatePropagation(),q=!1;return}let $=w.target.closest("button");$&&(D(),$.dataset.shift?P(+$.dataset.shift):T(h+p(+$.dataset.index-h+1)-1))},{capture:!0}),m(a,"dragstart",w=>w.preventDefault()),m(a,"pointerdown",w=>{!w.isPrimary||w.button!==0||w.target.closest("button")||(q=!1,cancelAnimationFrame(x),b={id:w.pointerId,start:u,x:w.clientX,y:w.clientY,last:w.clientX,time:w.timeStamp,v:0})}),m(window,"pointermove",w=>{if(w.pointerId!==b?.id)return;let $=w.clientX-b.x,F=w.clientY-b.y;if(!b.lock){if(Math.max(Math.abs($),Math.abs(F))<5)return;if(q=!0,Math.abs(F)>Math.abs($)){b=null,T(Math.round(u));return}b.lock=!0,a.setPointerCapture(w.pointerId),a.dataset.dragging=""}let C=w.timeStamp-b.time;C>0&&(b.v=.34*b.v+.66*(w.clientX-b.last)/C),b.time=w.timeStamp,b.last=w.clientX,L(b.start+$/d)},{passive:!0});function we(w){if(w.pointerId!==b?.id)return;let $=w.type==="pointerup"&&w.timeStamp-b.time<90?Math.min(.32,Math.max(-.32,b.v*150/d)):0;delete a.dataset.dragging,b=null,T(Math.round(u+$))}m(window,"pointerup",we),m(window,"pointercancel",we),o.addEventListener("abort",()=>{D(),cancelAnimationFrame(x),vt.disconnect(),G.disconnect()},{once:!0})}var oe=`<button type="button" class="wm-music" aria-pressed="false" aria-label="الموسيقى"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
<circle cx="20" cy="20" r="18.5" stroke="#ccc" fill="#101014"/>
<circle class="wm-groove" cx="20" cy="20" r="15.5" fill="none" stroke="#929298" stroke-width="2" stroke-dasharray="22 27"/>
<circle class="wm-label" cx="20" cy="20" r="12.5" fill="white"/>
<path fill="black" d="M14 16h2v8h-2zM19 12h2v16h-2zM24 15h2v10h-2z"/>
<path fill="black" d="M11 18h3l5-4v12l-5-4h-3Z M21 18l1-1 2.5 2.2L27 17l1 1-2.4 2.4L28 23l-1 1-2.5-2.4L22 24l-1-1 2.4-2.6Z"/>
</svg><b>الموسيقى</b></button>`,kt=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],Ft=[83,89,96,95,88,85,92,97],uo={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},N=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${uo[t]}"/></svg>`,xt='<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22l1.45-5A10.25 10.25 0 1 1 7 20.55Zm2.65-2.65 2.63-.72.36.21a8.3 8.3 0 1 0-2.49-2.5l.2.36Z" fill-rule="evenodd"/><path d="M8.3 6.6c.55 0 .8.04 1 .54l1.05 2.5c.16.42-.21.85-.84 1.6-.22.26-.12.5.03.72a8.7 8.7 0 0 0 3.92 3.38c.36.14.55.06.77-.19l1.07-1.31c.18-.2.41-.27.73-.13l2.55 1.23c.38.19.23 1.36-.13 1.95-.5.84-1.97 1.49-3.27 1.15-4.07-1.06-7.28-4.2-8.48-7.36-.72-1.87.49-4.08 1.6-4.08Z"/></svg>',gt="https://wa.me/966543788610",Z={83:"نتفلكس",84:"شاهد VIP",85:"ديزني بلس",86:"برايم فيديو",87:"أوسن بلس",88:"إي إيه سبورتس إف سي 27",89:"جراند ثفت أوتو 6",90:"كول أوف ديوتي: مودرن وورفير 4",91:"فورزا هورايزن 6",92:"آرك رايدرز",93:"سبليت فيكشن",94:"ريزدنت إيفل ريكويم",95:"هولو نايت: سيلكسونغ",96:"اشتراك شات جي بي تي بلس",97:"اشتراك جوجل جيميناي"};function J(t){return/\bxbox\b|إكس بوكس|اكس بوكس/i.test(t)?"xbox":/\bsteam\b|ستيم/i.test(t)?"steam":""}var Rt=t=>t==="steam"?"ستيم":t==="xbox"?"إكس بوكس":"",U=t=>t.toLocaleString("ar-SA-u-nu-arab",{maximumFractionDigits:2})+" ريال";function Ee(t,e,o=""){let r=p=>t+p,a=`<img width="88" height="60" src="${r("wordmark.svg")}" alt="ومض">`,n=(p,m)=>`<img loading="lazy" class="wm-shard wm-${m}" src="${r("s"+p+".avif")}" alt="" width="192" height="192">`,i=(p,m,d,u="",h=!0,g=650)=>{let x=h&&d!=="wm-subject"?"data-src":"src";return`<picture class="${d}"><source media="(max-width:${g}px)" ${x}set="${t+p}.avif"><img ${x}="${t+m}.avif" alt="${u}" ${h?'loading="lazy"':'fetchpriority="high"'}>${d==="wm-cast"?"<i></i>":""}</picture>`},s=kt.map(([p,m,d,u,h,g])=>`<a class="wm-card wm-${p}" href="${o}/category/${u}${p==="steam"||p==="xbox"?"#"+p:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${i(p==="films"?"filmcard320":p+"320",p==="films"?"filmcard576":p+"576","wm-subject")}${n(h,"red")}${n(g,"metal")}
 <span class="wm-copy"><b>${m}</b><span>${d}</span></span>
 <span class="wm-shop">تسوّق الآن ${N("cart")}</span></a>`).join(""),c=Ft.map(p=>{let m=e.find(h=>h.larmId===p),d=o+m.url,u=Z[p]||m.title;return`<article class="wm-product" data-wm-id="${p}" ${o?"":"hidden"}><a class="wm-picture" ${o?'href="'+d+'#wm-buy" aria-label="'+u+'"':""}>${i(p+"-400",p+"-640","wm-cover")}<span class="wm-shop" aria-hidden="true">تسوّق الآن${N("cart")}</span></a></article>`}).join(""),l=(p,m)=>`<h2 class="wm-title"><small>${p}</small><strong>${m}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${N("menu")}</button><button aria-label="البحث" data-open="search">${N("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${a}</a>
 <div><a aria-label="السلة" href="${o}/cart">${N("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${o}/orders">${N("user")}</a>
 ${oe}</div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 <picture class="wm-scene"><source media="(max-width:650px)" srcset="${t}ensemble-m.avif"><source media="(max-width:1120px)" srcset="${t}ensemble-t.avif"><img src="${t}ensemble.avif" alt="" fetchpriority="high"></picture>
 <div class="wm-stage">

 <h1 class="wm-sign">${i("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل المتعة في مكان واحد</p><a href="#wm-categories">تسوّق الآن ${N("arrow")}</a></div>
 </div></section>
 ${qe(t,gt)}
 <section class="wm-rooms wm-wrap" id="wm-categories">${l("تصفّح","الأقسام")}<div class="wm-grid">${s}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${i("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${n(4,"near")}${n(7,"far")}
 <a class="wm-film-line" ${o?'href="'+o+e.find(p=>p.larmId===89).url+'"':"hidden"}>إلى شوارع فايس سيتي ${N("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${l("مختارات","ومض")}<div class="wm-list">${c}</div>
 </section>
 <section class="wm-support wm-wrap"><span class="wm-help">${i("support-phone","support-figure","wm-ad","",!0,760)}${n(4,"ruby")}${n(7,"silver")}</span>
 <div><h2>معك قبل الطلب وبعده</h2><p>محتار وش تختار، أو واجهك شي في طلبك؟ راسلنا في أي وقت، ونبقى معك خطوة بخطوة لين تضبط أمورك.</p><a href="${gt}">${xt} كلّمنا على واتساب</a></div></section>
 </main>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${N("close")}</button></div><div class="wm-body"></div></dialog>`}function fo(t){let e=t?.textContent.trim().replace(/[٠-٩]/g,o=>"٠١٢٣٤٥٦٧٨٩".indexOf(o)).replace(/[٬,]/g,"").replace("٫",".");return/^\d+(\.\d{1,2})?$/.test(e)?U(Number(e)):""}function St(t,e,o,r,a){let n=e.split("#")[0]+"#wm-buy";t.getAttribute("href")!==n&&t.setAttribute("href",n),t.classList.contains("wm-picture")||t.classList.add("wm-picture"),t.toggleAttribute("data-wm-out",!!a);let i=[o,r,a?"نفد المخزون":"تسوّق الآن"].filter(Boolean).join(" — ");t.getAttribute("aria-label")!==i&&t.setAttribute("aria-label",i);let s=t.querySelector(".wm-shop");s||(s=document.createElement("span"),s.className="wm-shop",s.setAttribute("aria-hidden","true"),t.append(s));let c=a?"نفد المخزون":"تسوّق الآن";s.textContent!==c&&(s.innerHTML=c+(a?"":N("cart")))}var qt=t=>t?.soldOut||t?.unlimitedStock===!1&&t.stock!=null&&t.stock<=0;function $e(t){for(let e of t.querySelectorAll(".store-page-slot :is(.store-product-card,.related-products__card,.cart-upsell article)")){if(e.closest(".wm-complete,.wm-hits,.store-search-dialog"))continue;let o=e.querySelector(".store-product-card__media")||e,r=o.querySelector("a[href]:has(img)");if(!r||r.origin!==location.origin||!/^\/(p|product)\//.test(r.pathname))continue;let a=e.querySelector(".store-product-card__title,:scope>div>a:not(:has(img)),h3"),n=e.querySelector(".store-product-card__button,button.is-unavailable"),i=o.dataset.companionId||r.pathname.match(/-(\d+)\/?$/)?.[1],s=y(i),c=_(i),l=J(a?.textContent||"")||J(o.dataset.companionProduct||"")||J(r.pathname)||J(E.find(g=>g[3]==i)?.[2]||"");e.dataset.wmPlatform!==l&&(e.dataset.wmPlatform=l),e.toggleAttribute("data-wm-missing",!!(c&&wt(i)&&!e.closest(".store-products-wrap:has(.store-pagination)")));let p=r.querySelector("img"),m=c?at(c):Z[i]||a?.textContent.trim()||s?.name||p.alt,d=fo(e.querySelector(".store-product-card__price .riyal-amount,.riyal-amount")),u=c?.tags?it(c)+U(s.price):d||(Number.isFinite(s?.price)?U(s.price):"");if(!m)continue;if(c?.tags){let g=WAMD_ASSETS+K(c)+"-640.avif";p.src!==g&&(p.removeAttribute("srcset"),p.src=g)}let h=n?.classList.contains("is-unavailable")||qt(s)||!!e.querySelector("[data-sold-out],.is-sold-out");St(r,r.href,m,u,h),e.toggleAttribute("data-wm-picture",!0),a?.matches("a[href]")&&a!==r&&a.removeAttribute("href")}}var re=t=>String(t||"").trim().toLowerCase().replace(/[\s_-]+/g,"-"),ho=t=>+(t.querySelector("[data-companion-id]")?.dataset.companionId||t.querySelector("a[href]")?.pathname?.match(/-(\d+)\/?$/)?.[1]),Ht="أفلام-ومسلسلات",bt=12;function wo(t,e,o,r){let a=[...t.querySelectorAll(".store-product-card")].map(ho);if(o.some(f=>!f||!Number.isSafeInteger(+f.id)||+f.id<=0||f.categoryIds!=null&&!Array.isArray(f.categoryIds)))return;let n=new Map(o.map(f=>[+f.id,f]));if(!a.length||new Set(a).size!==a.length||n.size!==o.length||a.some(f=>!f||!n.has(f)))return;let i=a.map(f=>n.get(f)),s=f=>re(f.category)===e||re(f.categorySlug)===e,c=(i[0].categoryIds||[]).filter(f=>i.every(k=>k.categoryIds?.includes(f))),l=c.length===1?c[0]:null;if(!i.some(s)&&(!l||e===Ht&&!i.some(f=>_(f.id))))return;let p=o.filter(f=>s(f)||l!=null&&f.categoryIds?.includes(l));if(i.some(f=>!p.includes(f)))return;let m=[...r?.querySelectorAll("button,a")||[]].map(f=>Number(f.textContent.trim().replace(/[٠-٩]/g,k=>"٠١٢٣٤٥٦٧٨٩".indexOf(k)))).filter(Number.isSafeInteger),d=r?.querySelector("[aria-current=page],.is-current"),u=Number(d?.textContent.trim().replace(/[٠-٩]/g,f=>"٠١٢٣٤٥٦٧٨٩".indexOf(f)))||1,h=Math.max(r?2:1,u,...m),g=Math.max((h-1)*bt+1,(u-1)*bt+a.length);if(p.length<g||u<h&&a.length!==bt)return;let x=p.filter(f=>_t(f)&&!ht(f.id));if(!(!x.length||x.some(f=>!M(f)||!f.slug.trim()||typeof f.name!="string"||!f.name.trim()||!Number.isFinite(f.price)||f.price<0))&&new Set(x.map(f=>f.slug)).size===x.length)return e===Ht&&x.sort((f,k)=>(_(f.id)?.order||99)-(_(k.id)?.order||99)),x}function At(t){let e=_(t.id),o=e?.title||Z[t.id]||t.name,r=M(t),a=e?at(e):o,n=J(t.name)||J(t.slug)||J(E.find(p=>p[3]==t.id)?.[2]||""),i=document.createElement("article");i.className="store-product-card",i.dataset.wmPlatform=n,i.dataset.wmPicture="",i.innerHTML='<div class="store-product-card__media"><a><img width="640" height="640" alt=""></a></div>';let s=i.firstChild,c=s.firstChild,l=c.firstChild;return s.dataset.companionId=t.id,St(c,new URL(r,location.origin).href,a,it(e)+U(t.price),qt(t)),e?(l.srcset=WAMD_ASSETS+K(e)+"-400.avif 400w, "+WAMD_ASSETS+K(e)+"-640.avif 640w",l.sizes="(max-width:920px) 48vw, 400px",l.src=WAMD_ASSETS+K(e)+"-640.avif"):t.image&&/^(https:\/\/|\/[^/])/.test(t.image)?l.src=t.image:l.src=WAMD_ASSETS+"wordmark.svg",i}var O;function Dt(){O?.cancel(),O=null}function Te(t,e,o){let r=t.querySelector(".store-page-slot"),a=location.pathname.startsWith("/category/")&&r?.querySelector(".store-products-grid:not(.wm-complete)"),n=location.pathname+location.search;if(O&&(O.grid!==a||O.key!==n||O.node&&!O.node.isConnected)&&Dt(),!a)return;let i=r.querySelector(".store-pagination"),s=!!i||Number(new URLSearchParams(location.search).get("page"))>1,c=re(decodeURIComponent(location.pathname.split("/")[2]));if(!s&&a.children.length<bt&&c!==Ht&&!O)return;if(e(),O)return O.node||null;let l=_e();if(!l)return null;if(!s&&a.children.length<bt&&l.length&&!l.some(x=>x.category||x.categoryIds))return;let p=wo(a,c,l,i);if(!p)return null;if(!s&&p.length<=bt&&c!==Ht)return;let m=document.createElement("div");m.className="store-products-grid wm-complete",m.append(...p.map(At));let d=O={grid:a,key:n,cancel(){clearTimeout(h),m.remove()}};function u(){d!==O||d.node||!a.isConnected||n!==location.pathname+location.search||(clearTimeout(h),d.node=m,a.before(m),o(d))}let h=setTimeout(u,180),g=[...m.children].filter(x=>c==="الألعاب"?x.dataset.wmPlatform===location.hash.slice(1):!location.hash||location.hash==="#all"||_(x.firstChild.dataset.companionId)?.service===location.hash.slice(1)).slice(0,4);return Promise.allSettled(g.map(x=>x.querySelector("img").decode())).then(u),null}var Le=`@layer studio{@scope(html.wm-inner){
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
/* Supported devices are a small, hand-drawn family. The source list remains readable to assistive technology. */
#app .store-shell .product-device-panel:has(>.wm-device-row){
 background:none!important;position:relative;isolation:isolate;overflow:visible!important;
 border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:0 0 5px!important
}
#app .store-shell .product-device-panel:has(>.wm-device-row) .product-device-panel__head{
 display:block!important;padding:0!important;margin:0!important;text-align:right!important;border:0!important;background:none!important;width:100%!important
}
#app .store-shell .product-device-panel:has(>.wm-device-row) .product-device-panel__title{
 display:block!important;margin:0!important;width:100%!important
}
#app .store-shell .product-device-panel:has(>.wm-device-row) .product-device-panel__title>span,
#app .store-shell .product-device-panel:has(>.wm-device-row) .product-device-panel__title small{display:none!important}
#app .store-shell .product-device-panel:has(>.wm-device-row) .product-device-panel__title h2{
 display:block!important;margin:0!important;color:#fff!important;text-align:right!important;font:700 17px/1.45 WmText,Tahoma,sans-serif!important;letter-spacing:normal!important
}
#app .store-shell .product-device-panel:has(>.wm-device-row) .wm-device-sources{
 position:absolute!important;clip-path:inset(50%)!important;width:1px!important;height:1px!important;overflow:hidden!important;
 white-space:nowrap!important;margin:0!important;padding:0!important;border:0!important
}
#app .store-shell .product-device-panel:has(>.wm-device-row){display:block!important;min-height:0!important;height:auto!important}
#app .store-shell .product-device-panel:has(>.wm-device-row) :is(.product-device-panel__head,.product-device-panel__title,.product-device-panel__title>div){min-height:0!important;height:auto!important;gap:0!important}
#app .store-shell .product-device-panel:has(>.wm-device-row) :is(.product-device-panel__title>div,h2){padding:0!important;margin:0!important}
.wm-device-row{container-type:inline-size;padding:14px 0 4px;overflow:visible}
.wm-device-defs{position:absolute!important;width:0!important;height:0!important}
.wm-device-icons{--u:min(1.38px,calc(96cqw / var(--total,300)));display:flex;align-items:flex-end;justify-content:center;gap:calc(20 * var(--u));direction:rtl;flex-wrap:nowrap}
.wm-device-icon{position:relative;display:flex;flex:none;flex-direction:column;align-items:center;transition:transform .25s ease}
.wm-device-icon:before{content:"";position:absolute;bottom:20px;left:-6%;right:-6%;height:14px;background:radial-gradient(closest-side,#ff2a1d99,transparent);filter:blur(3px)}
.wm-device-icon svg{position:relative;display:block!important;width:calc(var(--w) * var(--u))!important;height:auto!important;max-width:none!important;overflow:visible;filter:drop-shadow(0 0 9px #ff2a1d3d)}
.wm-device-name{position:relative;margin-top:9px;color:#d8d8db;font:500 clamp(10.5px,calc(12.5 * var(--u)),13.5px)/18px WmText,Tahoma,sans-serif;white-space:nowrap}
@media(hover:hover){.wm-device-icon:hover{transform:translateY(-4px)}}
@media(prefers-reduced-motion:no-preference){
 .wm-device-icon svg{animation:wm-device-in .5s cubic-bezier(.2,.7,.25,1) both;animation-delay:calc(var(--n,0) * .09s)}
 @keyframes wm-device-in{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}
}
@media(prefers-reduced-motion:reduce){.wm-device-icon{transition:none!important;transform:none!important}}
/* Keep the success toast above the fixed phone purchase dock. */
body:has(.market-buy-dock) :is(.terra-toast-stack,.store-toast){bottom:calc(120px + env(safe-area-inset-bottom))!important}
}}
`;var Ce=new WeakMap;function xo(t){return t.trim().toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا")}function bo(t){let e=xo((t.querySelector("strong")||t).textContent);return/تلفزيون|تلفاز|تليفزيون|\btv\b|television/.test(e)?"tv":/لاب\s*توب|محمول حاسوبي|حاس[وب]+ محمول|laptop|notebook|macbook/.test(e)?"laptop":/ايباد|اي باد|تابلت|لوحي|tablet|ipad/.test(e)?"tablet":/جوال|هاتف|موبايل|ايفون|phone|mobile/.test(e)?"phone":/اكس بوكس|اكس|بلاي|بلاى|نينتندو|كونسول|xbox|playstation|console|game/.test(e)?"console":/محمول|handheld|switch/.test(e)?"handheld":/سطح المكتب|مكتبي|كمبيوتر|حاسوب|desktop|computer|pc/.test(e)?"desktop":/متصفح|browser|web/.test(e)?"browser":/بث|ستريم|مشغل|صندوق|stream|streaming|media|box/.test(e)?"streaming":"browser"}var yo={tv:"تلفزيون",laptop:"لابتوب",tablet:"آيباد",phone:"جوال"},vo={tv:0,laptop:1,tablet:2,phone:3},R="url(#wm-dv-body)",nt="url(#wm-dv-glow)",_o="url(#wm-dv-shine)",ko='<svg class="wm-device-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="wm-dv-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9bcc4"/></linearGradient><linearGradient id="wm-dv-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f0610"/><stop offset=".55" stop-color="#e3151a"/><stop offset="1" stop-color="#ff4a35"/></linearGradient><linearGradient id="wm-dv-shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>',Q=(t,e,o)=>`<svg viewBox="0 0 ${t} ${e}" aria-hidden="true" focusable="false">${o}</svg>`,lt=(t,e,o,r,a)=>`<rect x="${t}" y="${e}" width="${o}" height="${r}" rx="${a}" fill="${nt}"/><rect x="${t}" y="${e}" width="${o}" height="${r*.46}" rx="${a}" fill="${_o}"/>`,So={tv:Q(176,120,`<rect width="176" height="106" rx="9" fill="${R}"/>${lt(5,5,166,96,5)}<path d="M76 37.5v31q0 4 3.5 2l26-15.5q3-2 0-4l-26-15.5q-3.5-2-3.5 2z" fill="#fff"/><path d="M40 106h12l-7 14H32zM124 106h12l8 14h-13z" fill="${R}"/>`),laptop:Q(168,108,`<path d="M31 0h106q9 0 9 9v83H22V9q0-9 9-9z" fill="${R}"/>${lt(28,6,112,80,4)}<path d="M0 95h168v3q0 10-11 10H11Q0 108 0 98z" fill="${R}"/><path d="M66 95h36q-1 5-6 5H72q-5 0-6-5z" fill="#85888f"/>`),tablet:Q(78,106,`<rect width="78" height="106" rx="10" fill="${R}"/>${lt(6,6,66,94,5)}<rect x="28" y="93" width="22" height="2.6" rx="1.3" fill="#fff" opacity=".85"/>`),phone:Q(46,90,`<rect width="46" height="90" rx="11" fill="${R}"/>${lt(4.5,4.5,37,81,7.5)}<rect x="15" y="9" width="16" height="4.6" rx="2.3" fill="#17080a"/><rect x="16" y="79.5" width="14" height="2.2" rx="1.1" fill="#fff" opacity=".85"/>`),handheld:Q(134,64,`<rect width="134" height="64" rx="17" fill="${R}"/>${lt(31,7,72,50,4)}<circle cx="16" cy="24" r="6" fill="#5b5e66"/><path d="M13 38h6v5h5v6h-5v5h-6v-5H8v-6h5z" fill="#5b5e66"/><circle cx="118" cy="40" r="6" fill="#5b5e66"/><circle cx="118" cy="19" r="4" fill="#e3151a"/><circle cx="118" cy="28" r="2.5" fill="#5b5e66"/>`),console:Q(150,100,`<path d="M42 4h66c22 0 30 17 36 46 5 24 6 44-9 47-14 3-20-17-29-27H44c-9 10-15 30-29 27C0 94 1 74 6 50 12 21 20 4 42 4z" fill="${R}"/><path d="M38 24h9v9h9v9h-9v9h-9v-9h-9v-9h9z" fill="#5b5e66"/><circle cx="104" cy="25" r="5.5" fill="${nt}"/><circle cx="104" cy="49" r="5.5" fill="${nt}"/><circle cx="92" cy="37" r="5.5" fill="${nt}"/><circle cx="116" cy="37" r="5.5" fill="${nt}"/><rect x="66" y="17" width="18" height="6" rx="3" fill="${nt}"/>`),desktop:Q(150,122,`<rect width="150" height="96" rx="9" fill="${R}"/>${lt(6,6,138,84,4)}<path d="M64 96h22l3 17h16q5 0 5 5v4H40v-4q0-5 5-5h16z" fill="${R}"/>`),browser:Q(140,100,`<rect width="140" height="100" rx="10" fill="${R}"/>${lt(6,24,128,70,4)}<circle cx="14" cy="12.5" r="3.5" fill="#e3151a"/><circle cx="25" cy="12.5" r="3.5" fill="#8c8f97"/><rect x="38" y="8" width="92" height="9" rx="4.5" fill="#8c8f97" opacity=".55"/>`),streaming:Q(116,44,`<rect y="8" width="78" height="36" rx="10" fill="${R}"/><rect x="7" y="29" width="64" height="8" rx="4" fill="${nt}"/><rect x="94" width="22" height="44" rx="9" fill="${R}"/><circle cx="105" cy="13" r="5.5" fill="${nt}"/><rect x="101" y="24" width="8" height="12" rx="4" fill="#8c8f97"/>`)},Me={tv:92,laptop:84,tablet:40,phone:25,handheld:62,console:62,desktop:74,browser:66,streaming:62};function qo(t){let e=document.createElement("div");e.className="wm-device-row",e.setAttribute("aria-hidden","true");let o=t.map(({type:a,label:n,index:i})=>({type:a,name:yo[a]||n,rank:vo[a]??10+i})).sort((a,n)=>a.rank-n.rank),r=o.reduce((a,{type:n,name:i})=>a+Math.max(Me[n],i.length*6.4),0)+20*(o.length-1);return e.style.setProperty("--total",Math.ceil(r)),e.innerHTML=ko+'<div class="wm-device-icons">'+o.map(({type:a},n)=>'<span class="wm-device-icon wm-device-icon--'+a+'" style="--w:'+Me[a]+";--n:"+n+'">'+So[a]+'<span class="wm-device-name"></span></span>').join("")+"</div>",e.querySelectorAll(".wm-device-name").forEach((a,n)=>{a.textContent=o[n].name}),e}function ae(t){for(let e of t.querySelectorAll(".product-device-panel")){let o=[...e.querySelectorAll(".product-device-panel__item")],r=Ce.get(e);if(!o.length){r?.watch?.disconnect(),r?.node.remove(),e.remove();continue}let a=o.map((l,p)=>({type:bo(l),label:(l.querySelector("strong")||l).textContent.trim(),index:p})),n=a.map(({type:l,label:p})=>l+"|"+p).join("||");if(r?.key===n&&r.node.parentElement===e)continue;r?.node.remove();let i=e.querySelector(".product-device-panel__grid");i?.classList.add("wm-device-sources");let s=qo(a);e.append(s);let c=r?.watch;c||(c=new MutationObserver(()=>ae(t)),c.observe(i,{childList:!0,subtree:!0})),Ce.set(e,{key:n,node:s,watch:c})}}var ze=new WeakMap,Ie=new WeakSet,Ao=matchMedia("(prefers-reduced-motion: reduce)"),Ot=t=>t.trim().replace(/[٠-٩]/g,e=>e.charCodeAt(0)-1632).replace(/٫/g,".");function Eo(t){if(!t)return"";let e=t.querySelectorAll(".service-price-row .riyal-amount"),o=Ot(t.querySelector(".service-request-actions [data-wm-step] span")?.textContent||"");if(e.length!==1||!/^\d{1,3}$/.test(o)||+o<1||t.querySelector(".pcp-group:has(input[required]):not(:has(input:checked))"))return"";let r=Ot(e[0].textContent);if(!/^\d{1,6}(?:\.\d{1,2})?$/.test(r))return"";let a=Math.round(Number(r)*100)*Number(o);return a>0?String(a/100)+" ريال":""}function $o(t){if(Ie.has(t))return;Ie.add(t);let e;t.addEventListener("click",o=>{if(o.defaultPrevented||t.dataset.wmLook!=="add"||t.matches(":disabled,[aria-disabled=true]"))return;let r=t.closest(".store-shell")?.querySelector(".store-header");if(!r)return;let a=()=>Number(Ot(r.querySelector(".store-cart-control__badge")?.textContent||"0")),n=a(),i=location.href,s=new MutationObserver(()=>{if(!t.isConnected||location.href!==i)return s.disconnect();a()<=n||!Number.isFinite(a())||(s.disconnect(),t.toggleAttribute("data-wm-received",!0),clearTimeout(e),e=setTimeout(()=>t.removeAttribute("data-wm-received"),2200))});s.observe(r,{subtree:!0,childList:!0,characterData:!0}),setTimeout(()=>s.disconnect(),3e3)},!0)}function je(t){ae(t);for(let o of t.querySelectorAll(".service-request-actions>div:has(>button .ph-minus)>span,.cart-line__qty>span")){let r=o.parentElement,a=Number(Ot(o.textContent));if(!Number.isFinite(a))continue;let n=ze.get(o),i=a===1?"min":a===100?"max":"mid";r.dataset.wmStep!==i&&(r.dataset.wmStep=i);let s=r.firstElementChild;!r.matches(".cart-line__qty")&&s.disabled!==a<=1&&(s.disabled=a<=1);let c=String(a<=1||s.disabled);s.getAttribute("aria-disabled")!==c&&s.setAttribute("aria-disabled",c),n!==void 0&&n!==a&&!Ao.matches&&o.animate([{transform:"translateY("+(n<a?3:-3)+"px)",opacity:.55},{transform:"none",opacity:1}],{duration:145,easing:"ease-out"}),ze.set(o,a)}let e=Eo(t.querySelector(".store-product-page__info-col"));for(let o of t.querySelectorAll(".store-product-page__info-col button[data-wm-action],.market-buy__actions>button:not(.product-apple-pay),.service-request-actions>div>button:not([aria-label],.product-apple-pay),.market-quantity__extra,.phys-pd-secondary-btn,.cart-checkout")){let r=o.textContent.trim().replace(/[\u064b-\u065f\u200e\u200f]/g,""),a=/جار|انتظار/.test(r)?"wait":/أضيف|تمت الإضافة|تم إضافة/.test(r)?"added":/نفد|غير متوفر|أعلمني/.test(r)?"out":/^(شراء|اشتري|اشتر) |^متابعة الدفع/.test(r)||o.matches(".cart-checkout")?"pay":/^أضف/.test(r)?"add":"service";o.matches(".market-buy-dock .market-buy__secondary")&&(a==="pay"||a==="add"?o.dataset.wmAction=a==="pay"?"buy":"cart":delete o.dataset.wmAction),a==="add"?($o(o),o.title!==r&&(o.title=r),o.setAttribute("aria-live","polite")):o.dataset.wmLook==="add"&&(o.removeAttribute("title"),o.removeAttribute("data-wm-received")),a==="pay"&&e&&!o.matches(".cart-checkout")?(o.dataset.wmTotal!==e&&(o.dataset.wmTotal=e),o.toggleAttribute("data-wm-wide",e.length>10)):delete o.dataset.wmTotal,o.toggleAttribute("data-wm-long",r.length>16),o.dataset.wmLook!==a&&(o.dataset.wmLook=a)}}var Ne=`@layer studio{@scope(html.wm-inner){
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
`;var Lo=".pcp-option input[type=radio]",We=new WeakMap,Pe=!1,Fe='[data-wm-action="cart"],[data-wm-action="buy"],.product-apple-pay,.phys-pd-secondary-btn,.market-buy__primary,.market-quantity__extra,.service-request-actions>button:not([aria-label])';function He(t){return t.querySelector(".service-request-fields input[type=email],input[type=email]")||[...t.querySelectorAll("label")].find(e=>e.textContent.includes("إيميلك للتفعيل"))?.control}function De(t){t.removeAttribute("aria-invalid"),t.removeAttribute("aria-errormessage"),t.parentElement.querySelector(".wm-email-error")?.remove()}function Oe(t){let e=He(t);if(!e)return;let o=t.querySelector(".pcp-group[data-wm-choice] input:checked")?.value.includes("إيميلك")||!1,r=e.closest(".service-request-fields");return(r&&r.querySelectorAll("input,select,textarea").length===1?r:e.parentElement).toggleAttribute("data-wm-skip",!o),e.required=o,o||(De(e),e.value&&(e.value="",e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))),o?e:null}function Co(t){let e=t.target,o=t.type==="click"?e.closest?.(Fe):t.submitter;if(t.type==="click"&&!o)return;let r=document.querySelector('.store-product-page__info-col:has(.pcp-group:is([data-wm-choice="84"],[data-wm-choice="87"]) input:checked)');if(!r)return;let a=s=>s&&(r.contains(s)||s.closest(".market-buy-dock,.market-buy,.service-request-actions")||s.closest(".store-page-slot")===r.closest(".store-page-slot")&&s.matches(Fe))&&!s.closest(".store-product-card,.related-products,.store-header,.market-quantity__stepper");if(t.type==="invalid"){if(e!==He(r))return}else if(o){if(!a(o))return}else if(!a(e)&&!e.contains(r)&&!e.querySelector(".market-buy-dock"))return;let n=Oe(r);if(!n||n.value.trim()&&n.validity.valid&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.value.trim()))return;t.preventDefault(),t.stopImmediatePropagation();let i=n.parentElement.querySelector(".wm-email-error");i||(i=document.createElement("p"),i.className="wm-email-error",i.id="wm-email-error",i.role="alert",n.after(i)),i.textContent=n.value.trim()?"اكتب بريدًا إلكترونيًا صحيحًا للتفعيل.":"أدخل إيميلك للتفعيل قبل متابعة الشراء.",n.setAttribute("aria-invalid","true"),n.setAttribute("aria-errormessage",i.id),n.focus({preventScroll:!0}),n.scrollIntoView({block:"center",behavior:"instant"})}function Mo(){if(!Pe){Pe=!0;for(let t of["click","submit","invalid"])document.addEventListener(t,Co,!0);document.addEventListener("input",t=>{t.target.getAttribute?.("aria-errormessage")==="wm-email-error"&&De(t.target)})}}function Re(t,e,o){let r=e.querySelector("input:checked");(o==84||o==87)&&Oe(t);let a=pt(o,r?.value),n=t.closest(".store-product-page__grid")?.querySelector(".store-product-page__main-stage img");if(!a||!n)return;let i=WAMD_ASSETS+a+"-640.avif";(n.src!==i||n.hasAttribute("srcset"))&&(n.removeAttribute("srcset"),n.src=i);let s=t.querySelector("h1")?.textContent+" — "+r.value;n.alt!==s&&(n.alt=s)}function Ve(t,e){if(!rt[e])return!1;let o=[...t.querySelectorAll(".pcp-group")].find(p=>p.querySelector("legend")?.textContent.includes("اختر اشتراكك")),r=[...o?.querySelectorAll(Lo)||[]];if(!r.length)return!1;let a=y(e),n=B(a);o.dataset.wmChoice=e,(e==84||e==87)&&Mo();for(let p of r){let m=n?.find(g=>g.label===p.value)?.price;if(!Number.isFinite(m)||!Number.isFinite(a?.price))continue;let d=p.closest("label"),u=d.querySelector(".wm-total");u||(u=document.createElement("strong"),u.className="wm-total",d.append(u));let h=Wt((Math.round(a.price*100)+Math.round(m*100))/100);u.textContent!==h&&(u.textContent=h)}let i=Number(new URLSearchParams(location.search).get("plan")),s=r.find(p=>!p.disabled&&pt(e,p.value)===i),c=r.find(p=>p.checked&&!p.disabled),l=s||c||r.find(p=>!p.disabled);return l&&We.get(o)!==e+":"+i&&(We.set(o,e+":"+i),o.hasAttribute("data-wm-listening")||(o.toggleAttribute("data-wm-listening",!0),o.addEventListener("change",()=>Re(t,o,o.dataset.wmChoice))),l.checked||l.click()),Re(t,o,e),!0}var Be='<svg viewBox="0 0 32 36" width="24" height="27" fill="none" aria-hidden="true"><path d="M9 20L4 33l6-2 3 4 3-11 3 11 3-4 6 2-5-13" fill="#af7426" stroke="#ffdf93"/><circle cx="16" cy="13" r="12" fill="#744111" stroke="#ffe2a0" stroke-width="2"/><circle cx="16" cy="13" r="9" fill="#f5c96f"/><path d="m11 13 3 3 6-6" stroke="#4b2704" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg>';function zo(t){if(t){for(let e of t.querySelectorAll(":scope>h3")){let o=e.textContent.trim(),r=o==="وش يوصلك؟"?"included":o==="ضمان ذهبي يوم بيوم"?"gold":/^(التفعيل والتسليم|تسليم سريع على واتسابك)$/.test(o)?"delivery":o==="قبل ما تطلب"?"before":"";r&&(e.dataset.wmSection=r,!e.querySelector("svg")&&["gold","delivery"].includes(r)&&e.insertAdjacentHTML("afterbegin",r==="gold"?Be:xt))}t.toggleAttribute("data-wm-copy",!!t.querySelector("[data-wm-section]"))}}function Ue(t){let e=t.querySelector(".store-product-page__info-col"),o=/^\/(?:product|p)\/.*-(\d+)\/?$/.exec(location.pathname)?.[1],r=_(o),a=e?.querySelector(".service-price-row"),n=t.querySelector(".wm-plan");if(!a||!r||wt(o)){n?.remove();return}zo(t.querySelector(".product-description"));let s=Ve(e,o)||B(y(o))?[]:ft.filter(p=>p.service===r.service&&M(y(p.id))&&Number.isFinite(y(p.id).price)),c=JSON.stringify([o,s.map(p=>[p.id,y(p.id).price,y(p.id).slug])]);if(n&&n.previousElementSibling===a&&n.dataset.key===c)return;let l=document.createElement("div");if(l.className="wm-plan",l.dataset.key=c,l.innerHTML='<div class="wm-promises"><span>'+xt+"تسليم سريع على واتسابك</span><span>"+Be+"ضمان ذهبي طول المدة</span></div>",s.length>1&&s.includes(r)){let p=document.createElement("div");p.className="wm-variants",p.setAttribute("role","group"),p.setAttribute("aria-label","خيارات الاشتراك");for(let m of s){let d=document.createElement("a"),u=document.createElement("span"),h=document.createElement("strong"),g=y(m.id);d.href=M(g),u.textContent=(m.title.endsWith("VIP")?"VIP · ":"")+m.duration+" · "+m.type,h.textContent=Wt(g.price),d.append(u,h),m===r&&d.setAttribute("aria-current","page"),p.append(d)}l.append(p)}n?.remove(),a.after(l)}var Ye=`.wm .wm-panorama{position:relative;isolation:isolate;direction:rtl;margin:clamp(18px,2.7vw,52px) 0 clamp(12px,1.7vw,30px);background:#000}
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
`;function Ge(t,e){let o=t.querySelector(".store-footer__main");if(!o)return;let r=o.querySelector(".store-footer__column nav");if(r&&!r.querySelector(".wm-destinations")){let i=document.createElement("div");i.className="wm-destinations",i.innerHTML='<a href="/">الرئيسية</a>'+kt.map(([s,c,l,p])=>`<a href="/category/${p}${["xbox","steam"].includes(s)?"#"+s:""}">${c} ${l}</a>`).join("")+'<a href="/orders">طلباتي</a>',r.prepend(i)}let a=o.querySelector(".store-footer__contact-list");if(a&&!a.querySelector(".wm-chat")){let i=document.createElement("a");i.href=gt,i.className="wm-chat",i.innerHTML=xt+" كلّمنا على واتساب",a.prepend(i)}let n=o.querySelector(".store-footer__brand");if(n||(n=document.createElement("section"),n.className="store-footer__brand",o.prepend(n)),!n.querySelector("img")){let i=document.createElement("a"),s=document.createElement("img");i.className="store-footer__identity",i.href="/",s.alt="ومض",s.width=104,s.height=71,s.src=e+"wordmark.svg",i.append(s),n.prepend(i)}n&&!n.querySelector(".wm-motto")&&n.insertAdjacentHTML("beforeend",'<p class="wm-motto">كل المتعة في مكان واحد</p>')}var ie=t=>/^\/catalog\/?$/.test(t),Vt=t=>new URLSearchParams(t.search).get("q")?.trim(),Et=t=>t.toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)).replace(/[\u064b-\u065fـ]/g,"").replace(/[:+|·\s-]+/g," ").trim(),ne={netflix:"netflix نتفليكس نتفلكس",shahid:"shahid shahed شاهد",osn:"osn plus أوسن او اس ان",disney:"disney plus ديزني",prime:"prime video amazon امازون برايم فيديو",youtube:"يوتيوب يو تيوب بريميوم youtube you tube premium","ملف خاص":"private profile individual","ملف مشترك":"shared profile مشترك","على إيميلك":"email e-mail mail ايميل بريدك بريد شخصي","حساب كامل":"full account entire",شهر:"month monthly 1 شهر واحد","3 أشهر":"3 months ثلاثة ثلاث شهور","6 أشهر":"6 months ستة ست شهور",سنة:"1 year annual سنوي عام 12 شهر"};function $t(t){let e=Et(t);if(!e)return[];let o=e.split(" "),r=[];for(let a of ft){let n=_(a.id),i=y(n.id),s=M(i);if(!s||ht(n.id))continue;let c=at(n),l=Et([c,"اشتراك",ne[n.service],...(n.variants||[n]).flatMap(p=>[p.title,p.type,p.duration,ne[p.type],ne[p.duration]]),...(B(i)||[]).map(p=>p.label),i.name].join(" "));o.every(p=>l.includes(p))&&r.push([c,"",s,n.id])}for(let a of E){let[n,i,,s]=a,c=y(s),l=M(c);!_(s)&&l&&[Z[s],n,i].some(p=>p&&Et(p).includes(e))&&r.push([n,i,l,s])}return r}function jo(t,e){let o=e.filter(([,,,c])=>_(c)&&!t.querySelector('.store-products-grid:not(.wm-hits) .store-product-card [data-companion-id="'+c+'"]')),r=o.filter(([,,,c])=>_(c).tags),a=t.querySelector(".wm-hits");if(!r.length)a?.remove();else{a||(a=document.createElement("div"),a.className="store-products-grid wm-hits",t.querySelector(".wm-search-title").after(a));let c=JSON.stringify(r.map(([,,,l])=>[l,y(l).price,y(l).slug,y(l).soldOut]));a.dataset.key!==c&&(a.dataset.key=c,a.replaceChildren(...r.map(([,,,l])=>At(y(l)))))}let n=o.filter(([,,,c])=>!_(c).tags),i=t.querySelector(".wm-matches");if(!n.length){i?.remove();return}let s=JSON.stringify(n);i?.dataset.key!==s&&(i||(i=document.createElement("div"),i.className="wm-matches",t.querySelector(".wm-search-title").after(i)),i.dataset.key=s,i.replaceChildren(...n.map(([c,,l,p])=>{let m=document.createElement("a"),d=document.createElement("img"),u=document.createElement("strong");return m.href=l,d.alt="",d.src=WAMD_ASSETS+p+"-400.avif",u.textContent=U(y(p).price),m.append(d,c,u),m})))}function Ut(){let t=document.querySelector(".store-search-overlay .store-search-input,.store-search-dialog .store-search-input"),e=t?.closest(".store-search")||t?.parentElement,o=t?.closest(".store-search-dialog,.store-search-overlay"),r=e?.nextElementSibling;r?.matches(".wm-aliases")||(r=null);for(let s of document.querySelectorAll(".wm-aliases"))s!==r&&s.remove();if(!t)return;for(let s of o.querySelectorAll(".store-search-result[href]")){let c=s.pathname.match(/-(\d+)\/?$/)?.[1];s.toggleAttribute("data-wm-replaced",ht(c));let l=_(c),p=s.querySelector(".wm-suggestion");if(!l?.tags){p?.remove();continue}Ke(s,l)}let a=o.querySelectorAll(".store-search-result[href]:not([data-wm-replaced])"),n=$t(t.value).filter(([,,,s])=>!o.querySelector('a:not(.wm-aliases a)[href$="-'+s+'"]')).slice(0,Math.max(0,4-a.length)),i=JSON.stringify(n);if(!n.length){r?.remove();return}r?.dataset.key!==i&&(r||(r=document.createElement("div"),r.className="wm-aliases",e.after(r),r.addEventListener("pointerdown",s=>{s.pointerType==="mouse"&&s.button===0&&!s.metaKey&&!s.ctrlKey&&!s.shiftKey&&!s.altKey&&s.preventDefault()},!0),r.addEventListener("click",s=>{s.target.closest?.("a")&&s.button===0&&!s.metaKey&&!s.ctrlKey&&!s.shiftKey&&!s.altKey&&s.stopPropagation()},!0)),r.dataset.key=i,r.toggleAttribute("data-wm-many",n.length>2&&n.every(s=>_(s[3])?.service===_(n[0][3])?.service)),r.replaceChildren(...n.map(([s,,c,l])=>{let p=document.createElement("a");p.href=c;let m=_(l);return m?.tags?Ke(p,m):p.textContent=m?s:Z[l]+" · "+s,p})))}function Ke(t,e){let o=it(e)+U(y(e.id).price),r=t.querySelector(".wm-suggestion"),a=e.id+o;if(r?.dataset.key===a)return;let n=document.createElement("span");n.className="wm-suggestion",n.dataset.key=a,n.innerHTML='<img alt=""><span>'+e.title+ye(e)+"</span><strong></strong>",n.firstChild.src=WAMD_ASSETS+K(e)+"-400.avif",n.lastChild.textContent=o,r?.remove(),t.append(n)}var se,ce=0,pe=!1;function Bt(t,e=!1){let o=t?.trim();if(!o||pe)return!1;let r="/catalog?q="+encodeURIComponent(o);return location.pathname==="/catalog"&&Vt(location)===o||(pe=!0,location[e?"replace":"assign"](r)),!0}function No(){document.documentElement.dataset.wmSearchBound||(document.documentElement.dataset.wmSearchBound="1",window.addEventListener("pageshow",()=>{pe=!1}),document.addEventListener("keydown",t=>{let e=t.target.closest?.(".store-search-input");e&&t.key==="Enter"&&e.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Bt(e.value))},!0),document.addEventListener("click",t=>{let e=t.target.closest?.(".store-search-btn,.store-search-icon"),o=e?.closest(".store-search")?.querySelector(".store-search-input");e&&o?.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Bt(o.value))},!0))}function le(){No();let t=ie(location.pathname),e=Vt(location);if(location.pathname==="/"&&e)return Bt(e,!0),!0;if(t&&!e)return clearTimeout(ce),ce=setTimeout(()=>{ie(location.pathname)&&!Vt(location)&&location.replace("/#wm-categories")},180),!0;clearTimeout(ce),document.documentElement.classList.toggle("wm-results",t);for(let i of document.querySelectorAll('a[href*="/catalog"]'))i.origin!==location.origin||!ie(i.pathname)||Vt(i)||(i.href="/#wm-categories",/^(كل المنتجات|الكتالوج|جميع المنتجات)$/.test(i.textContent.trim())&&(i.hidden=!0),i.dataset.wmRouted||(i.dataset.wmRouted="1",i.addEventListener("click",s=>{i.getAttribute("href")==="/#wm-categories"&&s.stopImmediatePropagation()},!0)));if(location.pathname!=="/"||location.hash!=="#wm-categories")se=null;else{let i=document.querySelector("#wm-categories");i&&se!==i&&(se=i,requestAnimationFrame(()=>i.scrollIntoView({behavior:"instant"})))}let o=document.querySelector(".store-page-slot"),r=t&&o?.querySelector(".store-products-wrap:not(.wm-fallback)"),a=document.querySelector(".wm-fallback");!t||r||!o?a?.remove():$t(e).some(([,,,i])=>_(i))?(r=a||document.createElement("section"),r.className="store-products-wrap wm-fallback",r.isConnected||o.prepend(r)):a?.remove();let n=document.querySelector(".wm-search-title");if(n&&n.parentNode!==r&&(n.parentNode?.querySelectorAll(".wm-hits,.wm-matches").forEach(i=>i.remove()),n.remove()),r&&!r.querySelector(".wm-search-title")){let i=document.createElement("h2");i.className="wm-search-title",i.textContent="نتائج البحث",r.prepend(i)}if(r){let i=$t(e);jo(r,i),i.length===1&&!_(i[0][3])&&!r.querySelector(".store-product-card")&&r.querySelector(".store-products-empty,.empty-state,[class*=empty]")&&Et(e)!==Et(i[0][0])&&Bt(i[0][0],!0)}return!1}var Ze=new Map,V;function Wo(){let t=window.navigation?.currentEntry?.key;if(t)return"wm.y."+t;let e=history.state?.position;return Number.isSafeInteger(e)?"wm.y.vue."+e:null}function Po(t){if(!t){let e=history.state?.__wmListingY;return Number.isFinite(e)&&e>=0?e:void 0}try{let e=sessionStorage.getItem(t);if(e!==null&&Number.isFinite(+e)&&+e>=0)return+e}catch{}return Ze.get(t)}function Fo(t,e){if(!(!t||!Number.isFinite(e))){Ze.set(t,e);try{sessionStorage.setItem(t,String(e))}catch{}}}function Tt(){V?.close(),V=null}function Je(t,e){let o=location.pathname;if(!o.startsWith("/category/")&&o!=="/catalog"&&o!=="/catalog/"){Tt();return}let r=Wo(),a=location.href;if(V?.url===a&&V.key===r&&!t?.persisted){V.layout?.();return}let n=V&&V.path===o&&V.hash!==location.hash,i=t?.persisted||t?.navigationType==="traverse"||t?.type==="popstate"||e&&performance.getEntriesByType("navigation")[0]?.type==="back_forward";Tt();let s=i?Po(r):n?void 0:0,c=new AbortController,l={signal:c.signal,passive:!0,capture:!0},p=Math.max(0,scrollY),m=s!==void 0;function d(){!m&&a===location.href&&(p=Math.max(0,scrollY))}function u(){c.abort(),Fo(r,p)}if(V={key:r,url:a,path:o,hash:location.hash,close:u},window.navigation?.addEventListener("navigate",d,l),window.addEventListener("click",d,l),!r){let q,L=()=>{if(clearTimeout(q),a!==location.href||m)return;d();let S=history.state;if(!(S!==null&&(!Number.isFinite(S?.__wmListingY)||Object.keys(S).length!==1))&&S?.__wmListingY!==p)try{history.replaceState({__wmListingY:p},"")}catch{}};window.addEventListener("scroll",()=>{clearTimeout(q),q=setTimeout(L,90)},{signal:c.signal,passive:!0});for(let S of["scrollend","click","pagehide"])window.addEventListener(S,L,l);c.signal.addEventListener("abort",()=>clearTimeout(q))}if(window.addEventListener("pagehide",()=>{d(),Tt()},l),window.addEventListener("scroll",()=>{m?b():d()},{signal:c.signal,passive:!0}),!m)return;let h=new AbortController,g,x,f,k=!1;function v(){m&&(m=!1,V.layout=null,h.abort(),x?.disconnect(),clearTimeout(f),cancelAnimationFrame(g),c.signal.aborted||d())}function b(){if(!m||a!==location.href)return;let q=i&&document.querySelector(".store-page-slot :is(.store-home,.store-products-wrap,.store-products-grid)");if(i&&!q)return;let L=Math.max(0,document.scrollingElement.scrollHeight-document.documentElement.clientHeight),S=Math.min(s,L);Math.abs(scrollY-S)>.5&&window.scrollTo({top:S,behavior:"instant"}),p=S,!k&&L>=s&&(!i||q.querySelector(".store-product-card"))&&(k=!0,clearTimeout(f),f=setTimeout(v,2500))}c.signal.addEventListener("abort",v,{once:!0});for(let q of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown"])window.addEventListener(q,v,{signal:h.signal,capture:!0,passive:!0});f=setTimeout(()=>{b(),v()},i?8e3:2500),x=new ResizeObserver(b),x.observe(document.body),V.layout=()=>{g||(g=requestAnimationFrame(()=>{g=0,b()}))},V.layout()}var Ro=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function Qe(t){let e=t.textContent.trim(),o=e.split(/\s+—\s+/u);if(o.length===2&&/^[\p{L}\p{N}]/u.test(o[0])&&/[A-Za-z0-9]/.test(o[0])&&/^\p{Script=Arabic}/u.test(o[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(e)&&!t.querySelector("button,input,svg,img")){let[a,n]=o;t.dataset.wmName!==a&&(t.dataset.wmName=a),t.dataset.wmDetail!==n&&(t.dataset.wmDetail=n)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function Xe(){for(let t of document.querySelectorAll(".store-search-result__content strong"))Qe(t)}var dt;function yt(){dt?.abort(),dt=null}function Ho(t,e,o){if(dt?.target===e&&dt.second===o&&dt.bar.isConnected){dt.update();return}yt();let r=dt=new AbortController,{signal:a}=r,n=document.createElement("aside");n.className="wm-return",n.dir="rtl",n.hidden=!0,n.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let i=n.querySelector("bdi"),s=n.querySelector("strong"),c=e.closest(".service-request-actions,.market-buy__actions")||e,l=t.closest(".store-shell")?.querySelector(".store-header"),p;function m(){p=0;let h=e.getBoundingClientRect(),g=o?.isConnected?o.getBoundingClientRect():h,x=Math.min(h.top,g.height?g.top:h.top),f=Math.max(h.bottom,g.bottom),k=document.querySelector(".market-buy-dock,.aj-pd-bar"),v=t.querySelector(".service-request-fields,input[type=email]")?.getBoundingClientRect(),b=!!(t.querySelector(".wm-plan")&&f>(l?.getBoundingClientRect().bottom||0))||!!(v&&v.bottom>0&&v.top<innerHeight)||!h.height||!!(k?.getClientRects().length&&getComputedStyle(k).position==="fixed")||!s.textContent||!i.textContent||f>(l?.getBoundingClientRect().bottom||0)&&x<innerHeight;n.hidden!==b&&(n.hidden=b)}function d(){p||(p=requestAnimationFrame(m))}r.target=e,r.second=o,r.bar=n,r.update=()=>{let h=t.querySelector("h1"),g=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),x=h?.dataset.wmName||h?.textContent.trim()||"",f=g?.textContent.trim()||"",k=f&&/[0-9٠-٩]/.test(f)?f+(/[ر﷼]|SAR/.test(f)?"":" ر.س"):"",v=x.endsWith("+")?x+"‎":x;i.textContent!==v&&(i.textContent=v),s.textContent!==k&&(s.textContent=k),d()},n.querySelector("button").onclick=()=>{e.isConnected&&(c.scrollIntoView({block:"center",behavior:"instant"}),e.focus({preventScroll:!0}),m())};let u=new ResizeObserver(d);u.observe(t),u.observe(c),u.observe(document.body);for(let h of["scroll","resize","pageshow"])window.addEventListener(h,d,{passive:!0,signal:a});a.addEventListener("abort",()=>{u.disconnect(),cancelAnimationFrame(p),n.remove()}),document.body.append(n),r.update()}var de;function to(t){location.hash!=="#wm-buy"&&(de=null);for(let a of t.querySelectorAll(Ro))Qe(a);let e=t.querySelector(".store-product-page__info-col"),o,r;if(e)for(let a of e.querySelectorAll("button,a[role=button]")){let n=a.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),i=/^شراء (الآن|الان|سريع)$/.test(n)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(n)?"cart":"";i!==a.dataset.wmAction&&(i?a.dataset.wmAction=i:a.dataset.wmAction&&delete a.dataset.wmAction),!(!i||!a.getClientRects().length||a.matches(":disabled,[aria-disabled=true]"))&&(i==="cart"?o=a:r=a)}if(location.hash==="#wm-buy"&&(o||r)&&de!==e){de=e;let a=e.querySelector(".pcp-group[data-wm-choice]")||e.querySelector(".service-request-fields input:not(:disabled),input[type=email]:not(:disabled)")||e.querySelector("select:not(:disabled),.pcp-option:not(:disabled),input[required]:not(:disabled)")||r||o;requestAnimationFrame(()=>{if(!a.isConnected||location.hash!=="#wm-buy")return;a.scrollIntoView({block:"center",behavior:"instant"}),(a.querySelector("input:checked:not(:disabled)")||a.querySelector("input:not(:disabled)")||a).focus({preventScroll:!0})})}(o||r)&&matchMedia("(max-width:767px)").matches?Ho(e,o||r,r):yt()}var eo=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var oo=`@layer studio{@scope (html.wm-inner){/* Opening */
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
`;var I=WAMD_ASSETS,fe=E.map(([t,e,o,r])=>({title:t,keywords:e,url:o,larmId:r})),et=document.documentElement,It=document.getElementById("wm-top")?.hasAttribute("data-preview"),W=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(Y(()=>decodeURIComponent(location.pathname))()||location.pathname),ro=It?"https://xn--1gb3ai.com":"",Y=t=>(...e)=>{try{return t(...e)}catch{}},z,A,H=!1,Mt=!1,Yt,st,mt,tt,he,Lt,jt=0,Zt=0,X,me="wamd.music.muted";function Ct(){if(!(!A||!st?.isConnected||H||document.hidden||W())){if(!A.paused){zt();return}A.volume=0,A.play().then(()=>{if(H||!st?.isConnected||document.hidden||W())return ot();Mt=!0,zt(),clearInterval(Yt),Yt=setInterval(()=>{A.volume=Math.min(.35,A.volume+.025),A.volume>=.35&&clearInterval(Yt)},60)}).catch(zt)}}function ot(){clearInterval(Yt),A?.pause(),zt()}function zt(){let t=!!A&&!A.paused&&!H;st?.setAttribute("title",t?"كتم الموسيقى":"تشغيل الموسيقى"),st?.setAttribute("aria-pressed",String(t))}function io(t,e){if(st=t.querySelector(".wm-music"),!A){H=Y(()=>localStorage.getItem(me))()==="yes",A=new Audio,A.preload="none",A.loop=!0,A.src=I+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?ot():Mt&&Ct()),window.addEventListener("pagehide",()=>{!W()&&Mt&&!H&&Y(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),A.currentTime])))(),ot()});let o=Y(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(o)&&Date.now()-o[0]<3e4&&!H&&Y(()=>{A.currentTime=o[1]})(),Y(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",a=>{a.key===me&&!W()&&(H=a.newValue==="yes",H&&ot())}),window.addEventListener("pageshow",()=>Mt&&Ct());let r=a=>{!W()&&A.paused&&!H&&!a.target.closest?.(".wm-music")&&Ct()};for(let a of["click","keydown"])document.addEventListener(a,r,!0)}zt(),Mt&&Ct(),st.addEventListener("click",()=>{H=!A.paused&&!H,Y(()=>localStorage.setItem(me,H?"yes":"no"))(),H?ot():Ct()},{signal:e})}function Vo(t,e){let o=matchMedia("(prefers-reduced-motion: reduce)"),r=t.querySelector(".wm-screen"),a="https://www.youtube-nocookie.com",n="QdBZY2fkU-0",i,s,c=!1,l=!1,p=!1,m=null,d=0,u=-1,h=!1,g=!1,x=()=>l&&!document.hidden&&!o.matches&&!e.aborted,f=(T,P=[])=>i?.contentWindow?.postMessage(JSON.stringify(T?{event:"command",func:T,args:P,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),a),k=()=>{t.classList.remove("wm-playing"),m=null,d=0};function v(){k(),clearInterval(s),i?.remove(),i=null,p=!1,u=-1,h=!1}function b(){if(o.matches||e.aborted||g)return v();c&&!i&&!document.hidden&&(i=document.createElement("iframe"),i.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",i.tabIndex=-1,i.id="wm-trailer",i.allow="autoplay; encrypted-media; picture-in-picture",i.referrerPolicy="strict-origin-when-cross-origin",i.src=a+"/embed/"+n+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(x()?1:0)+"&controls=0&loop=1&playlist="+n+"&origin="+encodeURIComponent(location.origin),i.addEventListener("load",()=>{let T=0;clearInterval(s),s=setInterval(()=>{if(p||++T>60)return clearInterval(s);f()},200)},{signal:e}),r.append(i)),x()||k(),p&&(f("mute"),f(x()?"playVideo":"pauseVideo"))}window.addEventListener("message",Y(T=>{if(T.origin!==a||!i||T.source!==i.contentWindow)return;let{event:P,info:j}=JSON.parse(T.data);if(P==="onReady"){p=!0,f("addEventListener",["onError"]),b();return}if(P==="onError"){g=!0,v();return}if(!(P!=="infoDelivery"&&P!=="initialDelivery")){if(j.muted!=null&&(h=j.muted),h||f("mute"),j.playerState!=null&&(u=j.playerState),!x()&&u===1&&f("pauseVideo"),!x()||!h||u!==1){k();return}if(typeof j.currentTime=="number"){if(m!==null){let D=j.currentTime-m;D>0&&D<1.5&&(d+=D),d>=3&&t.classList.add("wm-playing")}m=j.currentTime}}}),{signal:e});let q;function L(){q=0;let{top:T,bottom:P,height:j}=t.getBoundingClientRect(),D=T<innerHeight+230&&P>-230,vt=T<innerHeight-j*.06&&P>j*.06;(D!==c||vt!==l)&&(c=D,l=vt,b())}function S(){q||(q=setTimeout(L,80))}for(let T of["scroll","resize","pageshow","load"])window.addEventListener(T,S,{signal:e,passive:!0});let G=setInterval(()=>{document.hidden||S()},750),ut=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(G),S()},{rootMargin:"230px 0px"});ut?.observe(t),S(),document.addEventListener("visibilitychange",()=>{S(),b()},{signal:e}),o.addEventListener("change",b,{signal:e}),e.addEventListener("abort",()=>{clearInterval(G),clearTimeout(q),ut?.disconnect(),v()})}function Bo(t,e){let o=t.querySelector("dialog"),r=o.querySelector("strong"),a=o.querySelector(".wm-body");o.querySelector("button").onclick=()=>o.close(),o.onclick=i=>{(i.target===o||i.target.closest("a"))&&o.close()};let n=(i,s,c)=>{let l=document.createElement("a");l.href=c;let p=document.createElement("bdi");p.textContent=s,l.append(p),l.insertAdjacentHTML("beforeend",N("arrow")),i.append(l)};for(let i of t.querySelectorAll("[data-open]"))i.addEventListener("click",()=>{if(!It&&i.dataset.open==="search"){let s=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(s&&!s.disabled){s.click();return}}if(a.replaceChildren(),i.dataset.open==="menu"){r.textContent="القائمة",n(a,"الأقسام","#wm-categories"),n(a,"مختارات ومض","#wm-picks");for(let[s,c,l,p]of kt)n(a,c+" "+l,ro+"/category/"+p+(["xbox","steam"].includes(s)?"#"+s:""));n(a,"تواصل معنا",gt),o.showModal()}else{r.textContent="البحث";let s=document.createElement("input"),c=document.createElement("div");s.type="search",s.placeholder="ابحث عن منتج",s.setAttribute("aria-label",s.placeholder),a.append(s,c);let l=()=>{let p=s.value.trim();if(c.replaceChildren(),It)for(let m of fe.filter(d=>(d.title+" "+d.keywords).toLowerCase().includes(p.toLowerCase())))n(c,m.title,ro+m.url);else for(let[m,,d]of $t(p).slice(0,4))n(c,m,d);c.children.length||(c.textContent="لا توجد نتائج")};s.oninput=l,l(),o.showModal(),s.focus()}},{signal:e});t.addEventListener("click",i=>{let s=i.target.closest('a[href^="#wm-"]');s&&(i.preventDefault(),o.close(),document.querySelector(s.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:e})}function Uo(t,e){let o=new Set,r=[...Ft,...fe.map(n=>n.larmId)].filter(n=>{let i=_(n)?.service||n;return o.has(i)||wt(n)||!M(y(n))?!1:(o.add(i),!0)}),a=r.filter(n=>!Ft.includes(n));for(let n of t.querySelectorAll("[data-wm-id]")){let i=+n.dataset.wmId,s=r.includes(i)?i:a.shift(),c=y(s);if(!_t(c)||!M(c)||typeof c.price!="number"||!Number.isFinite(c.price)||c.price<0||typeof c.unlimitedStock!="boolean"||!c.unlimitedStock&&!Number.isFinite(c.stock))continue;let l=_(s);if(l?.tags||s!==i){n.dataset.wmId=s;let m=I+(l?K(l):s);for(let[d,u,h]of[["source","srcset",400],["img","src",640]]){let g=n.querySelector(d);g.setAttribute(g.hasAttribute("data-"+u)?"data-"+u:u,m+"-"+h+".avif")}}let p=n.querySelector("a");if(St(p,M(c),l?at(l):Z[s]||c.name,it(l)+U(c.price),qt(c)),n.hidden=!1,c.id==89){let m=t.querySelector(".wm-film-line");m.href=p.href,m.hidden=!1}}}function Yo(t,e){let o=!1,r=!1,a=0,n;async function i(){if(o||r||e.aborted||W())return;o=!0;let s=new AbortController,c=()=>s.abort(),l=setTimeout(c,18e3);e.addEventListener("abort",c,{once:!0});try{let p=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:s.signal});if(!p.ok)return;let m=await p.json();if(e.aborted||W()||m.ok===!1||!Array.isArray(m.products))return;ee(m.products),Uo(t,m.products),Ut(),t.querySelector(".wm-best").hidden=!t.querySelector(".wm-product:not([hidden])"),r=!t.querySelector(".wm-product[hidden]")}catch{}finally{o=!1,clearTimeout(l),e.removeEventListener("abort",c),!e.aborted&&!r&&!document.hidden&&++a<3&&(n=setTimeout(i,a*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!r&&(clearTimeout(n),a=0,i())},{signal:e}),e.addEventListener("abort",()=>clearTimeout(n)),i()}function no(){if(location.pathname!=="/"||document.querySelector("link[data-wm-scene]"))return;let t=document.createElement("link");t.rel="preload",t.as="image",t.fetchPriority="high",t.dataset.wmScene="",t.href=I+"ensemble"+(matchMedia("(max-width:650px)").matches?"-m":matchMedia("(max-width:1120px)").matches?"-t":"")+".avif",document.head.append(t)}function Go(t,e){let o=t.querySelector(".wm-scene"),r=t.querySelector(".wm-xbox .wm-subject"),a=t.querySelector('[data-wm-id="89"] .wm-cover'),n=t.querySelector(".wm-film"),i=[89].map(d=>[d,t.querySelector('[data-wm-id="'+d+'"] .wm-cover')]),s,c,l=()=>{c=0;let d=o.getBoundingClientRect(),u=r.getBoundingClientRect(),h=a.getBoundingClientRect(),g=d.top+d.height*.48>0,x=h.top<innerHeight&&h.bottom>0,f=n.classList.contains("wm-playing");for(let[v,b]of i){let q=b.querySelector("source"),L=b.querySelector("img"),S=g||v===89&&f;if(b.dataset.plain==="yes"===S||b.getBoundingClientRect().top>innerHeight+320&&!b.dataset.plain)continue;let G=I+(S?"mark-":"")+v+"-";L.dataset.src?(q.dataset.srcset=G+"400.avif",L.dataset.src=G+"640.avif"):(q.srcset=G+"400.avif",L.src=G+"640.avif"),b.dataset.plain=S?"yes":"no"}let k=!g&&!x&&!f;if(!s&&k&&u.top<innerHeight+350&&u.bottom>0){s=r.cloneNode(!0),s.style.visibility="hidden",s.querySelector("source").srcset=I+"duo320.avif";let v=s.querySelector("img");v.src=I+"duo576.avif",v.addEventListener("load",p,{signal:e}),r.after(s)}if(s){let v=k&&s.querySelector("img").naturalWidth>0;s.style.visibility=v?"visible":"hidden",r.style.visibility=v?"hidden":"visible"}};function p(){c||(c=requestAnimationFrame(l))}for(let d of["scroll","resize","pageshow","load"])window.addEventListener(d,p,{signal:e,passive:!0});let m=new MutationObserver(p);m.observe(n,{attributes:!0,attributeFilter:["class"]}),e.addEventListener("abort",()=>{m.disconnect(),cancelAnimationFrame(c)}),p()}function Ko(t,e){let o=a=>{let n=a.querySelector("source"),i=a.querySelector("img");n.srcset=n.dataset.srcset,i.src=i.dataset.src,n.removeAttribute("data-srcset"),i.removeAttribute("data-src")},r=window.IntersectionObserver&&new IntersectionObserver(a=>{for(let{target:n,isIntersecting:i}of a)i&&(r.unobserve(n),o(n))},{rootMargin:"300px 0px"});for(let a of t.querySelectorAll("img[data-src]"))r?r.observe(a.parentElement):o(a.parentElement);e.addEventListener("abort",()=>r?.disconnect())}function so(t,e){Ae(t,Ye,e),Ko(t,e),Go(t,e);let o=t.querySelector(".wm-cast img"),r=()=>t.style.setProperty("--wm-mask",'url("'+(o.currentSrc||o.src)+'")');o.addEventListener("load",r,{signal:e}),o.complete&&o.currentSrc&&r(),Bo(t,e),io(t,e),Vo(t.querySelector(".wm-film"),e)}function Zo(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function Gt(){tt?.abort(),tt=null,he=null,st=null,et.classList.remove("wm-active")}function Jo(){document.hidden||jt++,Zt=Date.now()+750,Gt(),ot(),!document.hidden&&jt<3&&setTimeout(Y(Qt),800)}function Qo(t){let e=tt=new AbortController,o=e.signal;he=t;let r=document.createElement("div");r.id="wm-top",r.dir="rtl",r.className="wm",r.hidden=!0,o.addEventListener("abort",()=>r.remove());try{if(t.before(r),getComputedStyle(r).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");r.innerHTML=Ee(I,fe),r.addEventListener("error",s=>{let c=s.target;c.tagName!=="IMG"||c.dataset.fallback||(c.dataset.fallback="1",c.closest(".wm-cast")?(c.parentElement.querySelector("source")?.remove(),c.src=I+"wordmark.svg"):c.style.opacity="0")},{capture:!0,signal:o}),so(r,o),r.hidden=!1,et.classList.add("wm-active"),Yo(r,o),le();let a=r.querySelector(".wm-count"),n=()=>{let s=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";a.textContent!==s&&(a.textContent=s),a.hidden=!s},i=new MutationObserver(n);i.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),n(),o.addEventListener("abort",()=>i.disconnect())}catch{tt===e&&Jo()}}function Xo(t){if(X?.isConnected)return;let e=t.querySelector(".store-header__main");e&&(X=document.createElement("div"),X.className="wm wm-inner-audio",X.innerHTML='<div class="wm-tools">'+oe+"</div>",e.append(X),io(X,new AbortController().signal))}function ue(){X&&(X.remove(),X=null,st=null)}function ao(){z?.remove(),z=null,et.classList.remove("wm-away","wm-gallery","wm-results")}function tr(t){let e=location.pathname;et.classList.toggle("wm-away",e!=="/");let o=e.startsWith("/category/")?Y(()=>decodeURIComponent(e.split("/")[2]))():"",r=o==="الألعاب"&&["#steam","#xbox"].includes(location.hash)?location.hash.slice(1):"",a=o+r,n=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب",r?Rt(r):"إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]]]).get(o),i=n&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(z&&(!i||z.nextElementSibling!==i||z.dataset.key!==a)&&(z.remove(),z=null),et.classList.toggle("wm-gallery",!!i),!i||z)return;let[s,c,l,p,m]=n,d=(h,g="")=>'<picture class="wm-figure '+g+'"><source media="(max-width:700px)" srcset="'+I+h+'320.avif"><img src="'+I+h+'576.avif" alt=""></picture>',u=s==="ai"?d(s):d({games:r==="xbox"?"duo":"hornet",films:"marquee"}[s],"wm-wide");if(z=document.createElement("section"),z.className="wm-opening wm-opening-"+s,z.dataset.key=a,z.innerHTML='<div class="wm-horizon"></div>'+u+"<h2>"+c+"<span>"+l+'</span></h2><img class="wm-chip" src="'+I+"s"+p+'.avif" alt=""><img class="wm-slice" src="'+I+"s"+m+'.avif" alt="">',s==="games"){z.dataset.first=r;let h=g=>`<a href="#${g}">${d(g==="steam"?"hornet":"duo")}<strong>ألعاب ${Rt(g)}</strong>${N("arrow")}</a>`;r?z.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="منصة الألعاب">'+["xbox","steam"].map(g=>`<a href="#${g}" aria-current="${r===g}">${Rt(g)}</a>`).join("")+"</nav>"):z.innerHTML=`<nav class="wm-doors" aria-label="اختر منصة الألعاب">${h("xbox")}${h("steam")}</nav>`}i.before(z)}var Jt;function Kt(){if(Jt||location.pathname==="/"||W())return;let t=Jt=new AbortController,e=setTimeout(()=>t.abort(),18e3);fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:t.signal}).then(o=>o.ok?o.json():null).then(o=>{t.signal.aborted||W()||!o||o.ok===!1||!Array.isArray(o.products)||location.pathname.startsWith("/category/")&&(o.ok!==!0||o.hasMore||o.nextPage||o.total>o.products.length)||(ee(o.products),Qt())}).catch(()=>{}).finally(()=>clearTimeout(e))}function er(t){let e=new URL(location.href);if(e.searchParams.has("page")){e.searchParams.delete("page"),mt=t.key=e.pathname+e.search;try{history.replaceState(history.state,"",e)}catch{mt=t.key=location.pathname+location.search}}Qt()}function Qt(t){if(It)return;let e=location.pathname+location.search,o=mt===void 0;if(e!==mt&&(mt=e,jt=0,Zt=0,Jt?.abort(),Jt=null,(location.pathname!=="/"||!tt)&&ve()),W()){Dt(),Tt(),yt(),ao(),tt&&Gt(),ue(),A&&!A.paused&&ot(),Lt?.remove(),et.classList.remove("wm-inner");return}let r=location.pathname.match(/^\/(?:product|p)\/.*-(\d+)\/?$/)?.[1],a=Nt(r);if(a){Kt();let c=y(a);if(M(c)&&B(c)?.some(l=>pt(a,l.label)===+r)){let l=new URL(M(c),location.origin);if(l.pathname!==location.pathname){l.search=location.search,l.searchParams.set("plan",r),l.hash=location.hash,location.replace(l);return}}}if(le())return;!o&&location.pathname==="/"&&no(),Je(t,o);let n=document.querySelector("#app .store-shell[data-market-front]");if(!n){Dt(),yt(),ao(),Gt(),ue(),ot(),et.classList.remove("wm-inner");return}Lt?.isConnected||(Lt=document.createElement("style"),Lt.textContent=oo+Ne+Le+eo.replaceAll("@ASSETS@",I)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(c=>"--wa-"+c+':url("'+I+c+'.avif")').join(";")+';--wa-word:url("'+I+'wordmark.svg")}@media(max-width:767px){html.wm-inner{--wa-scene:var(--wa-scene-m)}}',document.head.append(Lt)),et.classList.add("wm-inner"),tr(n);let i=Te(n,Kt,er);location.pathname!=="/"&&$e(n),ke(n,i),(document.querySelector(".store-search-input,.wm-opening-films")||location.pathname.startsWith("/catalog")||n.querySelector(".store-product-page__info-col"))&&Kt(),Ue(n),Ge(n,I),Xe(),Ut();for(let c of n.querySelectorAll(".store-page-slot .wm-matches")){let l=[...c.querySelectorAll(":scope>a[href]")];if(!l.length)continue;let p=l.map(m=>y(m.pathname.match(/-(\d+)\/?$/)?.[1]));p.every(m=>M(m)&&Number.isFinite(m.price))&&c.replaceChildren(...p.map(m=>{let d=At(m);return d.className="wm-result",d}))}location.pathname!=="/"?(to(n),je(n)):yt();let s=Zo();tt&&(s!==he||!document.getElementById("wm-top"))&&Gt(),location.pathname!=="/"&&getComputedStyle(et).getPropertyValue("--wm-theme").trim()==="1"?Xo(n):ue(),s&&!tt&&jt<3&&Date.now()>=Zt&&Qo(s),location.pathname==="/"&&!tt&&A&&!A.paused&&ot()}if(!window.__wamdFlash&&!W())if(window.__wamdFlash=!0,no(),It)so(document.getElementById("wm-top"),new AbortController().signal);else{let t=Y(Qt);document.addEventListener("input",o=>{!W()&&o.target.matches(".store-search-input")&&(Kt(),Ut())});let e=new MutationObserver(o=>{mt===location.pathname+location.search&&(W()||o.every(r=>r.attributeName==="class"&&!r.target.matches(".store-product-card__button,.store-home")||r.type==="characterData"&&!r.target.parentElement?.closest(".store-product-card__title,.store-product-card__price,.store-product-page__info-col,.market-buy,.cart-line,.cart-checkout,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),e.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled","href","data-companion-id","data-companion-product","class"]});for(let o of["popstate","pageshow","load","hashchange"])window.addEventListener(o,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!W()&&(jt=0,Zt=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{mt!==location.pathname+location.search&&t()},500),t()}})();
})();
