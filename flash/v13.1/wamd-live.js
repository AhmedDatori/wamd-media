(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var C=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var lt=[{id:83,service:"netflix",title:"نتفلكس",type:"ملف خاص",duration:"شهر",order:1},{id:118,service:"netflix",title:"نتفلكس",type:"ملف مشترك",duration:"شهر",order:2},{id:84,service:"shahid",title:"شاهد VIP",type:"ملف خاص",duration:"شهر",order:3},{id:119,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"شهر",order:4},{id:120,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"3 أشهر",order:5},{id:121,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"سنة",order:6},{id:87,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"شهر",order:7},{id:122,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"6 أشهر",order:8},{id:123,service:"osn",title:"أوسن بلس",type:"على إيميلك",duration:"6 أشهر",order:9},{id:85,service:"disney",title:"ديزني بلس",type:"ملف خاص",duration:"شهر",order:10},{id:86,service:"prime",title:"برايم فيديو",type:"ملف خاص",duration:"شهر",order:11},{id:124,service:"prime",title:"برايم فيديو",type:"حساب كامل",duration:"شهر",order:12},{id:125,service:"youtube",title:"يوتيوب بريميوم",type:"على إيميلك",duration:"شهر",order:13}],et={83:{"شهر · ملف خاص":83,"شهر · ملف مشترك":118},84:{"شهر VIP · ملف خاص":84,"شهر · على إيميلك":119,"3 أشهر · على إيميلك":120,"سنة · على إيميلك":121},86:{"شهر · ملف خاص":86,"شهر · حساب كامل":124},87:{"شهر · ملف خاص":87,"6 أشهر · ملف خاص":122,"6 أشهر · على إيميلك":123}};var B=t=>et[t?.id]&&Array.isArray(t.options)?t.options.find(e=>e?.name==="اختر اشتراكك"&&Array.isArray(e.values)&&e.values.length)?.values:void 0,nt=(t,e)=>Object.hasOwn(et[t]||{},e)?et[t][e]:null,Mt=t=>Object.keys(et).find(e=>e!=t&&Object.values(et[e]).includes(+t)),It=t=>t.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:2})+" ريال";var de={netflix:"نتفلكس",shahid:"شاهد",osn:"أوسن",disney:"ديزني",prime:"برايم",youtube:"يوتيوب"},fe=t=>t?'<span class="wm-options">'+(t.tags||[t.duration,t.type]).map(e=>"<bdi>"+e+"</bdi>").join("")+"</span>":"",rt=t=>t.tags?t.title:[t.title,t.duration,t.type].join(" · "),xt=t=>t&&t.is_active!==0&&t.is_active!==!1&&t.is_active!=="0"&&(!t.status||t.status==="active")&&!t.hidden&&!t.is_hidden&&t.visible!==!1,M=t=>typeof t?.slug=="string"&&t.slug&&!/[/?#\\]/.test(t.slug)&&!/^\.{1,2}$/.test(t.slug)?"/p/"+encodeURIComponent(t.slug):"",zt=null,Zt=null;function Gt(t){Zt=t,zt=new Map(t.filter(xt).map(e=>[+e.id,e]))}function he(){zt=Zt=null}var we=()=>Zt,y=t=>zt?.get(+t),ue=t=>t&&lt.find(e=>e.id&&+e.id==+t);function _(t){let e=ue(t),r=B(y(t));if(!e||!r)return e;let a=r.filter(c=>c.available!==!1).map(c=>ue(nt(t,c.label))).filter(Boolean),s=c=>[...new Set(a.map(p=>p[c]))],i=s("type"),o=s("duration"),n=o.length>1?o:i;return{...e,title:e.title.replace(" VIP",""),tags:n,variants:a}}var pt=t=>!!B(y(Mt(t))),Y=t=>t.tags&&Qe.includes(t.id)?"service-"+t.id:t.id,Qe=[83,84,86,87],ot=t=>t?.tags?"من ":"",dt=t=>zt&&(!y(t)||pt(t));function ge(t,e){let r=e===null?null:t.querySelector(".wm-opening-films + .store-page-slot .store-products-grid");for(let l of t.querySelectorAll(".wm-services"))l.nextElementSibling!==r&&l.remove();for(let l of t.querySelectorAll(".wm-film-grid"))if(l!==r){l.classList.remove("wm-film-grid");for(let u of l.children)u.style.removeProperty("order"),delete u.dataset.wmSpan,delete u.dataset.wmFiltered,delete u.dataset.wmPair,delete u.dataset.wmWide}if(!r)return;let a=[...r.children].filter(l=>l.matches(".store-product-card")&&!l.hasAttribute("data-wm-missing")),s=l=>_(l.querySelector("[data-companion-id]")?.dataset.companionId||l.querySelector(".store-product-card__title")?.pathname?.match(/-(\d+)$/)?.[1]),i=Object.keys(de).filter(l=>a.some(u=>s(u)?.service===l));if(!i.length){r.previousElementSibling?.matches(".wm-services")&&r.previousElementSibling.remove();return}let o=i.some(l=>a.filter(u=>s(u)?.service===l).length>1),n=o&&i.find(l=>location.hash==="#"+l)||"all",c=r.previousElementSibling;if(!o)c?.matches(".wm-services")&&c.remove();else{c?.matches(".wm-services")||(c=document.createElement("nav"),c.className="wm-services",c.setAttribute("aria-label","تصفية حسب الخدمة"),r.before(c)),c.dataset.keys!==i.join()&&(c.dataset.keys=i.join(),c.innerHTML=["all",...i].map(l=>'<a href="#'+l+'">'+(de[l]||"الكل")+"</a>").join(""));for(let l of c.children){let u=l.hash==="#"+n;l.getAttribute("aria-current")!==String(u)&&(l.setAttribute("aria-current",u),u&&(c.scrollLeft+=l.getBoundingClientRect().left+l.offsetWidth/2-c.getBoundingClientRect().left-c.clientWidth/2))}}r.classList.add("wm-film-grid");let m=a.sort((l,u)=>(s(l)?.order||99)-(s(u)?.order||99)).filter((l,u)=>{l.style.order=u;let h=n!=="all"&&s(l)?.service!==n;return l.toggleAttribute("data-wm-filtered",h),!h}),d=m.length;m.forEach((l,u)=>{l.dataset.wmSpan=d%3===1&&u===d-1?"1":"3",l.toggleAttribute("data-wm-pair",d%3===2&&u===d-2),l.toggleAttribute("data-wm-wide",d%2===1&&u===d-1)})}var xe=[["ضمان ذهبي على كل منتجاتنا","ضمانك يوم بيوم طول مدة اشتراكك"],["سهرتك تبدأ من ومض","أفلام ومسلسلات","ألعاب إكس بوكس وستيم","ذكاء اصطناعي"],["فريقنا قريب منك","متجر سعودي","تسليم سريع على واتسابك","معك قبل الطلب وبعده","ادفع بمدى أو Apple Pay أو فيزا أو ماستركارد"]];function be(t,e){let r=["#wm-picks","#wm-categories",e],a=["مختارات ومض","تصفّح الأقسام","كلّمنا على واتساب"],s=xe.map(([o,...n],c)=>{let p=c?"data-src":"src",m=c+1;return`<a class="wm-chapter" draggable="false" href="${r[c]}" aria-label="${o}، ${n.join("، ")}. ${a[c]}" ${c?'aria-hidden="true" tabindex="-1"':""}>
  <picture><source media="(max-width:767px)" ${p}set="${t}pan-phone-${m}.avif"><img ${p}="${t}pan-desktop-${m}.avif" ${c?'loading="lazy"':'fetchpriority="auto"'} width="2240" height="896" draggable="false" alt=""></picture>
  <span class="wm-points" aria-hidden="true">${n.map(d=>"<span>"+d.replace("Apple Pay",'<bdi dir="ltr">Apple Pay</bdi>')+"</span>").join("")}</span></a>`}).join(""),i=(o,n)=>`<button type="button" class="wm-nudge" data-shift="${o}" aria-label="${n}"><svg viewBox="0 0 24 40" width="18" height="30" aria-hidden="true"><path d="M21 2L3 20l18 18" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>`;return`<section class="wm-panorama" aria-label="اكتشف ومض" aria-roledescription="عارض شرائح">
 <div class="wm-window"><div class="wm-take">${s}</div>
 ${i(1,"الشريحة التالية")}${i(-1,"الشريحة السابقة")}</div>
 <div class="wm-marks">${xe.map(([o],n)=>`<button type="button" data-index="${n}" aria-label="عرض ${o}" aria-current="${!n}"></button>`).join("")}</div>
 </section>`}function ye(t,e,r){let a=t.querySelector(".wm-panorama"),s=a.querySelector(".wm-window"),i=s.firstElementChild,o=document.createElement("style");o.textContent=e,a.prepend(o);let n=[...i.children],c=[...a.querySelectorAll("[data-index]")],p=matchMedia("(prefers-reduced-motion: reduce)"),m=w=>(w%3+3)%3,d=(w,E,F,$)=>w.addEventListener(E,F,{signal:r,...$}),l=1,u=0,h=0,g=0,x=0,f=0,k=!1,v=!1,b,q=!1;function T(w){u=w;let E=Math.round(u*l);n.forEach((F,$)=>{let Yt=E-$*l+Math.round(($-u)/3)*3*l;F.style.transform="translate3d("+Yt+"px,0,0)"})}function S(){let w=window.innerWidth;l=Math.round(w<768?w*.88:Math.min(1500,w*.82)),i.style.width=l+"px",T(u)}let K=new ResizeObserver(S);K.observe(s),d(window,"resize",S),S();function mt(w){u=h=g=m(w);let E=n.includes(document.activeElement);T(u),c.forEach((F,$)=>{F.setAttribute("aria-current",String($===g)),n[$].tabIndex=$===g?0:-1,$===g?n[$].removeAttribute("aria-hidden"):n[$].setAttribute("aria-hidden","true")}),E&&n[g].focus({preventScroll:!0})}function L(w,E=!1){cancelAnimationFrame(x),h=w;let F=u,$=performance.now(),Yt=E?1050:Math.min(560,260+Math.abs(w-F)*300);if(p.matches||F===w)return mt(w);function pe(Ge){let it=Math.min(1,Math.max(0,(Ge-$)/Yt));if(it===1){mt(w);return}let Je=E?it*it*it*(10+it*(6*it-15)):1-(1-it)**3;T(F+(w-F)*Je),x=requestAnimationFrame(pe)}x=requestAnimationFrame(pe)}function P(w){L(h+w)}function j(){clearTimeout(f),!(!k||document.hidden||v||p.matches)&&(f=setTimeout(()=>{P(1),j()},7e3))}function D(){v=!0,clearTimeout(f)}let gt=new IntersectionObserver(([w])=>{k=w.isIntersecting&&w.intersectionRatio>=.25,j()},{threshold:[0,.25]});gt.observe(s),d(document,"visibilitychange",j),d(p,"change",()=>{p.matches&&(cancelAnimationFrame(x),mt(h)),j()}),d(a,"focusin",D),d(a,"pointerdown",()=>{D(),q=!1}),d(a,"keydown",w=>{D(),!(w.altKey||w.ctrlKey||w.metaKey||b)&&(w.key==="ArrowLeft"||w.key==="ArrowRight")&&(w.preventDefault(),P(w.key==="ArrowLeft"?1:-1))}),d(a,"click",w=>{if(q&&w.detail){w.preventDefault(),w.stopImmediatePropagation(),q=!1;return}let E=w.target.closest("button");E&&(D(),E.dataset.shift?P(+E.dataset.shift):L(h+m(+E.dataset.index-h+1)-1))},{capture:!0}),d(s,"dragstart",w=>w.preventDefault()),d(s,"pointerdown",w=>{!w.isPrimary||w.button!==0||w.target.closest("button")||(q=!1,cancelAnimationFrame(x),b={id:w.pointerId,start:u,x:w.clientX,y:w.clientY,last:w.clientX,time:w.timeStamp,v:0})}),d(window,"pointermove",w=>{if(w.pointerId!==b?.id)return;let E=w.clientX-b.x,F=w.clientY-b.y;if(!b.lock){if(Math.max(Math.abs(E),Math.abs(F))<5)return;if(q=!0,Math.abs(F)>Math.abs(E)){b=null,L(Math.round(u));return}b.lock=!0,s.setPointerCapture(w.pointerId),s.dataset.dragging=""}let $=w.timeStamp-b.time;$>0&&(b.v=.34*b.v+.66*(w.clientX-b.last)/$),b.time=w.timeStamp,b.last=w.clientX,T(b.start+E/l)},{passive:!0});function le(w){if(w.pointerId!==b?.id)return;let E=w.type==="pointerup"&&w.timeStamp-b.time<90?Math.min(.32,Math.max(-.32,b.v*150/l)):0;delete s.dataset.dragging,b=null,L(Math.round(u+E))}d(window,"pointerup",le),d(window,"pointercancel",le),r.addEventListener("abort",()=>{D(),cancelAnimationFrame(x),gt.disconnect(),K.disconnect()},{once:!0})}var Jt=`<button type="button" class="wm-music" aria-pressed="false" aria-label="الموسيقى"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
<circle cx="20" cy="20" r="18.5" stroke="#ccc" fill="#101014"/>
<circle class="wm-groove" cx="20" cy="20" r="15.5" fill="none" stroke="#929298" stroke-width="2" stroke-dasharray="22 27"/>
<circle class="wm-label" cx="20" cy="20" r="12.5" fill="white"/>
<path fill="black" d="M14 16h2v8h-2zM19 12h2v16h-2zM24 15h2v10h-2z"/>
<path fill="black" d="M11 18h3l5-4v12l-5-4h-3Z M21 18l1-1 2.5 2.2L27 17l1 1-2.4 2.4L28 23l-1 1-2.5-2.4L22 24l-1-1 2.4-2.6Z"/>
</svg><b>الموسيقى</b></button>`,bt=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],jt=[83,89,96,95,88,85,92,97],tr={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},N=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${tr[t]}"/></svg>`,ft='<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22l1.45-5A10.25 10.25 0 1 1 7 20.55Zm2.65-2.65 2.63-.72.36.21a8.3 8.3 0 1 0-2.49-2.5l.2.36Z" fill-rule="evenodd"/><path d="M8.3 6.6c.55 0 .8.04 1 .54l1.05 2.5c.16.42-.21.85-.84 1.6-.22.26-.12.5.03.72a8.7 8.7 0 0 0 3.92 3.38c.36.14.55.06.77-.19l1.07-1.31c.18-.2.41-.27.73-.13l2.55 1.23c.38.19.23 1.36-.13 1.95-.5.84-1.97 1.49-3.27 1.15-4.07-1.06-7.28-4.2-8.48-7.36-.72-1.87.49-4.08 1.6-4.08Z"/></svg>',ut="https://wa.me/966543788610",Z={83:"نتفلكس",84:"شاهد VIP",85:"ديزني بلس",86:"برايم فيديو",87:"أوسن بلس",88:"إي إيه سبورتس إف سي 27",89:"جراند ثفت أوتو 6",90:"كول أوف ديوتي: مودرن وورفير 4",91:"فورزا هورايزن 6",92:"آرك رايدرز",93:"سبليت فيكشن",94:"ريزدنت إيفل ريكويم",95:"هولو نايت: سيلكسونغ",96:"اشتراك شات جي بي تي بلس",97:"اشتراك جوجل جيميناي"};function G(t){return/\bxbox\b|إكس بوكس|اكس بوكس/i.test(t)?"xbox":/\bsteam\b|ستيم/i.test(t)?"steam":""}var Nt=t=>t==="steam"?"ستيم":t==="xbox"?"إكس بوكس":"",V=t=>t.toLocaleString("ar-SA-u-nu-arab",{maximumFractionDigits:2})+" ريال";function ve(t,e,r=""){let a=m=>t+m,s=`<img width="88" height="60" src="${a("wordmark.svg")}" alt="ومض">`,i=(m,d)=>`<img loading="lazy" class="wm-shard wm-${d}" src="${a("s"+m+".avif")}" alt="" width="192" height="192">`,o=(m,d,l,u="",h=!0,g=650)=>{let x=h&&l!=="wm-subject"?"data-src":"src";return`<picture class="${l}"><source media="(max-width:${g}px)" ${x}set="${t+m}.avif"><img ${x}="${t+d}.avif" alt="${u}" ${h?'loading="lazy"':'fetchpriority="high"'}>${l==="wm-cast"?"<i></i>":""}</picture>`},n=bt.map(([m,d,l,u,h,g])=>`<a class="wm-card wm-${m}" href="${r}/category/${u}${m==="steam"||m==="xbox"?"#"+m:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${o(m==="films"?"filmcard320":m+"320",m==="films"?"filmcard576":m+"576","wm-subject")}${i(h,"red")}${i(g,"metal")}
 <span class="wm-copy"><b>${d}</b><span>${l}</span></span>
 <span class="wm-shop">تسوّق الآن ${N("cart")}</span></a>`).join(""),c=jt.map(m=>{let d=e.find(h=>h.larmId===m),l=r+d.url,u=Z[m]||d.title;return`<article class="wm-product" data-wm-id="${m}" ${r?"":"hidden"}><a class="wm-picture" ${r?'href="'+l+'#wm-buy" aria-label="'+u+'"':""}>${o(m+"-400",m+"-640","wm-cover")}<span class="wm-shop" aria-hidden="true">تسوّق الآن${N("cart")}</span></a></article>`}).join(""),p=(m,d)=>`<h2 class="wm-title"><small>${m}</small><strong>${d}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${N("menu")}</button><button aria-label="البحث" data-open="search">${N("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${s}</a>
 <div><a aria-label="السلة" href="${r}/cart">${N("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${r}/orders">${N("user")}</a>
 ${Jt}</div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 <picture class="wm-scene"><source media="(max-width:650px)" srcset="${t}ensemble-m.avif"><source media="(max-width:1120px)" srcset="${t}ensemble-t.avif"><img src="${t}ensemble.avif" alt="" fetchpriority="high"></picture>
 <div class="wm-stage">

 <h1 class="wm-sign">${o("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل المتعة في مكان واحد</p><a href="#wm-categories">تسوّق الآن ${N("arrow")}</a></div>
 </div></section>
 ${be(t,ut)}
 <section class="wm-rooms wm-wrap" id="wm-categories">${p("تصفّح","الأقسام")}<div class="wm-grid">${n}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${o("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${i(4,"near")}${i(7,"far")}
 <a class="wm-film-line" ${r?'href="'+r+e.find(m=>m.larmId===89).url+'"':"hidden"}>إلى شوارع فايس سيتي ${N("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${p("مختارات","ومض")}<div class="wm-list">${c}</div>
 </section>
 <section class="wm-support wm-wrap"><span class="wm-help">${o("support-phone","support-figure","wm-ad","",!0,760)}${i(4,"ruby")}${i(7,"silver")}</span>
 <div><h2>معك قبل الطلب وبعده</h2><p>محتار وش تختار، أو واجهك شي في طلبك؟ راسلنا في أي وقت، ونبقى معك خطوة بخطوة لين تضبط أمورك.</p><a href="${ut}">${ft} كلّمنا على واتساب</a></div></section>
 </main>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${N("close")}</button></div><div class="wm-body"></div></dialog>`}function er(t){let e=t?.textContent.trim().replace(/[٠-٩]/g,r=>"٠١٢٣٤٥٦٧٨٩".indexOf(r)).replace(/[٬,]/g,"").replace("٫",".");return/^\d+(\.\d{1,2})?$/.test(e)?V(Number(e)):""}function yt(t,e,r,a,s){let i=e.split("#")[0]+"#wm-buy";t.getAttribute("href")!==i&&t.setAttribute("href",i),t.classList.contains("wm-picture")||t.classList.add("wm-picture"),t.toggleAttribute("data-wm-out",!!s);let o=[r,a,s?"نفد المخزون":"تسوّق الآن"].filter(Boolean).join(" — ");t.getAttribute("aria-label")!==o&&t.setAttribute("aria-label",o);let n=t.querySelector(".wm-shop");n||(n=document.createElement("span"),n.className="wm-shop",n.setAttribute("aria-hidden","true"),t.append(n));let c=s?"نفد المخزون":"تسوّق الآن";n.textContent!==c&&(n.innerHTML=c+(s?"":N("cart")))}var vt=t=>t?.soldOut||t?.unlimitedStock===!1&&t.stock!=null&&t.stock<=0;function _e(t){for(let e of t.querySelectorAll(".store-page-slot :is(.store-product-card,.related-products__card,.cart-upsell article)")){if(e.closest(".wm-complete,.wm-hits,.store-search-dialog"))continue;let r=e.querySelector(".store-product-card__media")||e,a=r.querySelector("a[href]:has(img)");if(!a||a.origin!==location.origin||!/^\/(p|product)\//.test(a.pathname))continue;let s=e.querySelector(".store-product-card__title,:scope>div>a:not(:has(img)),h3"),i=e.querySelector(".store-product-card__button,button.is-unavailable"),o=r.dataset.companionId||a.pathname.match(/-(\d+)\/?$/)?.[1],n=y(o),c=_(o),p=G(s?.textContent||"")||G(r.dataset.companionProduct||"")||G(a.pathname)||G(C.find(g=>g[3]==o)?.[2]||"");e.dataset.wmPlatform!==p&&(e.dataset.wmPlatform=p),e.toggleAttribute("data-wm-missing",!!(c&&dt(o)&&!e.closest(".store-products-wrap:has(.store-pagination)")));let m=a.querySelector("img"),d=c?rt(c):Z[o]||s?.textContent.trim()||n?.name||m.alt,l=er(e.querySelector(".store-product-card__price .riyal-amount,.riyal-amount")),u=c?.tags?ot(c)+V(n.price):l||(Number.isFinite(n?.price)?V(n.price):"");if(!d)continue;if(c?.tags){let g=WAMD_ASSETS+Y(c)+"-640.avif";m.src!==g&&(m.removeAttribute("srcset"),m.src=g)}let h=i?.classList.contains("is-unavailable")||vt(n)||!!e.querySelector("[data-sold-out],.is-sold-out");yt(a,a.href,d,u,h),e.toggleAttribute("data-wm-picture",!0),s?.matches("a[href]")&&s!==a&&s.removeAttribute("href")}}var Xt=t=>String(t||"").trim().toLowerCase().replace(/[\s_-]+/g,"-"),rr=t=>+(t.querySelector("[data-companion-id]")?.dataset.companionId||t.querySelector("a[href]")?.pathname?.match(/-(\d+)\/?$/)?.[1]),Wt="أفلام-ومسلسلات",ht=12;function or(t,e,r,a){let s=[...t.querySelectorAll(".store-product-card")].map(rr);if(r.some(f=>!f||!Number.isSafeInteger(+f.id)||+f.id<=0||f.categoryIds!=null&&!Array.isArray(f.categoryIds)))return;let i=new Map(r.map(f=>[+f.id,f]));if(!s.length||new Set(s).size!==s.length||i.size!==r.length||s.some(f=>!f||!i.has(f)))return;let o=s.map(f=>i.get(f)),n=f=>Xt(f.category)===e||Xt(f.categorySlug)===e,c=(o[0].categoryIds||[]).filter(f=>o.every(k=>k.categoryIds?.includes(f))),p=c.length===1?c[0]:null;if(!o.some(n)&&(!p||e===Wt&&!o.some(f=>_(f.id))))return;let m=r.filter(f=>n(f)||p!=null&&f.categoryIds?.includes(p));if(o.some(f=>!m.includes(f)))return;let d=[...a?.querySelectorAll("button,a")||[]].map(f=>Number(f.textContent.trim().replace(/[٠-٩]/g,k=>"٠١٢٣٤٥٦٧٨٩".indexOf(k)))).filter(Number.isSafeInteger),l=a?.querySelector("[aria-current=page],.is-current"),u=Number(l?.textContent.trim().replace(/[٠-٩]/g,f=>"٠١٢٣٤٥٦٧٨٩".indexOf(f)))||1,h=Math.max(a?2:1,u,...d),g=Math.max((h-1)*ht+1,(u-1)*ht+s.length);if(m.length<g||u<h&&s.length!==ht)return;let x=m.filter(f=>xt(f)&&!pt(f.id));if(!(!x.length||x.some(f=>!M(f)||!f.slug.trim()||typeof f.name!="string"||!f.name.trim()||!Number.isFinite(f.price)||f.price<0))&&new Set(x.map(f=>f.slug)).size===x.length)return e===Wt&&x.sort((f,k)=>(_(f.id)?.order||99)-(_(k.id)?.order||99)),x}function _t(t){let e=_(t.id),r=e?.title||Z[t.id]||t.name,a=M(t),s=e?rt(e):r,i=G(t.name)||G(t.slug)||G(C.find(m=>m[3]==t.id)?.[2]||""),o=document.createElement("article");o.className="store-product-card",o.dataset.wmPlatform=i,o.dataset.wmPicture="",o.innerHTML='<div class="store-product-card__media"><a><img width="640" height="640" alt=""></a></div>';let n=o.firstChild,c=n.firstChild,p=c.firstChild;return n.dataset.companionId=t.id,yt(c,new URL(a,location.origin).href,s,ot(e)+V(t.price),vt(t)),e?(p.srcset=WAMD_ASSETS+Y(e)+"-400.avif 400w, "+WAMD_ASSETS+Y(e)+"-640.avif 640w",p.sizes="(max-width:920px) 48vw, 400px",p.src=WAMD_ASSETS+Y(e)+"-640.avif"):t.image&&/^(https:\/\/|\/[^/])/.test(t.image)?p.src=t.image:p.src=WAMD_ASSETS+"wordmark.svg",o}var O;function Pt(){O?.cancel(),O=null}function ke(t,e,r){let a=t.querySelector(".store-page-slot"),s=location.pathname.startsWith("/category/")&&a?.querySelector(".store-products-grid:not(.wm-complete)"),i=location.pathname+location.search;if(O&&(O.grid!==s||O.key!==i||O.node&&!O.node.isConnected)&&Pt(),!s)return;let o=a.querySelector(".store-pagination"),n=!!o||Number(new URLSearchParams(location.search).get("page"))>1,c=Xt(decodeURIComponent(location.pathname.split("/")[2]));if(!n&&s.children.length<ht&&c!==Wt&&!O)return;if(e(),O)return O.node||null;let p=we();if(!p)return null;if(!n&&s.children.length<ht&&p.length&&!p.some(x=>x.category||x.categoryIds))return;let m=or(s,c,p,o);if(!m)return null;if(!n&&m.length<=ht&&c!==Wt)return;let d=document.createElement("div");d.className="store-products-grid wm-complete",d.append(...m.map(_t));let l=O={grid:s,key:i,cancel(){clearTimeout(h),d.remove()}};function u(){l!==O||l.node||!s.isConnected||i!==location.pathname+location.search||(clearTimeout(h),l.node=d,s.before(d),r(l))}let h=setTimeout(u,180),g=[...d.children].filter(x=>c==="الألعاب"?x.dataset.wmPlatform===location.hash.slice(1):!location.hash||location.hash==="#all"||_(x.firstChild.dataset.companionId)?.service===location.hash.slice(1)).slice(0,4);return Promise.allSettled(g.map(x=>x.querySelector("img").decode())).then(u),null}var Se=`@layer studio{@scope(html.wm-inner){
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
`;var ir=".pcp-option input[type=radio]",qe=new WeakMap,Ae=!1,Ee='[data-wm-action="cart"],[data-wm-action="buy"],.product-apple-pay,.phys-pd-secondary-btn,.market-buy__primary,.market-quantity__extra,.service-request-actions>button:not([aria-label])';function Ce(t){return t.querySelector(".service-request-fields input[type=email],input[type=email]")||[...t.querySelectorAll("label")].find(e=>e.textContent.includes("إيميلك للتفعيل"))?.control}function Te(t){t.removeAttribute("aria-invalid"),t.removeAttribute("aria-errormessage"),t.parentElement.querySelector(".wm-email-error")?.remove()}function $e(t){let e=Ce(t);if(!e)return;let r=t.querySelector(".pcp-group[data-wm-choice] input:checked")?.value.includes("إيميلك")||!1,a=e.closest(".service-request-fields");return(a&&a.querySelectorAll("input,select,textarea").length===1?a:e.parentElement).toggleAttribute("data-wm-skip",!r),e.required=r,r||(Te(e),e.value&&(e.value="",e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))),r?e:null}function nr(t){let e=t.target,r=t.type==="click"?e.closest?.(Ee):t.submitter;if(t.type==="click"&&!r)return;let a=document.querySelector('.store-product-page__info-col:has(.pcp-group:is([data-wm-choice="84"],[data-wm-choice="87"]) input:checked)');if(!a)return;let s=n=>n&&(a.contains(n)||n.closest(".market-buy-dock,.market-buy,.service-request-actions")||n.closest(".store-page-slot")===a.closest(".store-page-slot")&&n.matches(Ee))&&!n.closest(".store-product-card,.related-products,.store-header,.market-quantity__stepper");if(t.type==="invalid"){if(e!==Ce(a))return}else if(r){if(!s(r))return}else if(!s(e)&&!e.contains(a)&&!e.querySelector(".market-buy-dock"))return;let i=$e(a);if(!i||i.value.trim()&&i.validity.valid&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()))return;t.preventDefault(),t.stopImmediatePropagation();let o=i.parentElement.querySelector(".wm-email-error");o||(o=document.createElement("p"),o.className="wm-email-error",o.id="wm-email-error",o.role="alert",i.after(o)),o.textContent=i.value.trim()?"اكتب بريدًا إلكترونيًا صحيحًا للتفعيل.":"أدخل إيميلك للتفعيل قبل متابعة الشراء.",i.setAttribute("aria-invalid","true"),i.setAttribute("aria-errormessage",o.id),i.focus({preventScroll:!0}),i.scrollIntoView({block:"center",behavior:"instant"})}function sr(){if(!Ae){Ae=!0;for(let t of["click","submit","invalid"])document.addEventListener(t,nr,!0);document.addEventListener("input",t=>{t.target.getAttribute?.("aria-errormessage")==="wm-email-error"&&Te(t.target)})}}function Le(t,e,r){let a=e.querySelector("input:checked");(r==84||r==87)&&$e(t);let s=nt(r,a?.value),i=t.closest(".store-product-page__grid")?.querySelector(".store-product-page__main-stage img");if(!s||!i)return;let o=WAMD_ASSETS+s+"-640.avif";(i.src!==o||i.hasAttribute("srcset"))&&(i.removeAttribute("srcset"),i.src=o);let n=t.querySelector("h1")?.textContent+" — "+a.value;i.alt!==n&&(i.alt=n)}function Me(t,e){if(!et[e])return!1;let r=[...t.querySelectorAll(".pcp-group")].find(m=>m.querySelector("legend")?.textContent.includes("اختر اشتراكك")),a=[...r?.querySelectorAll(ir)||[]];if(!a.length)return!1;let s=y(e),i=B(s);r.dataset.wmChoice=e,(e==84||e==87)&&sr();for(let m of a){let d=i?.find(g=>g.label===m.value)?.price;if(!Number.isFinite(d)||!Number.isFinite(s?.price))continue;let l=m.closest("label"),u=l.querySelector(".wm-total");u||(u=document.createElement("strong"),u.className="wm-total",l.append(u));let h=It((Math.round(s.price*100)+Math.round(d*100))/100);u.textContent!==h&&(u.textContent=h)}let o=Number(new URLSearchParams(location.search).get("plan")),n=a.find(m=>!m.disabled&&nt(e,m.value)===o),c=a.find(m=>m.checked&&!m.disabled),p=n||c||a.find(m=>!m.disabled);return p&&qe.get(r)!==e+":"+o&&(qe.set(r,e+":"+o),r.hasAttribute("data-wm-listening")||(r.toggleAttribute("data-wm-listening",!0),r.addEventListener("change",()=>Le(t,r,r.dataset.wmChoice))),p.checked||p.click()),Le(t,r,e),!0}var Ie='<svg viewBox="0 0 32 36" width="24" height="27" fill="none" aria-hidden="true"><path d="M9 20L4 33l6-2 3 4 3-11 3 11 3-4 6 2-5-13" fill="#af7426" stroke="#ffdf93"/><circle cx="16" cy="13" r="12" fill="#744111" stroke="#ffe2a0" stroke-width="2"/><circle cx="16" cy="13" r="9" fill="#f5c96f"/><path d="m11 13 3 3 6-6" stroke="#4b2704" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg>';function cr(t){if(t){for(let e of t.querySelectorAll(":scope>h3")){let r=e.textContent.trim(),a=r==="وش يوصلك؟"?"included":r==="ضمان ذهبي يوم بيوم"?"gold":/^(التفعيل والتسليم|تسليم سريع على واتسابك)$/.test(r)?"delivery":r==="قبل ما تطلب"?"before":"";a&&(e.dataset.wmSection=a,!e.querySelector("svg")&&["gold","delivery"].includes(a)&&e.insertAdjacentHTML("afterbegin",a==="gold"?Ie:ft))}t.toggleAttribute("data-wm-copy",!!t.querySelector("[data-wm-section]"))}}function ze(t){let e=t.querySelector(".store-product-page__info-col"),r=/^\/(?:product|p)\/.*-(\d+)\/?$/.exec(location.pathname)?.[1],a=_(r),s=e?.querySelector(".service-price-row"),i=t.querySelector(".wm-plan");if(!s||!a||dt(r)){i?.remove();return}cr(t.querySelector(".product-description"));let n=Me(e,r)||B(y(r))?[]:lt.filter(m=>m.service===a.service&&M(y(m.id))&&Number.isFinite(y(m.id).price)),c=JSON.stringify([r,n.map(m=>[m.id,y(m.id).price,y(m.id).slug])]);if(i&&i.previousElementSibling===s&&i.dataset.key===c)return;let p=document.createElement("div");if(p.className="wm-plan",p.dataset.key=c,p.innerHTML='<div class="wm-promises"><span>'+ft+"تسليم سريع على واتسابك</span><span>"+Ie+"ضمان ذهبي طول المدة</span></div>",n.length>1&&n.includes(a)){let m=document.createElement("div");m.className="wm-variants",m.setAttribute("role","group"),m.setAttribute("aria-label","خيارات الاشتراك");for(let d of n){let l=document.createElement("a"),u=document.createElement("span"),h=document.createElement("strong"),g=y(d.id);l.href=M(g),u.textContent=(d.title.endsWith("VIP")?"VIP · ":"")+d.duration+" · "+d.type,h.textContent=It(g.price),l.append(u,h),d===a&&l.setAttribute("aria-current","page"),m.append(l)}p.append(m)}i?.remove(),s.after(p)}var je=`.wm .wm-panorama{position:relative;isolation:isolate;direction:rtl;margin:clamp(18px,2.7vw,52px) 0 clamp(12px,1.7vw,30px);background:#000}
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
`;function Ne(t,e){let r=t.querySelector(".store-footer__main");if(!r)return;let a=r.querySelector(".store-footer__column nav");if(a&&!a.querySelector(".wm-destinations")){let o=document.createElement("div");o.className="wm-destinations",o.innerHTML='<a href="/">الرئيسية</a>'+bt.map(([n,c,p,m])=>`<a href="/category/${m}${["xbox","steam"].includes(n)?"#"+n:""}">${c} ${p}</a>`).join("")+'<a href="/orders">طلباتي</a>',a.prepend(o)}let s=r.querySelector(".store-footer__contact-list");if(s&&!s.querySelector(".wm-chat")){let o=document.createElement("a");o.href=ut,o.className="wm-chat",o.innerHTML=ft+" كلّمنا على واتساب",s.prepend(o)}let i=r.querySelector(".store-footer__brand");if(i||(i=document.createElement("section"),i.className="store-footer__brand",r.prepend(i)),!i.querySelector("img")){let o=document.createElement("a"),n=document.createElement("img");o.className="store-footer__identity",o.href="/",n.alt="ومض",n.width=104,n.height=71,n.src=e+"wordmark.svg",o.append(n),i.prepend(o)}i&&!i.querySelector(".wm-motto")&&i.insertAdjacentHTML("beforeend",'<p class="wm-motto">كل المتعة في مكان واحد</p>')}var Qt=t=>/^\/catalog\/?$/.test(t),Ft=t=>new URLSearchParams(t.search).get("q")?.trim(),kt=t=>t.toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)).replace(/[\u064b-\u065fـ]/g,"").replace(/[:+|·\s-]+/g," ").trim(),te={netflix:"netflix نتفليكس نتفلكس",shahid:"shahid shahed شاهد",osn:"osn plus أوسن او اس ان",disney:"disney plus ديزني",prime:"prime video amazon امازون برايم فيديو",youtube:"يوتيوب يو تيوب بريميوم youtube you tube premium","ملف خاص":"private profile individual","ملف مشترك":"shared profile مشترك","على إيميلك":"email e-mail mail ايميل بريدك بريد شخصي","حساب كامل":"full account entire",شهر:"month monthly 1 شهر واحد","3 أشهر":"3 months ثلاثة ثلاث شهور","6 أشهر":"6 months ستة ست شهور",سنة:"1 year annual سنوي عام 12 شهر"};function St(t){let e=kt(t);if(!e)return[];let r=e.split(" "),a=[];for(let s of lt){let i=_(s.id),o=y(i.id),n=M(o);if(!n||pt(i.id))continue;let c=rt(i),p=kt([c,"اشتراك",te[i.service],...(i.variants||[i]).flatMap(m=>[m.title,m.type,m.duration,te[m.type],te[m.duration]]),...(B(o)||[]).map(m=>m.label),o.name].join(" "));r.every(m=>p.includes(m))&&a.push([c,"",n,i.id])}for(let s of C){let[i,o,,n]=s,c=y(n),p=M(c);!_(n)&&p&&[Z[n],i,o].some(m=>m&&kt(m).includes(e))&&a.push([i,o,p,n])}return a}function lr(t,e){let r=e.filter(([,,,c])=>_(c)&&!t.querySelector('.store-products-grid:not(.wm-hits) .store-product-card [data-companion-id="'+c+'"]')),a=r.filter(([,,,c])=>_(c).tags),s=t.querySelector(".wm-hits");if(!a.length)s?.remove();else{s||(s=document.createElement("div"),s.className="store-products-grid wm-hits",t.querySelector(".wm-search-title").after(s));let c=JSON.stringify(a.map(([,,,p])=>[p,y(p).price,y(p).slug,y(p).soldOut]));s.dataset.key!==c&&(s.dataset.key=c,s.replaceChildren(...a.map(([,,,p])=>_t(y(p)))))}let i=r.filter(([,,,c])=>!_(c).tags),o=t.querySelector(".wm-matches");if(!i.length){o?.remove();return}let n=JSON.stringify(i);o?.dataset.key!==n&&(o||(o=document.createElement("div"),o.className="wm-matches",t.querySelector(".wm-search-title").after(o)),o.dataset.key=n,o.replaceChildren(...i.map(([c,,p,m])=>{let d=document.createElement("a"),l=document.createElement("img"),u=document.createElement("strong");return d.href=p,l.alt="",l.src=WAMD_ASSETS+m+"-400.avif",u.textContent=V(y(m).price),d.append(l,c,u),d})))}function Dt(){let t=document.querySelector(".store-search-overlay .store-search-input,.store-search-dialog .store-search-input"),e=t?.closest(".store-search")||t?.parentElement,r=t?.closest(".store-search-dialog,.store-search-overlay"),a=e?.nextElementSibling;a?.matches(".wm-aliases")||(a=null);for(let n of document.querySelectorAll(".wm-aliases"))n!==a&&n.remove();if(!t)return;for(let n of r.querySelectorAll(".store-search-result[href]")){let c=n.pathname.match(/-(\d+)\/?$/)?.[1];n.toggleAttribute("data-wm-replaced",pt(c));let p=_(c),m=n.querySelector(".wm-suggestion");if(!p?.tags){m?.remove();continue}We(n,p)}let s=r.querySelectorAll(".store-search-result[href]:not([data-wm-replaced])"),i=St(t.value).filter(([,,,n])=>!r.querySelector('a:not(.wm-aliases a)[href$="-'+n+'"]')).slice(0,Math.max(0,4-s.length)),o=JSON.stringify(i);if(!i.length){a?.remove();return}a?.dataset.key!==o&&(a||(a=document.createElement("div"),a.className="wm-aliases",e.after(a),a.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button===0&&!n.metaKey&&!n.ctrlKey&&!n.shiftKey&&!n.altKey&&n.preventDefault()},!0),a.addEventListener("click",n=>{n.target.closest?.("a")&&n.button===0&&!n.metaKey&&!n.ctrlKey&&!n.shiftKey&&!n.altKey&&n.stopPropagation()},!0)),a.dataset.key=o,a.toggleAttribute("data-wm-many",i.length>2&&i.every(n=>_(n[3])?.service===_(i[0][3])?.service)),a.replaceChildren(...i.map(([n,,c,p])=>{let m=document.createElement("a");m.href=c;let d=_(p);return d?.tags?We(m,d):m.textContent=d?n:Z[p]+" · "+n,m})))}function We(t,e){let r=ot(e)+V(y(e.id).price),a=t.querySelector(".wm-suggestion"),s=e.id+r;if(a?.dataset.key===s)return;let i=document.createElement("span");i.className="wm-suggestion",i.dataset.key=s,i.innerHTML='<img alt=""><span>'+e.title+fe(e)+"</span><strong></strong>",i.firstChild.src=WAMD_ASSETS+Y(e)+"-400.avif",i.lastChild.textContent=r,a?.remove(),t.append(i)}var ee,re=0,oe=!1;function Rt(t,e=!1){let r=t?.trim();if(!r||oe)return!1;let a="/catalog?q="+encodeURIComponent(r);return location.pathname==="/catalog"&&Ft(location)===r||(oe=!0,location[e?"replace":"assign"](a)),!0}function pr(){document.documentElement.dataset.wmSearchBound||(document.documentElement.dataset.wmSearchBound="1",window.addEventListener("pageshow",()=>{oe=!1}),document.addEventListener("keydown",t=>{let e=t.target.closest?.(".store-search-input");e&&t.key==="Enter"&&e.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Rt(e.value))},!0),document.addEventListener("click",t=>{let e=t.target.closest?.(".store-search-btn,.store-search-icon"),r=e?.closest(".store-search")?.querySelector(".store-search-input");e&&r?.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),Rt(r.value))},!0))}function ae(){pr();let t=Qt(location.pathname),e=Ft(location);if(location.pathname==="/"&&e)return Rt(e,!0),!0;if(t&&!e)return clearTimeout(re),re=setTimeout(()=>{Qt(location.pathname)&&!Ft(location)&&location.replace("/#wm-categories")},180),!0;clearTimeout(re),document.documentElement.classList.toggle("wm-results",t);for(let o of document.querySelectorAll('a[href*="/catalog"]'))o.origin!==location.origin||!Qt(o.pathname)||Ft(o)||(o.href="/#wm-categories",/^(كل المنتجات|الكتالوج|جميع المنتجات)$/.test(o.textContent.trim())&&(o.hidden=!0),o.dataset.wmRouted||(o.dataset.wmRouted="1",o.addEventListener("click",n=>{o.getAttribute("href")==="/#wm-categories"&&n.stopImmediatePropagation()},!0)));if(location.pathname!=="/"||location.hash!=="#wm-categories")ee=null;else{let o=document.querySelector("#wm-categories");o&&ee!==o&&(ee=o,requestAnimationFrame(()=>o.scrollIntoView({behavior:"instant"})))}let r=document.querySelector(".store-page-slot"),a=t&&r?.querySelector(".store-products-wrap:not(.wm-fallback)"),s=document.querySelector(".wm-fallback");!t||a||!r?s?.remove():St(e).some(([,,,o])=>_(o))?(a=s||document.createElement("section"),a.className="store-products-wrap wm-fallback",a.isConnected||r.prepend(a)):s?.remove();let i=document.querySelector(".wm-search-title");if(i&&i.parentNode!==a&&(i.parentNode?.querySelectorAll(".wm-hits,.wm-matches").forEach(o=>o.remove()),i.remove()),a&&!a.querySelector(".wm-search-title")){let o=document.createElement("h2");o.className="wm-search-title",o.textContent="نتائج البحث",a.prepend(o)}if(a){let o=St(e);lr(a,o),o.length===1&&!_(o[0][3])&&!a.querySelector(".store-product-card")&&a.querySelector(".store-products-empty,.empty-state,[class*=empty]")&&kt(e)!==kt(o[0][0])&&Rt(o[0][0],!0)}return!1}var Pe=new Map,H;function dr(){let t=window.navigation?.currentEntry?.key;if(t)return"wm.y."+t;let e=history.state?.position;return Number.isSafeInteger(e)?"wm.y.vue."+e:null}function ur(t){if(!t){let e=history.state?.__wmListingY;return Number.isFinite(e)&&e>=0?e:void 0}try{let e=sessionStorage.getItem(t);if(e!==null&&Number.isFinite(+e)&&+e>=0)return+e}catch{}return Pe.get(t)}function fr(t,e){if(!(!t||!Number.isFinite(e))){Pe.set(t,e);try{sessionStorage.setItem(t,String(e))}catch{}}}function qt(){H?.close(),H=null}function Fe(t,e){let r=location.pathname;if(!r.startsWith("/category/")&&r!=="/catalog"&&r!=="/catalog/"){qt();return}let a=dr(),s=location.href;if(H?.url===s&&H.key===a&&!t?.persisted){H.layout?.();return}let i=H&&H.path===r&&H.hash!==location.hash,o=t?.persisted||t?.navigationType==="traverse"||t?.type==="popstate"||e&&performance.getEntriesByType("navigation")[0]?.type==="back_forward";qt();let n=o?ur(a):i?void 0:0,c=new AbortController,p={signal:c.signal,passive:!0,capture:!0},m=Math.max(0,scrollY),d=n!==void 0;function l(){!d&&s===location.href&&(m=Math.max(0,scrollY))}function u(){c.abort(),fr(a,m)}if(H={key:a,url:s,path:r,hash:location.hash,close:u},window.navigation?.addEventListener("navigate",l,p),window.addEventListener("click",l,p),!a){let q,T=()=>{if(clearTimeout(q),s!==location.href||d)return;l();let S=history.state;if(!(S!==null&&(!Number.isFinite(S?.__wmListingY)||Object.keys(S).length!==1))&&S?.__wmListingY!==m)try{history.replaceState({__wmListingY:m},"")}catch{}};window.addEventListener("scroll",()=>{clearTimeout(q),q=setTimeout(T,90)},{signal:c.signal,passive:!0});for(let S of["scrollend","click","pagehide"])window.addEventListener(S,T,p);c.signal.addEventListener("abort",()=>clearTimeout(q))}if(window.addEventListener("pagehide",()=>{l(),qt()},p),window.addEventListener("scroll",()=>{d?b():l()},{signal:c.signal,passive:!0}),!d)return;let h=new AbortController,g,x,f,k=!1;function v(){d&&(d=!1,H.layout=null,h.abort(),x?.disconnect(),clearTimeout(f),cancelAnimationFrame(g),c.signal.aborted||l())}function b(){if(!d||s!==location.href)return;let q=o&&document.querySelector(".store-page-slot :is(.store-home,.store-products-wrap,.store-products-grid)");if(o&&!q)return;let T=Math.max(0,document.scrollingElement.scrollHeight-document.documentElement.clientHeight),S=Math.min(n,T);Math.abs(scrollY-S)>.5&&window.scrollTo({top:S,behavior:"instant"}),m=S,!k&&T>=n&&(!o||q.querySelector(".store-product-card"))&&(k=!0,clearTimeout(f),f=setTimeout(v,2500))}c.signal.addEventListener("abort",v,{once:!0});for(let q of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown"])window.addEventListener(q,v,{signal:h.signal,capture:!0,passive:!0});f=setTimeout(()=>{b(),v()},o?8e3:2500),x=new ResizeObserver(b),x.observe(document.body),H.layout=()=>{g||(g=requestAnimationFrame(()=>{g=0,b()}))},H.layout()}var hr=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function Re(t){let e=t.textContent.trim(),r=e.split(/\s+—\s+/u);if(r.length===2&&/^[\p{L}\p{N}]/u.test(r[0])&&/[A-Za-z0-9]/.test(r[0])&&/^\p{Script=Arabic}/u.test(r[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(e)&&!t.querySelector("button,input,svg,img")){let[s,i]=r;t.dataset.wmName!==s&&(t.dataset.wmName=s),t.dataset.wmDetail!==i&&(t.dataset.wmDetail=i)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function De(){for(let t of document.querySelectorAll(".store-search-result__content strong"))Re(t)}var st;function wt(){st?.abort(),st=null}function wr(t,e,r){if(st?.target===e&&st.second===r&&st.bar.isConnected){st.update();return}wt();let a=st=new AbortController,{signal:s}=a,i=document.createElement("aside");i.className="wm-return",i.dir="rtl",i.hidden=!0,i.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let o=i.querySelector("bdi"),n=i.querySelector("strong"),c=e.closest(".service-request-actions,.market-buy__actions")||e,p=t.closest(".store-shell")?.querySelector(".store-header"),m;function d(){m=0;let h=e.getBoundingClientRect(),g=r?.isConnected?r.getBoundingClientRect():h,x=Math.min(h.top,g.height?g.top:h.top),f=Math.max(h.bottom,g.bottom),k=document.querySelector(".market-buy-dock,.aj-pd-bar"),v=t.querySelector(".service-request-fields,input[type=email]")?.getBoundingClientRect(),b=!!(t.querySelector(".wm-plan")&&f>(p?.getBoundingClientRect().bottom||0))||!!(v&&v.bottom>0&&v.top<innerHeight)||!h.height||!!(k?.getClientRects().length&&getComputedStyle(k).position==="fixed")||!n.textContent||!o.textContent||f>(p?.getBoundingClientRect().bottom||0)&&x<innerHeight;i.hidden!==b&&(i.hidden=b)}function l(){m||(m=requestAnimationFrame(d))}a.target=e,a.second=r,a.bar=i,a.update=()=>{let h=t.querySelector("h1"),g=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),x=h?.dataset.wmName||h?.textContent.trim()||"",f=g?.textContent.trim()||"",k=f&&/[0-9٠-٩]/.test(f)?f+(/[ر﷼]|SAR/.test(f)?"":" ر.س"):"",v=x.endsWith("+")?x+"‎":x;o.textContent!==v&&(o.textContent=v),n.textContent!==k&&(n.textContent=k),l()},i.querySelector("button").onclick=()=>{e.isConnected&&(c.scrollIntoView({block:"center",behavior:"instant"}),e.focus({preventScroll:!0}),d())};let u=new ResizeObserver(l);u.observe(t),u.observe(c),u.observe(document.body);for(let h of["scroll","resize","pageshow"])window.addEventListener(h,l,{passive:!0,signal:s});s.addEventListener("abort",()=>{u.disconnect(),cancelAnimationFrame(m),i.remove()}),document.body.append(i),a.update()}var ie;function Oe(t){location.hash!=="#wm-buy"&&(ie=null);for(let s of t.querySelectorAll(hr))Re(s);let e=t.querySelector(".store-product-page__info-col"),r,a;if(e)for(let s of e.querySelectorAll("button,a[role=button]")){let i=s.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),o=/^شراء (الآن|الان|سريع)$/.test(i)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(i)?"cart":"";o!==s.dataset.wmAction&&(o?s.dataset.wmAction=o:s.dataset.wmAction&&delete s.dataset.wmAction),!(!o||!s.getClientRects().length||s.matches(":disabled,[aria-disabled=true]"))&&(o==="cart"?r=s:a=s)}if(location.hash==="#wm-buy"&&(r||a)&&ie!==e){ie=e;let s=e.querySelector(".pcp-group[data-wm-choice]")||e.querySelector(".service-request-fields input:not(:disabled),input[type=email]:not(:disabled)")||e.querySelector("select:not(:disabled),.pcp-option:not(:disabled),input[required]:not(:disabled)")||a||r;requestAnimationFrame(()=>{if(!s.isConnected||location.hash!=="#wm-buy")return;s.scrollIntoView({block:"center",behavior:"instant"}),(s.querySelector("input:checked:not(:disabled)")||s.querySelector("input:not(:disabled)")||s).focus({preventScroll:!0})})}(r||a)&&matchMedia("(max-width:767px)").matches?wr(e,r||a,a):wt()}var He=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var Be=`@layer studio{@scope (html.wm-inner){/* Opening */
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
`;var z=WAMD_ASSETS,ce=C.map(([t,e,r,a])=>({title:t,keywords:e,url:r,larmId:a})),Q=document.documentElement,Tt=document.getElementById("wm-top")?.hasAttribute("data-preview"),W=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(U(()=>decodeURIComponent(location.pathname))()||location.pathname),Ve=Tt?"https://xn--1gb3ai.com":"",U=t=>(...e)=>{try{return t(...e)}catch{}},I,A,R=!1,Lt=!1,Ot,at,ct,X,me,At,$t=0,Vt=0,J,ne="wamd.music.muted";function Et(){if(!(!A||!at?.isConnected||R||document.hidden||W())){if(!A.paused){Ct();return}A.volume=0,A.play().then(()=>{if(R||!at?.isConnected||document.hidden||W())return tt();Lt=!0,Ct(),clearInterval(Ot),Ot=setInterval(()=>{A.volume=Math.min(.35,A.volume+.025),A.volume>=.35&&clearInterval(Ot)},60)}).catch(Ct)}}function tt(){clearInterval(Ot),A?.pause(),Ct()}function Ct(){let t=!!A&&!A.paused&&!R;at?.setAttribute("title",t?"كتم الموسيقى":"تشغيل الموسيقى"),at?.setAttribute("aria-pressed",String(t))}function Ke(t,e){if(at=t.querySelector(".wm-music"),!A){R=U(()=>localStorage.getItem(ne))()==="yes",A=new Audio,A.preload="none",A.loop=!0,A.src=z+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?tt():Lt&&Et()),window.addEventListener("pagehide",()=>{!W()&&Lt&&!R&&U(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),A.currentTime])))(),tt()});let r=U(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(r)&&Date.now()-r[0]<3e4&&!R&&U(()=>{A.currentTime=r[1]})(),U(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",s=>{s.key===ne&&!W()&&(R=s.newValue==="yes",R&&tt())}),window.addEventListener("pageshow",()=>Lt&&Et());let a=s=>{!W()&&A.paused&&!R&&!s.target.closest?.(".wm-music")&&Et()};for(let s of["click","keydown"])document.addEventListener(s,a,!0)}Ct(),Lt&&Et(),at.addEventListener("click",()=>{R=!A.paused&&!R,U(()=>localStorage.setItem(ne,R?"yes":"no"))(),R?tt():Et()},{signal:e})}function br(t,e){let r=matchMedia("(prefers-reduced-motion: reduce)"),a=t.querySelector(".wm-screen"),s="https://www.youtube-nocookie.com",i="QdBZY2fkU-0",o,n,c=!1,p=!1,m=!1,d=null,l=0,u=-1,h=!1,g=!1,x=()=>p&&!document.hidden&&!r.matches&&!e.aborted,f=(L,P=[])=>o?.contentWindow?.postMessage(JSON.stringify(L?{event:"command",func:L,args:P,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),s),k=()=>{t.classList.remove("wm-playing"),d=null,l=0};function v(){k(),clearInterval(n),o?.remove(),o=null,m=!1,u=-1,h=!1}function b(){if(r.matches||e.aborted||g)return v();c&&!o&&!document.hidden&&(o=document.createElement("iframe"),o.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",o.tabIndex=-1,o.id="wm-trailer",o.allow="autoplay; encrypted-media; picture-in-picture",o.referrerPolicy="strict-origin-when-cross-origin",o.src=s+"/embed/"+i+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(x()?1:0)+"&controls=0&loop=1&playlist="+i+"&origin="+encodeURIComponent(location.origin),o.addEventListener("load",()=>{let L=0;clearInterval(n),n=setInterval(()=>{if(m||++L>60)return clearInterval(n);f()},200)},{signal:e}),a.append(o)),x()||k(),m&&(f("mute"),f(x()?"playVideo":"pauseVideo"))}window.addEventListener("message",U(L=>{if(L.origin!==s||!o||L.source!==o.contentWindow)return;let{event:P,info:j}=JSON.parse(L.data);if(P==="onReady"){m=!0,f("addEventListener",["onError"]),b();return}if(P==="onError"){g=!0,v();return}if(!(P!=="infoDelivery"&&P!=="initialDelivery")){if(j.muted!=null&&(h=j.muted),h||f("mute"),j.playerState!=null&&(u=j.playerState),!x()&&u===1&&f("pauseVideo"),!x()||!h||u!==1){k();return}if(typeof j.currentTime=="number"){if(d!==null){let D=j.currentTime-d;D>0&&D<1.5&&(l+=D),l>=3&&t.classList.add("wm-playing")}d=j.currentTime}}}),{signal:e});let q;function T(){q=0;let{top:L,bottom:P,height:j}=t.getBoundingClientRect(),D=L<innerHeight+230&&P>-230,gt=L<innerHeight-j*.06&&P>j*.06;(D!==c||gt!==p)&&(c=D,p=gt,b())}function S(){q||(q=setTimeout(T,80))}for(let L of["scroll","resize","pageshow","load"])window.addEventListener(L,S,{signal:e,passive:!0});let K=setInterval(()=>{document.hidden||S()},750),mt=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(K),S()},{rootMargin:"230px 0px"});mt?.observe(t),S(),document.addEventListener("visibilitychange",()=>{S(),b()},{signal:e}),r.addEventListener("change",b,{signal:e}),e.addEventListener("abort",()=>{clearInterval(K),clearTimeout(q),mt?.disconnect(),v()})}function yr(t,e){let r=t.querySelector("dialog"),a=r.querySelector("strong"),s=r.querySelector(".wm-body");r.querySelector("button").onclick=()=>r.close(),r.onclick=o=>{(o.target===r||o.target.closest("a"))&&r.close()};let i=(o,n,c)=>{let p=document.createElement("a");p.href=c;let m=document.createElement("bdi");m.textContent=n,p.append(m),p.insertAdjacentHTML("beforeend",N("arrow")),o.append(p)};for(let o of t.querySelectorAll("[data-open]"))o.addEventListener("click",()=>{if(!Tt&&o.dataset.open==="search"){let n=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(n&&!n.disabled){n.click();return}}if(s.replaceChildren(),o.dataset.open==="menu"){a.textContent="القائمة",i(s,"الأقسام","#wm-categories"),i(s,"مختارات ومض","#wm-picks");for(let[n,c,p,m]of bt)i(s,c+" "+p,Ve+"/category/"+m+(["xbox","steam"].includes(n)?"#"+n:""));i(s,"تواصل معنا",ut),r.showModal()}else{a.textContent="البحث";let n=document.createElement("input"),c=document.createElement("div");n.type="search",n.placeholder="ابحث عن منتج",n.setAttribute("aria-label",n.placeholder),s.append(n,c);let p=()=>{let m=n.value.trim();if(c.replaceChildren(),Tt)for(let d of ce.filter(l=>(l.title+" "+l.keywords).toLowerCase().includes(m.toLowerCase())))i(c,d.title,Ve+d.url);else for(let[d,,l]of St(m).slice(0,4))i(c,d,l);c.children.length||(c.textContent="لا توجد نتائج")};n.oninput=p,p(),r.showModal(),n.focus()}},{signal:e});t.addEventListener("click",o=>{let n=o.target.closest('a[href^="#wm-"]');n&&(o.preventDefault(),r.close(),document.querySelector(n.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:e})}function vr(t,e){let r=new Set,a=[...jt,...ce.map(i=>i.larmId)].filter(i=>{let o=_(i)?.service||i;return r.has(o)||dt(i)||!M(y(i))?!1:(r.add(o),!0)}),s=a.filter(i=>!jt.includes(i));for(let i of t.querySelectorAll("[data-wm-id]")){let o=+i.dataset.wmId,n=a.includes(o)?o:s.shift(),c=y(n);if(!xt(c)||!M(c)||typeof c.price!="number"||!Number.isFinite(c.price)||c.price<0||typeof c.unlimitedStock!="boolean"||!c.unlimitedStock&&!Number.isFinite(c.stock))continue;let p=_(n);if(p?.tags||n!==o){i.dataset.wmId=n;let d=z+(p?Y(p):n);for(let[l,u,h]of[["source","srcset",400],["img","src",640]]){let g=i.querySelector(l);g.setAttribute(g.hasAttribute("data-"+u)?"data-"+u:u,d+"-"+h+".avif")}}let m=i.querySelector("a");if(yt(m,M(c),p?rt(p):Z[n]||c.name,ot(p)+V(c.price),vt(c)),i.hidden=!1,c.id==89){let d=t.querySelector(".wm-film-line");d.href=m.href,d.hidden=!1}}}function _r(t,e){let r=!1,a=!1,s=0,i;async function o(){if(r||a||e.aborted||W())return;r=!0;let n=new AbortController,c=()=>n.abort(),p=setTimeout(c,18e3);e.addEventListener("abort",c,{once:!0});try{let m=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:n.signal});if(!m.ok)return;let d=await m.json();if(e.aborted||W()||d.ok===!1||!Array.isArray(d.products))return;Gt(d.products),vr(t,d.products),Dt(),t.querySelector(".wm-best").hidden=!t.querySelector(".wm-product:not([hidden])"),a=!t.querySelector(".wm-product[hidden]")}catch{}finally{r=!1,clearTimeout(p),e.removeEventListener("abort",c),!e.aborted&&!a&&!document.hidden&&++s<3&&(i=setTimeout(o,s*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!a&&(clearTimeout(i),s=0,o())},{signal:e}),e.addEventListener("abort",()=>clearTimeout(i)),o()}function Ye(){if(location.pathname!=="/"||document.querySelector("link[data-wm-scene]"))return;let t=document.createElement("link");t.rel="preload",t.as="image",t.fetchPriority="high",t.dataset.wmScene="",t.href=z+"ensemble"+(matchMedia("(max-width:650px)").matches?"-m":matchMedia("(max-width:1120px)").matches?"-t":"")+".avif",document.head.append(t)}function kr(t,e){let r=t.querySelector(".wm-scene"),a=t.querySelector(".wm-xbox .wm-subject"),s=t.querySelector('[data-wm-id="89"] .wm-cover'),i=t.querySelector(".wm-film"),o=[89].map(l=>[l,t.querySelector('[data-wm-id="'+l+'"] .wm-cover')]),n,c,p=()=>{c=0;let l=r.getBoundingClientRect(),u=a.getBoundingClientRect(),h=s.getBoundingClientRect(),g=l.top+l.height*.48>0,x=h.top<innerHeight&&h.bottom>0,f=i.classList.contains("wm-playing");for(let[v,b]of o){let q=b.querySelector("source"),T=b.querySelector("img"),S=g||v===89&&f;if(b.dataset.plain==="yes"===S||b.getBoundingClientRect().top>innerHeight+320&&!b.dataset.plain)continue;let K=z+(S?"mark-":"")+v+"-";T.dataset.src?(q.dataset.srcset=K+"400.avif",T.dataset.src=K+"640.avif"):(q.srcset=K+"400.avif",T.src=K+"640.avif"),b.dataset.plain=S?"yes":"no"}let k=!g&&!x&&!f;if(!n&&k&&u.top<innerHeight+350&&u.bottom>0){n=a.cloneNode(!0),n.style.visibility="hidden",n.querySelector("source").srcset=z+"duo320.avif";let v=n.querySelector("img");v.src=z+"duo576.avif",v.addEventListener("load",m,{signal:e}),a.after(n)}if(n){let v=k&&n.querySelector("img").naturalWidth>0;n.style.visibility=v?"visible":"hidden",a.style.visibility=v?"hidden":"visible"}};function m(){c||(c=requestAnimationFrame(p))}for(let l of["scroll","resize","pageshow","load"])window.addEventListener(l,m,{signal:e,passive:!0});let d=new MutationObserver(m);d.observe(i,{attributes:!0,attributeFilter:["class"]}),e.addEventListener("abort",()=>{d.disconnect(),cancelAnimationFrame(c)}),m()}function Sr(t,e){let r=s=>{let i=s.querySelector("source"),o=s.querySelector("img");i.srcset=i.dataset.srcset,o.src=o.dataset.src,i.removeAttribute("data-srcset"),o.removeAttribute("data-src")},a=window.IntersectionObserver&&new IntersectionObserver(s=>{for(let{target:i,isIntersecting:o}of s)o&&(a.unobserve(i),r(i))},{rootMargin:"300px 0px"});for(let s of t.querySelectorAll("img[data-src]"))a?a.observe(s.parentElement):r(s.parentElement);e.addEventListener("abort",()=>a?.disconnect())}function Ze(t,e){ye(t,je,e),Sr(t,e),kr(t,e);let r=t.querySelector(".wm-cast img"),a=()=>t.style.setProperty("--wm-mask",'url("'+(r.currentSrc||r.src)+'")');r.addEventListener("load",a,{signal:e}),r.complete&&r.currentSrc&&a(),yr(t,e),Ke(t,e),br(t.querySelector(".wm-film"),e)}function qr(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function Ht(){X?.abort(),X=null,me=null,at=null,Q.classList.remove("wm-active")}function Ar(){document.hidden||$t++,Vt=Date.now()+750,Ht(),tt(),!document.hidden&&$t<3&&setTimeout(U(Kt),800)}function Er(t){let e=X=new AbortController,r=e.signal;me=t;let a=document.createElement("div");a.id="wm-top",a.dir="rtl",a.className="wm",a.hidden=!0,r.addEventListener("abort",()=>a.remove());try{if(t.before(a),getComputedStyle(a).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");a.innerHTML=ve(z,ce),a.addEventListener("error",n=>{let c=n.target;c.tagName!=="IMG"||c.dataset.fallback||(c.dataset.fallback="1",c.closest(".wm-cast")?(c.parentElement.querySelector("source")?.remove(),c.src=z+"wordmark.svg"):c.style.opacity="0")},{capture:!0,signal:r}),Ze(a,r),a.hidden=!1,Q.classList.add("wm-active"),_r(a,r),ae();let s=a.querySelector(".wm-count"),i=()=>{let n=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";s.textContent!==n&&(s.textContent=n),s.hidden=!n},o=new MutationObserver(i);o.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),i(),r.addEventListener("abort",()=>o.disconnect())}catch{X===e&&Ar()}}function Lr(t){if(J?.isConnected)return;let e=t.querySelector(".store-header__main");e&&(J=document.createElement("div"),J.className="wm wm-inner-audio",J.innerHTML='<div class="wm-tools">'+Jt+"</div>",e.append(J),Ke(J,new AbortController().signal))}function se(){J&&(J.remove(),J=null,at=null)}function Ue(){I?.remove(),I=null,Q.classList.remove("wm-away","wm-gallery","wm-results")}function Cr(t){let e=location.pathname;Q.classList.toggle("wm-away",e!=="/");let r=e.startsWith("/category/")?U(()=>decodeURIComponent(e.split("/")[2]))():"",a=r==="الألعاب"&&["#steam","#xbox"].includes(location.hash)?location.hash.slice(1):"",s=r+a,i=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب",a?Nt(a):"إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]]]).get(r),o=i&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(I&&(!o||I.nextElementSibling!==o||I.dataset.key!==s)&&(I.remove(),I=null),Q.classList.toggle("wm-gallery",!!o),!o||I)return;let[n,c,p,m,d]=i,l=(h,g="")=>'<picture class="wm-figure '+g+'"><source media="(max-width:700px)" srcset="'+z+h+'320.avif"><img src="'+z+h+'576.avif" alt=""></picture>',u=n==="ai"?l(n):l({games:a==="xbox"?"duo":"hornet",films:"marquee"}[n],"wm-wide");if(I=document.createElement("section"),I.className="wm-opening wm-opening-"+n,I.dataset.key=s,I.innerHTML='<div class="wm-horizon"></div>'+u+"<h2>"+c+"<span>"+p+'</span></h2><img class="wm-chip" src="'+z+"s"+m+'.avif" alt=""><img class="wm-slice" src="'+z+"s"+d+'.avif" alt="">',n==="games"){I.dataset.first=a;let h=g=>`<a href="#${g}">${l(g==="steam"?"hornet":"duo")}<strong>ألعاب ${Nt(g)}</strong>${N("arrow")}</a>`;a?I.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="منصة الألعاب">'+["xbox","steam"].map(g=>`<a href="#${g}" aria-current="${a===g}">${Nt(g)}</a>`).join("")+"</nav>"):I.innerHTML=`<nav class="wm-doors" aria-label="اختر منصة الألعاب">${h("xbox")}${h("steam")}</nav>`}o.before(I)}var Ut;function Bt(){if(Ut||location.pathname==="/"||W())return;let t=Ut=new AbortController,e=setTimeout(()=>t.abort(),18e3);fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:t.signal}).then(r=>r.ok?r.json():null).then(r=>{t.signal.aborted||W()||!r||r.ok===!1||!Array.isArray(r.products)||location.pathname.startsWith("/category/")&&(r.ok!==!0||r.hasMore||r.nextPage||r.total>r.products.length)||(Gt(r.products),Kt())}).catch(()=>{}).finally(()=>clearTimeout(e))}function Tr(t){let e=new URL(location.href);if(e.searchParams.has("page")){e.searchParams.delete("page"),ct=t.key=e.pathname+e.search;try{history.replaceState(history.state,"",e)}catch{ct=t.key=location.pathname+location.search}}Kt()}function Kt(t){if(Tt)return;let e=location.pathname+location.search,r=ct===void 0;if(e!==ct&&(ct=e,$t=0,Vt=0,Ut?.abort(),Ut=null,(location.pathname!=="/"||!X)&&he()),W()){Pt(),qt(),wt(),Ue(),X&&Ht(),se(),A&&!A.paused&&tt(),At?.remove(),Q.classList.remove("wm-inner");return}let a=location.pathname.match(/^\/(?:product|p)\/.*-(\d+)\/?$/)?.[1],s=Mt(a);if(s){Bt();let c=y(s);if(M(c)&&B(c)?.some(p=>nt(s,p.label)===+a)){let p=new URL(M(c),location.origin);if(p.pathname!==location.pathname){p.search=location.search,p.searchParams.set("plan",a),p.hash=location.hash,location.replace(p);return}}}if(ae())return;!r&&location.pathname==="/"&&Ye(),Fe(t,r);let i=document.querySelector("#app .store-shell[data-market-front]");if(!i){Pt(),wt(),Ue(),Ht(),se(),tt(),Q.classList.remove("wm-inner");return}At?.isConnected||(At=document.createElement("style"),At.textContent=Be+Se+He.replaceAll("@ASSETS@",z)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(c=>"--wa-"+c+':url("'+z+c+'.avif")').join(";")+';--wa-word:url("'+z+'wordmark.svg")}@media(max-width:767px){html.wm-inner{--wa-scene:var(--wa-scene-m)}}',document.head.append(At)),Q.classList.add("wm-inner"),Cr(i);let o=ke(i,Bt,Tr);location.pathname!=="/"&&_e(i),ge(i,o),(document.querySelector(".store-search-input,.wm-opening-films")||location.pathname.startsWith("/catalog")||i.querySelector(".store-product-page__info-col"))&&Bt(),ze(i),Ne(i,z),De(),Dt();for(let c of i.querySelectorAll(".store-page-slot .wm-matches")){let p=[...c.querySelectorAll(":scope>a[href]")];if(!p.length)continue;let m=p.map(d=>y(d.pathname.match(/-(\d+)\/?$/)?.[1]));m.every(d=>M(d)&&Number.isFinite(d.price))&&c.replaceChildren(...m.map(d=>{let l=_t(d);return l.className="wm-result",l}))}location.pathname!=="/"?Oe(i):wt();let n=qr();X&&(n!==me||!document.getElementById("wm-top"))&&Ht(),location.pathname!=="/"&&getComputedStyle(Q).getPropertyValue("--wm-theme").trim()==="1"?Lr(i):se(),n&&!X&&$t<3&&Date.now()>=Vt&&Er(n),location.pathname==="/"&&!X&&A&&!A.paused&&tt()}if(!window.__wamdFlash&&!W())if(window.__wamdFlash=!0,Ye(),Tt)Ze(document.getElementById("wm-top"),new AbortController().signal);else{let t=U(Kt);document.addEventListener("input",r=>{!W()&&r.target.matches(".store-search-input")&&(Bt(),Dt())});let e=new MutationObserver(r=>{ct===location.pathname+location.search&&(W()||r.every(a=>a.attributeName==="class"&&!a.target.matches(".store-product-card__button,.store-home")||a.type==="characterData"&&!a.target.parentElement?.closest(".store-product-card__title,.store-product-card__price,.store-product-page__info-col,.cart-line,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),e.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled","href","data-companion-id","data-companion-product","class"]});for(let r of["popstate","pageshow","load","hashchange"])window.addEventListener(r,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!W()&&($t=0,Vt=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{ct!==location.pathname+location.search&&t()},500),t()}})();
})();
