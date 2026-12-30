(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var M=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var ot=[{id:83,service:"netflix",title:"نتفلكس",type:"ملف خاص",duration:"شهر",order:1},{id:118,service:"netflix",title:"نتفلكس",type:"ملف مشترك",duration:"شهر",order:2},{id:84,service:"shahid",title:"شاهد VIP",type:"ملف خاص",duration:"شهر",order:3},{id:119,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"شهر",order:4},{id:120,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"3 أشهر",order:5},{id:121,service:"shahid",title:"شاهد",type:"على إيميلك",duration:"سنة",order:6},{id:87,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"شهر",order:7},{id:122,service:"osn",title:"أوسن بلس",type:"ملف خاص",duration:"6 أشهر",order:8},{id:123,service:"osn",title:"أوسن بلس",type:"على إيميلك",duration:"6 أشهر",order:9},{id:85,service:"disney",title:"ديزني بلس",type:"ملف خاص",duration:"شهر",order:10},{id:86,service:"prime",title:"برايم فيديو",type:"ملف خاص",duration:"شهر",order:11},{id:124,service:"prime",title:"برايم فيديو",type:"حساب كامل",duration:"شهر",order:12},{id:125,service:"youtube",title:"يوتيوب بريميوم",type:"على إيميلك",duration:"شهر",order:13}];var Zt={netflix:"نتفلكس",shahid:"شاهد",osn:"أوسن",disney:"ديزني",prime:"برايم",youtube:"يوتيوب"},bt=t=>t?'<span class="wm-options"><bdi>'+t.duration+"</bdi><bdi>"+t.type+"</bdi></span>":"",rt=t=>[t.title,t.duration,t.type].join(" · "),Tt=t=>t&&t.is_active!==0&&t.is_active!==!1&&t.is_active!=="0"&&(!t.status||t.status==="active")&&!t.hidden&&!t.is_hidden&&t.visible!==!1,B=t=>typeof t?.slug=="string"&&t.slug&&!/[/?#\\]/.test(t.slug)&&!/^\.{1,2}$/.test(t.slug)?"/p/"+encodeURIComponent(t.slug):"",yt=null;function Mt(t){yt=new Map(t.filter(Tt).map(o=>[+o.id,o]))}function Gt(){yt=null}var P=t=>yt?.get(+t),z=t=>t&&ot.find(o=>o.id&&+o.id==+t),vt=t=>yt&&!P(t);function Jt(t){let o=t.querySelector(".wm-opening-films + .store-page-slot .store-products-grid");for(let c of t.querySelectorAll(".wm-services"))c.nextElementSibling!==o&&c.remove();for(let c of t.querySelectorAll(".wm-film-grid"))if(c!==o){c.classList.remove("wm-film-grid");for(let u of c.children)u.style.removeProperty("order"),delete u.dataset.wmSpan,delete u.dataset.wmFiltered,delete u.dataset.wmPair,delete u.dataset.wmWide}if(!o)return;let r=[...o.children].filter(c=>c.matches(".store-product-card")&&!c.hasAttribute("data-wm-missing")),e=c=>z(c.querySelector("[data-companion-id]")?.dataset.companionId||c.querySelector(".store-product-card__title")?.pathname?.match(/-(\d+)$/)?.[1]),a=Object.keys(Zt).filter(c=>r.some(u=>e(u)?.service===c));if(!a.length){o.previousElementSibling?.matches(".wm-services")&&o.previousElementSibling.remove();return}let s=a.find(c=>location.hash==="#"+c)||"all",n=o.previousElementSibling;n?.matches(".wm-services")||(n=document.createElement("nav"),n.className="wm-services",n.setAttribute("aria-label","تصفية حسب الخدمة"),o.before(n)),n.dataset.keys!==a.join()&&(n.dataset.keys=a.join(),n.innerHTML=["all",...a].map(c=>'<a href="#'+c+'">'+(Zt[c]||"الكل")+"</a>").join(""));for(let c of n.children){let u=c.hash==="#"+s;c.getAttribute("aria-current")!==String(u)&&(c.setAttribute("aria-current",u),u&&(n.scrollLeft+=c.getBoundingClientRect().left+c.offsetWidth/2-n.getBoundingClientRect().left-n.clientWidth/2))}o.classList.add("wm-film-grid");let l=r.sort((c,u)=>(e(c)?.order||99)-(e(u)?.order||99)).filter((c,u)=>{c.style.order=u;let h=s!=="all"&&e(c)?.service!==s;return c.toggleAttribute("data-wm-filtered",h),!h}),m=l.length,d=m===13?[3,3,3,4]:[];if(!d.length)for(let c=m;c;){let u=c===5?3:Math.min(4,c);d.push(u),c-=u}let p=d.flatMap(c=>Array(c).fill(c));l.forEach((c,u)=>{c.dataset.wmSpan=p[u],c.toggleAttribute("data-wm-pair",p[u]===2&&u===m-2),c.toggleAttribute("data-wm-wide",!!(m%2&&u===m-1))})}var Xt=`@layer studio{@scope(html.wm-inner){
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
.wm-matches{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:12px;margin-bottom:22px}
.wm-matches a{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;border:1px solid #ffffff30;background:#101012;color:white;font:700 16px/1.5 WmText,sans-serif}
.wm-matches img{width:76px}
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
 .wm-matches a{font-size:14px}
 .wm-matches img{width:58px}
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
`;var Qt=[["ضمان ذهبي على كل منتجاتنا","ضمانك يوم بيوم طول مدة اشتراكك"],["سهرتك تبدأ من ومض","أفلام ومسلسلات","ألعاب إكس بوكس وستيم","ذكاء اصطناعي"],["فريقنا قريب منك","متجر سعودي","تسليم سريع على واتسابك","معك قبل الطلب وبعده","ادفع بمدى أو Apple Pay أو فيزا أو ماستركارد"]];function te(t,o){let r=["#wm-picks","#wm-categories",o],e=["مختارات ومض","تصفّح الأقسام","كلّمنا على واتساب"],a=Qt.map(([n,...i],l)=>{let m=l?"data-src":"src",d=l+1;return`<a class="wm-chapter" draggable="false" href="${r[l]}" aria-label="${n}، ${i.join("، ")}. ${e[l]}" ${l?'aria-hidden="true" tabindex="-1"':""}>
  <picture><source media="(max-width:767px)" ${m}set="${t}pan-phone-${d}.avif"><img ${m}="${t}pan-desktop-${d}.avif" ${l?'loading="lazy"':'fetchpriority="auto"'} width="2240" height="896" draggable="false" alt=""></picture>
  <span class="wm-points" aria-hidden="true">${i.map(p=>"<span>"+p.replace("Apple Pay",'<bdi dir="ltr">Apple Pay</bdi>')+"</span>").join("")}</span></a>`}).join(""),s=(n,i)=>`<button type="button" class="wm-nudge" data-shift="${n}" aria-label="${i}"><svg viewBox="0 0 24 40" width="18" height="30" aria-hidden="true"><path d="M21 2L3 20l18 18" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>`;return`<section class="wm-panorama" aria-label="اكتشف ومض" aria-roledescription="عارض شرائح">
 <div class="wm-window"><div class="wm-take">${a}</div>
 ${s(1,"الشريحة التالية")}${s(-1,"الشريحة السابقة")}</div>
 <div class="wm-marks">${Qt.map(([n],i)=>`<button type="button" data-index="${i}" aria-label="عرض ${n}" aria-current="${!i}"></button>`).join("")}</div>
 </section>`}function ee(t,o,r){let e=t.querySelector(".wm-panorama"),a=e.querySelector(".wm-window"),s=a.firstElementChild,n=document.createElement("style");n.textContent=o,e.prepend(n);let i=[...s.children],l=[...e.querySelectorAll("[data-index]")],m=matchMedia("(prefers-reduced-motion: reduce)"),d=f=>(f%3+3)%3,p=(f,S,N,A)=>f.addEventListener(S,N,{signal:r,...A}),c=1,u=0,h=0,w=0,x=0,y=0,q=!1,b=!1,g,_=!1;function L(f){u=f;let S=Math.round(u*c);i.forEach((N,A)=>{let Ct=S-A*c+Math.round((A-u)/3)*3*c;N.style.transform="translate3d("+Ct+"px,0,0)"})}function v(){let f=window.innerWidth;c=Math.round(f<768?f*.88:Math.min(1500,f*.82)),s.style.width=c+"px",L(u)}let D=new ResizeObserver(v);D.observe(a),p(window,"resize",v),v();function et(f){u=h=w=d(f);let S=i.includes(document.activeElement);L(u),l.forEach((N,A)=>{N.setAttribute("aria-current",String(A===w)),i[A].tabIndex=A===w?0:-1,A===w?i[A].removeAttribute("aria-hidden"):i[A].setAttribute("aria-hidden","true")}),S&&i[w].focus({preventScroll:!0})}function E(f,S=!1){cancelAnimationFrame(x),h=f;let N=u,A=performance.now(),Ct=S?1050:Math.min(560,260+Math.abs(f-N)*300);if(m.matches||N===f)return et(f);function Yt(ve){let Q=Math.min(1,Math.max(0,(ve-A)/Ct));if(Q===1){et(f);return}let _e=S?Q*Q*Q*(10+Q*(6*Q-15)):1-(1-Q)**3;L(N+(f-N)*_e),x=requestAnimationFrame(Yt)}x=requestAnimationFrame(Yt)}function j(f){E(h+f)}function C(){clearTimeout(y),!(!q||document.hidden||b||m.matches)&&(y=setTimeout(()=>{j(1),C()},7e3))}function R(){b=!0,clearTimeout(y)}let ct=new IntersectionObserver(([f])=>{q=f.isIntersecting&&f.intersectionRatio>=.25,C()},{threshold:[0,.25]});ct.observe(a),p(document,"visibilitychange",C),p(m,"change",()=>{m.matches&&(cancelAnimationFrame(x),et(h)),C()}),p(e,"focusin",R),p(e,"pointerdown",()=>{R(),_=!1}),p(e,"keydown",f=>{R(),!(f.altKey||f.ctrlKey||f.metaKey||g)&&(f.key==="ArrowLeft"||f.key==="ArrowRight")&&(f.preventDefault(),j(f.key==="ArrowLeft"?1:-1))}),p(e,"click",f=>{if(_&&f.detail){f.preventDefault(),f.stopImmediatePropagation(),_=!1;return}let S=f.target.closest("button");S&&(R(),S.dataset.shift?j(+S.dataset.shift):E(h+d(+S.dataset.index-h+1)-1))},{capture:!0}),p(a,"dragstart",f=>f.preventDefault()),p(a,"pointerdown",f=>{!f.isPrimary||f.button!==0||f.target.closest("button")||(_=!1,cancelAnimationFrame(x),g={id:f.pointerId,start:u,x:f.clientX,y:f.clientY,last:f.clientX,time:f.timeStamp,v:0})}),p(window,"pointermove",f=>{if(f.pointerId!==g?.id)return;let S=f.clientX-g.x,N=f.clientY-g.y;if(!g.lock){if(Math.max(Math.abs(S),Math.abs(N))<5)return;if(_=!0,Math.abs(N)>Math.abs(S)){g=null,E(Math.round(u));return}g.lock=!0,a.setPointerCapture(f.pointerId),a.dataset.dragging=""}let A=f.timeStamp-g.time;A>0&&(g.v=.34*g.v+.66*(f.clientX-g.last)/A),g.time=f.timeStamp,g.last=f.clientX,L(g.start+S/c)},{passive:!0});function Kt(f){if(f.pointerId!==g?.id)return;let S=f.type==="pointerup"&&f.timeStamp-g.time<90?Math.min(.32,Math.max(-.32,g.v*150/c)):0;delete a.dataset.dragging,g=null,E(Math.round(u+S))}p(window,"pointerup",Kt),p(window,"pointercancel",Kt),r.addEventListener("abort",()=>{R(),cancelAnimationFrame(x),ct.disconnect(),D.disconnect()},{once:!0})}var zt=`<button type="button" class="wm-music" aria-pressed="false" aria-label="الموسيقى"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
<circle cx="20" cy="20" r="18.5" stroke="#ccc" fill="#101014"/>
<circle class="wm-groove" cx="20" cy="20" r="15.5" fill="none" stroke="#929298" stroke-width="2" stroke-dasharray="22 27"/>
<circle class="wm-label" cx="20" cy="20" r="12.5" fill="white"/>
<path fill="black" d="M14 16h2v8h-2zM19 12h2v16h-2zM24 15h2v10h-2z"/>
<path fill="black" d="M11 18h3l5-4v12l-5-4h-3Z M21 18l1-1 2.5 2.2L27 17l1 1-2.4 2.4L28 23l-1 1-2.5-2.4L22 24l-1-1 2.4-2.6Z"/>
</svg><b>الموسيقى</b></button>`,dt=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],qe=[83,89,96,95,88,85,92,97],Ee={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},H=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Ee[t]}"/></svg>`,it='<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22l1.45-5A10.25 10.25 0 1 1 7 20.55Zm2.65-2.65 2.63-.72.36.21a8.3 8.3 0 1 0-2.49-2.5l.2.36Z" fill-rule="evenodd"/><path d="M8.3 6.6c.55 0 .8.04 1 .54l1.05 2.5c.16.42-.21.85-.84 1.6-.22.26-.12.5.03.72a8.7 8.7 0 0 0 3.92 3.38c.36.14.55.06.77-.19l1.07-1.31c.18-.2.41-.27.73-.13l2.55 1.23c.38.19.23 1.36-.13 1.95-.5.84-1.97 1.49-3.27 1.15-4.07-1.06-7.28-4.2-8.48-7.36-.72-1.87.49-4.08 1.6-4.08Z"/></svg>',at="https://wa.me/966543788610",nt={83:"نتفلكس",84:"شاهد VIP",85:"ديزني بلس",86:"برايم فيديو",87:"أوسن بلس",88:"إي إيه سبورتس إف سي 27",89:"جراند ثفت أوتو 6",90:"كول أوف ديوتي: مودرن وورفير 4",91:"فورزا هورايزن 6",92:"آرك رايدرز",93:"سبليت فيكشن",94:"ريزدنت إيفل ريكويم",95:"هولو نايت: سيلكسونغ",96:"اشتراك شات جي بي تي بلس",97:"اشتراك جوجل جيميناي"};function Z(t){return/\bxbox\b|إكس بوكس|اكس بوكس/i.test(t)?"xbox":/\bsteam\b|ستيم/i.test(t)?"steam":""}var G=t=>t==="steam"?"ستيم":t==="xbox"?"إكس بوكس":"",J=t=>t.toLocaleString("ar-SA-u-nu-arab",{maximumFractionDigits:2})+" ريال";function oe(t,o,r=""){let e=d=>t+d,a=`<img width="88" height="60" src="${e("wordmark.svg")}" alt="ومض">`,s=(d,p)=>`<img loading="lazy" class="wm-shard wm-${p}" src="${e("s"+d+".avif")}" alt="" width="192" height="192">`,n=(d,p,c,u="",h=!0,w=650)=>{let x=h&&c!=="wm-subject"?"data-src":"src";return`<picture class="${c}"><source media="(max-width:${w}px)" ${x}set="${t+d}.avif"><img ${x}="${t+p}.avif" alt="${u}" ${h?'loading="lazy"':'fetchpriority="high"'}>${c==="wm-cast"?"<i></i>":""}</picture>`},i=dt.map(([d,p,c,u,h,w])=>`<a class="wm-card wm-${d}" href="${r}/category/${u}${d==="steam"||d==="xbox"?"#"+d:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${n(d==="films"?"filmcard320":d+"320",d==="films"?"filmcard576":d+"576","wm-subject")}${s(h,"red")}${s(w,"metal")}
 <span class="wm-copy"><b>${p}</b><span>${c}</span></span>
 <span class="wm-shop">تسوّق الآن ${H("cart")}</span></a>`).join(""),l=qe.map(d=>{let p=o.find(w=>w.larmId===d),c=z(d),u=r+p.url,h=nt[d]||p.title;return`<article class="wm-product" data-wm-id="${d}" ${r?"":"hidden"}><a ${r?'href="'+u+'"':""}>${n(d+"-400",d+"-640","wm-cover")}<bdi class="wm-caption">${h}</bdi>${bt(c)}</a><div class="wm-value"><span class="wm-tag">${G(Z(p.url))}</span></div><a class="wm-buy" ${r?'href="'+u+'#wm-buy"':""} aria-label="اشترِ الآن — ${c?rt(c):h}">اشترِ الآن</a></article>`}).join(""),m=(d,p)=>`<h2 class="wm-title"><small>${d}</small><strong>${p}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${H("menu")}</button><button aria-label="البحث" data-open="search">${H("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${a}</a>
 <div><a aria-label="السلة" href="${r}/cart">${H("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${r}/orders">${H("user")}</a>
 ${zt}</div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 <picture class="wm-scene"><source media="(max-width:650px)" srcset="${t}ensemble-m.avif"><source media="(max-width:1120px)" srcset="${t}ensemble-t.avif"><img src="${t}ensemble.avif" alt="" fetchpriority="high"></picture>
 <div class="wm-stage">

 <h1 class="wm-sign">${n("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل المتعة في مكان واحد</p><a href="#wm-categories">تسوّق الآن ${H("arrow")}</a></div>
 </div></section>
 ${te(t,at)}
 <section class="wm-rooms wm-wrap" id="wm-categories">${m("تصفّح","الأقسام")}<div class="wm-grid">${i}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${n("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${s(4,"near")}${s(7,"far")}
 <a class="wm-film-line" ${r?'href="'+r+o.find(d=>d.larmId===89).url+'"':"hidden"}>إلى شوارع فايس سيتي ${H("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${m("مختارات","ومض")}<div class="wm-list">${l}</div>
 </section>
 <section class="wm-support wm-wrap"><span class="wm-help">${n("support-phone","support-figure","wm-ad","",!0,760)}${s(4,"ruby")}${s(7,"silver")}</span>
 <div><h2>معك قبل الطلب وبعده</h2><p>محتار وش تختار، أو واجهك شي في طلبك؟ راسلنا في أي وقت، ونبقى معك خطوة بخطوة لين تضبط أمورك.</p><a href="${at}">${it} كلّمنا على واتساب</a></div></section>
 </main>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${H("close")}</button></div><div class="wm-body"></div></dialog>`}var re='<svg viewBox="0 0 32 36" width="24" height="27" fill="none" aria-hidden="true"><path d="M9 20L4 33l6-2 3 4 3-11 3 11 3-4 6 2-5-13" fill="#af7426" stroke="#ffdf93"/><circle cx="16" cy="13" r="12" fill="#744111" stroke="#ffe2a0" stroke-width="2"/><circle cx="16" cy="13" r="9" fill="#f5c96f"/><path d="m11 13 3 3 6-6" stroke="#4b2704" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg>';function Le(t){if(t){for(let o of t.querySelectorAll(":scope>h3")){let r=o.textContent.trim(),e=r==="وش يوصلك؟"?"included":r==="ضمان ذهبي يوم بيوم"?"gold":/^(التفعيل والتسليم|تسليم سريع على واتسابك)$/.test(r)?"delivery":r==="قبل ما تطلب"?"before":"";e&&(o.dataset.wmSection=e,!o.querySelector("svg")&&["gold","delivery"].includes(e)&&o.insertAdjacentHTML("afterbegin",e==="gold"?re:it))}t.toggleAttribute("data-wm-copy",!!t.querySelector("[data-wm-section]"))}}function ae(t){let o=t.querySelector(".store-product-page__info-col"),r=/^\/(?:product|p)\/.*-(\d+)\/?$/.exec(location.pathname)?.[1],e=z(r),a=o?.querySelector(".service-price-row"),s=t.querySelector(".wm-plan");if(!a||!e||vt(r)){s?.remove();return}Le(t.querySelector(".product-description"));let n=ot.filter(m=>m.service===e.service&&B(P(m.id))&&Number.isFinite(P(m.id).price)),i=JSON.stringify([r,n.map(m=>[m.id,P(m.id).price,P(m.id).slug])]);if(s&&s.previousElementSibling===a&&s.dataset.key===i)return;let l=document.createElement("div");if(l.className="wm-plan",l.dataset.key=i,l.innerHTML='<div class="wm-promises"><span>'+it+"تسليم سريع على واتسابك</span><span>"+re+"ضمان ذهبي طول المدة</span></div>",n.length>1&&n.includes(e)){let m=document.createElement("div");m.className="wm-variants",m.setAttribute("role","group"),m.setAttribute("aria-label","خيارات الاشتراك");for(let d of n){let p=document.createElement("a"),c=document.createElement("span"),u=document.createElement("strong"),h=P(d.id);p.href=B(h),c.textContent=(d.title.endsWith("VIP")?"VIP · ":"")+d.duration+" · "+d.type,u.textContent=J(h.price),p.append(c,u),d===e&&p.setAttribute("aria-current","page"),m.append(p)}l.append(m)}s?.remove(),a.after(l)}var ie=`.wm .wm-panorama{position:relative;isolation:isolate;direction:rtl;margin:clamp(18px,2.7vw,52px) 0 clamp(12px,1.7vw,30px);background:#000}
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
`;function ne(t,o){let r=t.querySelector(".store-footer__main");if(!r)return;let e=r.querySelector(".store-footer__column nav");if(e&&!e.querySelector(".wm-destinations")){let n=document.createElement("div");n.className="wm-destinations",n.innerHTML='<a href="/">الرئيسية</a>'+dt.map(([i,l,m,d])=>`<a href="/category/${d}${["xbox","steam"].includes(i)?"#"+i:""}">${l} ${m}</a>`).join("")+'<a href="/orders">طلباتي</a>',e.prepend(n)}let a=r.querySelector(".store-footer__contact-list");if(a&&!a.querySelector(".wm-chat")){let n=document.createElement("a");n.href=at,n.className="wm-chat",n.innerHTML=it+" كلّمنا على واتساب",a.prepend(n)}let s=r.querySelector(".store-footer__brand");if(s||(s=document.createElement("section"),s.className="store-footer__brand",r.prepend(s)),!s.querySelector("img")){let n=document.createElement("a"),i=document.createElement("img");n.className="store-footer__identity",n.href="/",i.alt="ومض",i.width=104,i.height=71,i.src=o+"wordmark.svg",n.append(i),s.prepend(n)}s&&!s.querySelector(".wm-motto")&&s.insertAdjacentHTML("beforeend",'<p class="wm-motto">كل المتعة في مكان واحد</p>')}var It=t=>/^\/catalog\/?$/.test(t),_t=t=>new URLSearchParams(t.search).get("q")?.trim(),lt=t=>t.toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[٠-٩]/g,o=>"٠١٢٣٤٥٦٧٨٩".indexOf(o)).replace(/[\u064b-\u065fـ]/g,"").replace(/[:+|·\s-]+/g," ").trim(),jt={netflix:"netflix نتفليكس نتفلكس",shahid:"shahid shahed شاهد",osn:"osn plus أوسن او اس ان",disney:"disney plus ديزني",prime:"prime video amazon امازون برايم فيديو",youtube:"يوتيوب يو تيوب بريميوم youtube you tube premium","ملف خاص":"private profile individual","ملف مشترك":"shared profile مشترك","على إيميلك":"email e-mail mail ايميل بريدك بريد شخصي","حساب كامل":"full account entire",شهر:"month monthly 1 شهر واحد","3 أشهر":"3 months ثلاثة ثلاث شهور","6 أشهر":"6 months ستة ست شهور",سنة:"1 year annual سنوي عام 12 شهر"};function St(t){let o=lt(t);if(!o)return[];let r=o.split(" "),e=[];for(let a of ot){let s=P(a.id),n=B(s);if(!n)continue;let i=rt(a),l=lt([i,"اشتراك",jt[a.service],jt[a.type],jt[a.duration],s.name].join(" "));r.every(m=>l.includes(m))&&e.push([i,"",n,a.id])}for(let a of M){let[s,n,,i]=a,l=P(i),m=B(l);!z(i)&&m&&[nt[i],s,n].some(d=>d&&lt(d).includes(o))&&e.push([s,n,m,i])}return e}function $e(t,o){let r=o.filter(([,,,s])=>z(s)&&!t.querySelector('.store-product-card [data-companion-id="'+s+'"]')),e=t.querySelector(".wm-matches");if(!r.length){e?.remove();return}let a=JSON.stringify(r);e?.dataset.key!==a&&(e||(e=document.createElement("div"),e.className="wm-matches",t.querySelector(".wm-search-title").after(e)),e.dataset.key=a,e.replaceChildren(...r.map(([s,,n,i])=>{let l=document.createElement("a"),m=document.createElement("img"),d=document.createElement("strong");return l.href=n,m.alt="",m.src=WAMD_ASSETS+i+"-400.avif",d.textContent=J(P(i).price),l.append(m,s,d),l})))}function qt(){let t=document.querySelector(".store-search-overlay .store-search-input,.store-search-dialog .store-search-input"),o=t?.closest(".store-search")||t?.parentElement,r=t?.closest(".store-search-dialog,.store-search-overlay"),e=o?.nextElementSibling;e?.matches(".wm-aliases")||(e=null);for(let i of document.querySelectorAll(".wm-aliases"))i!==e&&i.remove();if(!t)return;let a=r.querySelectorAll(".store-search-result[href]"),s=St(t.value).filter(([,,,i])=>!r.querySelector('a:not(.wm-aliases a)[href$="-'+i+'"]')).slice(0,Math.max(0,4-a.length)),n=JSON.stringify(s);if(!s.length){e?.remove();return}e?.dataset.key!==n&&(e||(e=document.createElement("div"),e.className="wm-aliases",o.after(e),e.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&i.button===0&&!i.metaKey&&!i.ctrlKey&&!i.shiftKey&&!i.altKey&&i.preventDefault()},!0),e.addEventListener("click",i=>{i.target.closest?.("a")&&i.button===0&&!i.metaKey&&!i.ctrlKey&&!i.shiftKey&&!i.altKey&&i.stopPropagation()},!0)),e.dataset.key=n,e.toggleAttribute("data-wm-many",s.length>2&&s.every(i=>z(i[3])?.service===z(s[0][3])?.service)),e.replaceChildren(...s.map(([i,,l,m])=>{let d=document.createElement("a");return d.href=l,d.textContent=z(m)?i:nt[m]+" · "+i,d})))}var Nt,Wt=0,Rt=!1;function kt(t,o=!1){let r=t?.trim();if(!r||Rt)return!1;let e="/catalog?q="+encodeURIComponent(r);return location.pathname==="/catalog"&&_t(location)===r||(Rt=!0,location[o?"replace":"assign"](e)),!0}function Ce(){document.documentElement.dataset.wmSearchBound||(document.documentElement.dataset.wmSearchBound="1",window.addEventListener("pageshow",()=>{Rt=!1}),document.addEventListener("keydown",t=>{let o=t.target.closest?.(".store-search-input");o&&t.key==="Enter"&&o.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),kt(o.value))},!0),document.addEventListener("click",t=>{let o=t.target.closest?.(".store-search-btn,.store-search-icon"),r=o?.closest(".store-search")?.querySelector(".store-search-input");o&&r?.value.trim()&&(t.preventDefault(),t.stopImmediatePropagation(),kt(r.value))},!0))}function Ft(){Ce();let t=It(location.pathname),o=_t(location);if(location.pathname==="/"&&o)return kt(o,!0),!0;if(t&&!o)return clearTimeout(Wt),Wt=setTimeout(()=>{It(location.pathname)&&!_t(location)&&location.replace("/#wm-categories")},180),!0;clearTimeout(Wt),document.documentElement.classList.toggle("wm-results",t);for(let a of document.querySelectorAll('a[href*="/catalog"]'))a.origin!==location.origin||!It(a.pathname)||_t(a)||(a.href="/#wm-categories",/^(كل المنتجات|الكتالوج|جميع المنتجات)$/.test(a.textContent.trim())&&(a.hidden=!0),a.dataset.wmRouted||(a.dataset.wmRouted="1",a.addEventListener("click",s=>{a.getAttribute("href")==="/#wm-categories"&&s.stopImmediatePropagation()},!0)));if(location.pathname!=="/"||location.hash!=="#wm-categories")Nt=null;else{let a=document.querySelector("#wm-categories");a&&Nt!==a&&(Nt=a,requestAnimationFrame(()=>a.scrollIntoView({behavior:"instant"})))}let r=t&&document.querySelector(".store-products-wrap"),e=document.querySelector(".wm-search-title");if(e&&e.parentNode!==r&&e.remove(),r&&!r.querySelector(".wm-search-title")){let a=document.createElement("h2");a.className="wm-search-title",a.textContent="نتائج البحث",r.prepend(a)}if(r){let a=St(o);$e(r,a),a.length===1&&!z(a[0][3])&&!r.querySelector(".store-product-card")&&r.querySelector(".store-products-empty,.empty-state,[class*=empty]")&&lt(o)!==lt(a[0][0])&&kt(a[0][0],!0)}return!1}function Te(t){let o=t?.textContent.trim().replace(/[٠-٩]/g,r=>"٠١٢٣٤٥٦٧٨٩".indexOf(r)).replace(/[٬,]/g,"").replace("٫",".");return/^\d+(\.\d{1,2})?$/.test(o)?J(Number(o)):""}var Pt=(t,o)=>{t.textContent!==o&&(t.textContent=o)};function se(t){for(let o of t.querySelectorAll(".store-page-slot .store-product-card")){let r=o.querySelector(".store-product-card__media"),e=o.querySelector(".store-product-card__title"),a=e?.href?e:r?.querySelector("a[href]"),s=o.querySelector(".store-product-card__button"),n=r?.dataset.companionId||a?.pathname.match(/-(\d+)$/)?.[1],i=Z(e?.textContent||"")||Z(r?.dataset.companionProduct||"")||Z(a?.pathname||"")||Z(M.find(x=>x[3]==n)?.[2]||"");if(o.dataset.wmPlatform=i,!e||!a||!s||a.origin!==location.origin||!/^\/(p|product)\//.test(a.pathname))continue;let l=z(n);if(o.toggleAttribute("data-wm-missing",!!(l&&vt(n))),o.hasAttribute("data-wm-missing")){o.querySelector(".wm-details")?.remove();continue}let m=l?.title||nt[n]||e.textContent.trim(),d=Te(o.querySelector(".store-product-card__price .riyal-amount")),p=s.classList.contains("is-unavailable"),c=o.querySelector(".wm-details");c||(c=document.createElement("div"),c.className="wm-details",c.innerHTML='<a class="wm-caption"></a><div class="wm-value"><strong></strong><span class="wm-tag"></span></div><a class="wm-buy">اشترِ الآن</a><span class="wm-out">نفد المخزون</span>');let u=c.firstChild,h=c.querySelector(".wm-buy");u.href!==a.href&&(u.href=a.href),Pt(u,m),c.dataset.wmOption!==String(l?.order||"")&&(c.querySelector(".wm-options")?.remove(),c.dataset.wmOption=l?.order||"",l&&u.insertAdjacentHTML("afterend",bt(l))),Pt(c.querySelector("strong"),d),Pt(c.querySelector(".wm-tag"),G(i));let w=a.href.split("#")[0]+"#wm-buy";h.href!==w&&(h.href=w),h.setAttribute("aria-label","اشترِ الآن — "+(l?rt(l):m)),h.hidden=p,c.lastChild.hidden=!p,o.classList.toggle("wm-priced",!!d),c.nextElementSibling!==s&&s.before(c)}}var ce=new Map,F;function Me(){let t=window.navigation?.currentEntry?.key;if(t)return"wm.y."+t;let o=history.state?.position;return Number.isSafeInteger(o)?"wm.y.vue."+o:null}function ze(t){if(!t){let o=history.state?.__wmListingY;return Number.isFinite(o)&&o>=0?o:void 0}try{let o=sessionStorage.getItem(t);if(o!==null&&Number.isFinite(+o)&&+o>=0)return+o}catch{}return ce.get(t)}function Ie(t,o){if(!(!t||!Number.isFinite(o))){ce.set(t,o);try{sessionStorage.setItem(t,String(o))}catch{}}}function mt(){F?.close(),F=null}function de(t,o){let r=location.pathname;if(!r.startsWith("/category/")&&r!=="/catalog"&&r!=="/catalog/"){mt();return}let e=Me(),a=location.href;if(F?.url===a&&F.key===e&&!t?.persisted){F.layout?.();return}let s=F&&F.path===r&&F.hash!==location.hash,n=t?.persisted||t?.navigationType==="traverse"||t?.type==="popstate"||o&&performance.getEntriesByType("navigation")[0]?.type==="back_forward";mt();let i=n?ze(e):s?void 0:0,l=new AbortController,m={signal:l.signal,passive:!0,capture:!0},d=Math.max(0,scrollY),p=i!==void 0;function c(){!p&&a===location.href&&(d=Math.max(0,scrollY))}function u(){l.abort(),Ie(e,d)}if(F={key:e,url:a,path:r,hash:location.hash,close:u},window.navigation?.addEventListener("navigate",c,m),window.addEventListener("click",c,m),!e){let _,L=()=>{if(clearTimeout(_),a!==location.href||p)return;c();let v=history.state;if(!(v!==null&&(!Number.isFinite(v?.__wmListingY)||Object.keys(v).length!==1))&&v?.__wmListingY!==d)try{history.replaceState({__wmListingY:d},"")}catch{}};window.addEventListener("scroll",()=>{clearTimeout(_),_=setTimeout(L,90)},{signal:l.signal,passive:!0});for(let v of["scrollend","click","pagehide"])window.addEventListener(v,L,m);l.signal.addEventListener("abort",()=>clearTimeout(_))}if(window.addEventListener("pagehide",()=>{c(),mt()},m),window.addEventListener("scroll",()=>{p?g():c()},{signal:l.signal,passive:!0}),!p)return;let h=new AbortController,w,x,y,q=!1;function b(){p&&(p=!1,F.layout=null,h.abort(),x?.disconnect(),clearTimeout(y),cancelAnimationFrame(w),l.signal.aborted||c())}function g(){if(!p||a!==location.href)return;let _=n&&document.querySelector(".store-page-slot :is(.store-home,.store-products-wrap,.store-products-grid)");if(n&&!_)return;let L=Math.max(0,document.scrollingElement.scrollHeight-document.documentElement.clientHeight),v=Math.min(i,L);Math.abs(scrollY-v)>.5&&window.scrollTo({top:v,behavior:"instant"}),d=v,!q&&L>=i&&(!n||_.querySelector(".store-product-card"))&&(q=!0,clearTimeout(y),y=setTimeout(b,2500))}l.signal.addEventListener("abort",b,{once:!0});for(let _ of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown"])window.addEventListener(_,b,{signal:h.signal,capture:!0,passive:!0});y=setTimeout(()=>{g(),b()},n?8e3:2500),x=new ResizeObserver(g),x.observe(document.body),F.layout=()=>{w||(w=requestAnimationFrame(()=>{w=0,g()}))},F.layout()}var je=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function le(t){let o=t.textContent.trim(),r=o.split(/\s+—\s+/u);if(r.length===2&&/^[\p{L}\p{N}]/u.test(r[0])&&/[A-Za-z0-9]/.test(r[0])&&/^\p{Script=Arabic}/u.test(r[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(o)&&!t.querySelector("button,input,svg,img")){let[a,s]=r;t.dataset.wmName!==a&&(t.dataset.wmName=a),t.dataset.wmDetail!==s&&(t.dataset.wmDetail=s)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function me(){for(let t of document.querySelectorAll(".store-search-result__content strong"))le(t)}var tt;function st(){tt?.abort(),tt=null}function Ne(t,o,r){if(tt?.target===o&&tt.second===r&&tt.bar.isConnected){tt.update();return}st();let e=tt=new AbortController,{signal:a}=e,s=document.createElement("aside");s.className="wm-return",s.dir="rtl",s.hidden=!0,s.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let n=s.querySelector("bdi"),i=s.querySelector("strong"),l=o.closest(".service-request-actions,.market-buy__actions")||o,m=t.closest(".store-shell")?.querySelector(".store-header"),d;function p(){d=0;let h=o.getBoundingClientRect(),w=r?.isConnected?r.getBoundingClientRect():h,x=Math.min(h.top,w.height?w.top:h.top),y=Math.max(h.bottom,w.bottom),q=document.querySelector(".market-buy-dock,.aj-pd-bar"),b=t.querySelector(".service-request-fields,input[type=email]")?.getBoundingClientRect(),g=!!(t.querySelector(".wm-plan")&&y>(m?.getBoundingClientRect().bottom||0))||!!(b&&b.bottom>0&&b.top<innerHeight)||!h.height||!!(q?.getClientRects().length&&getComputedStyle(q).position==="fixed")||!i.textContent||!n.textContent||y>(m?.getBoundingClientRect().bottom||0)&&x<innerHeight;s.hidden!==g&&(s.hidden=g)}function c(){d||(d=requestAnimationFrame(p))}e.target=o,e.second=r,e.bar=s,e.update=()=>{let h=t.querySelector("h1"),w=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),x=h?.dataset.wmName||h?.textContent.trim()||"",y=w?.textContent.trim()||"",q=y&&/[0-9٠-٩]/.test(y)?y+(/[ر﷼]|SAR/.test(y)?"":" ر.س"):"",b=x.endsWith("+")?x+"‎":x;n.textContent!==b&&(n.textContent=b),i.textContent!==q&&(i.textContent=q),c()},s.querySelector("button").onclick=()=>{o.isConnected&&(l.scrollIntoView({block:"center",behavior:"instant"}),o.focus({preventScroll:!0}),p())};let u=new ResizeObserver(c);u.observe(t),u.observe(l),u.observe(document.body);for(let h of["scroll","resize","pageshow"])window.addEventListener(h,c,{passive:!0,signal:a});a.addEventListener("abort",()=>{u.disconnect(),cancelAnimationFrame(d),s.remove()}),document.body.append(s),e.update()}var Ht;function pe(t){location.hash!=="#wm-buy"&&(Ht=null);for(let a of t.querySelectorAll(je))le(a);let o=t.querySelector(".store-product-page__info-col"),r,e;if(o)for(let a of o.querySelectorAll("button,a[role=button]")){let s=a.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),n=/^شراء (الآن|الان|سريع)$/.test(s)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(s)?"cart":"";n!==a.dataset.wmAction&&(n?a.dataset.wmAction=n:a.dataset.wmAction&&delete a.dataset.wmAction),!(!n||!a.getClientRects().length||a.matches(":disabled,[aria-disabled=true]"))&&(n==="cart"?r=a:e=a)}if(location.hash==="#wm-buy"&&(r||e)&&Ht!==o){Ht=o;let a=o.querySelector(".service-request-fields input:not(:disabled),input[type=email]:not(:disabled)")||o.querySelector("select:not(:disabled),.pcp-option:not(:disabled),input[required]:not(:disabled)")||e||r;requestAnimationFrame(()=>{if(!a.isConnected||location.hash!=="#wm-buy")return;a.scrollIntoView({block:"center",behavior:"instant"}),(a.querySelector("input:not(:disabled)")||a).focus({preventScroll:!0})})}(r||e)&&matchMedia("(max-width:767px)").matches?Ne(o,r||e,e):st()}var ue=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var fe=`@layer studio{@scope (html.wm-inner){/* Opening */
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
`;var T=WAMD_ASSETS,Bt=M.map(([t,o,r,e])=>({title:t,keywords:o,url:r,larmId:e})),K=document.documentElement,gt=document.getElementById("wm-top")?.hasAttribute("data-preview"),I=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(O(()=>decodeURIComponent(location.pathname))()||location.pathname),he=gt?"https://xn--1gb3ai.com":"",O=t=>(...o)=>{try{return t(...o)}catch{}},$,k,W=!1,ft=!1,Et,X,ht,U,Vt,pt,xt=0,At=0,V,Ot="wamd.music.muted";function ut(){if(!(!k||!X?.isConnected||W||document.hidden||I())){if(!k.paused){wt();return}k.volume=0,k.play().then(()=>{if(W||!X?.isConnected||document.hidden||I())return Y();ft=!0,wt(),clearInterval(Et),Et=setInterval(()=>{k.volume=Math.min(.35,k.volume+.025),k.volume>=.35&&clearInterval(Et)},60)}).catch(wt)}}function Y(){clearInterval(Et),k?.pause(),wt()}function wt(){let t=!!k&&!k.paused&&!W;X?.setAttribute("title",t?"كتم الموسيقى":"تشغيل الموسيقى"),X?.setAttribute("aria-pressed",String(t))}function ge(t,o){if(X=t.querySelector(".wm-music"),!k){W=O(()=>localStorage.getItem(Ot))()==="yes",k=new Audio,k.preload="none",k.loop=!0,k.src=T+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?Y():ft&&ut()),window.addEventListener("pagehide",()=>{!I()&&ft&&!W&&O(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),k.currentTime])))(),Y()});let r=O(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(r)&&Date.now()-r[0]<3e4&&!W&&O(()=>{k.currentTime=r[1]})(),O(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",a=>{a.key===Ot&&!I()&&(W=a.newValue==="yes",W&&Y())}),window.addEventListener("pageshow",()=>ft&&ut());let e=a=>{!I()&&k.paused&&!W&&!a.target.closest?.(".wm-music")&&ut()};for(let a of["click","keydown"])document.addEventListener(a,e,!0)}wt(),ft&&ut(),X.addEventListener("click",()=>{W=!k.paused&&!W,O(()=>localStorage.setItem(Ot,W?"yes":"no"))(),W?Y():ut()},{signal:o})}function Fe(t,o){let r=matchMedia("(prefers-reduced-motion: reduce)"),e=t.querySelector(".wm-screen"),a="https://www.youtube-nocookie.com",s="QdBZY2fkU-0",n,i,l=!1,m=!1,d=!1,p=null,c=0,u=-1,h=!1,w=!1,x=()=>m&&!document.hidden&&!r.matches&&!o.aborted,y=(E,j=[])=>n?.contentWindow?.postMessage(JSON.stringify(E?{event:"command",func:E,args:j,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),a),q=()=>{t.classList.remove("wm-playing"),p=null,c=0};function b(){q(),clearInterval(i),n?.remove(),n=null,d=!1,u=-1,h=!1}function g(){if(r.matches||o.aborted||w)return b();l&&!n&&!document.hidden&&(n=document.createElement("iframe"),n.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",n.tabIndex=-1,n.id="wm-trailer",n.allow="autoplay; encrypted-media; picture-in-picture",n.referrerPolicy="strict-origin-when-cross-origin",n.src=a+"/embed/"+s+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(x()?1:0)+"&controls=0&loop=1&playlist="+s+"&origin="+encodeURIComponent(location.origin),n.addEventListener("load",()=>{let E=0;clearInterval(i),i=setInterval(()=>{if(d||++E>60)return clearInterval(i);y()},200)},{signal:o}),e.append(n)),x()||q(),d&&(y("mute"),y(x()?"playVideo":"pauseVideo"))}window.addEventListener("message",O(E=>{if(E.origin!==a||!n||E.source!==n.contentWindow)return;let{event:j,info:C}=JSON.parse(E.data);if(j==="onReady"){d=!0,y("addEventListener",["onError"]),g();return}if(j==="onError"){w=!0,b();return}if(!(j!=="infoDelivery"&&j!=="initialDelivery")){if(C.muted!=null&&(h=C.muted),h||y("mute"),C.playerState!=null&&(u=C.playerState),!x()&&u===1&&y("pauseVideo"),!x()||!h||u!==1){q();return}if(typeof C.currentTime=="number"){if(p!==null){let R=C.currentTime-p;R>0&&R<1.5&&(c+=R),c>=3&&t.classList.add("wm-playing")}p=C.currentTime}}}),{signal:o});let _;function L(){_=0;let{top:E,bottom:j,height:C}=t.getBoundingClientRect(),R=E<innerHeight+230&&j>-230,ct=E<innerHeight-C*.06&&j>C*.06;(R!==l||ct!==m)&&(l=R,m=ct,g())}function v(){_||(_=setTimeout(L,80))}for(let E of["scroll","resize","pageshow","load"])window.addEventListener(E,v,{signal:o,passive:!0});let D=setInterval(()=>{document.hidden||v()},750),et=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(D),v()},{rootMargin:"230px 0px"});et?.observe(t),v(),document.addEventListener("visibilitychange",()=>{v(),g()},{signal:o}),r.addEventListener("change",g,{signal:o}),o.addEventListener("abort",()=>{clearInterval(D),clearTimeout(_),et?.disconnect(),b()})}function Pe(t,o){let r=t.querySelector("dialog"),e=r.querySelector("strong"),a=r.querySelector(".wm-body");r.querySelector("button").onclick=()=>r.close(),r.onclick=n=>{(n.target===r||n.target.closest("a"))&&r.close()};let s=(n,i,l)=>{let m=document.createElement("a");m.href=l;let d=document.createElement("bdi");d.textContent=i,m.append(d),m.insertAdjacentHTML("beforeend",H("arrow")),n.append(m)};for(let n of t.querySelectorAll("[data-open]"))n.addEventListener("click",()=>{if(!gt&&n.dataset.open==="search"){let i=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(i&&!i.disabled){i.click();return}}if(a.replaceChildren(),n.dataset.open==="menu"){e.textContent="القائمة",s(a,"الأقسام","#wm-categories"),s(a,"مختارات ومض","#wm-picks");for(let[i,l,m,d]of dt)s(a,l+" "+m,he+"/category/"+d+(["xbox","steam"].includes(i)?"#"+i:""));s(a,"تواصل معنا",at),r.showModal()}else{e.textContent="البحث";let i=document.createElement("input"),l=document.createElement("div");i.type="search",i.placeholder="ابحث عن منتج",i.setAttribute("aria-label",i.placeholder),a.append(i,l);let m=()=>{let d=i.value.trim();if(l.replaceChildren(),gt)for(let p of Bt.filter(c=>(c.title+" "+c.keywords).toLowerCase().includes(d.toLowerCase())))s(l,p.title,he+p.url);else for(let[p,,c]of St(d).slice(0,4))s(l,p,c);l.children.length||(l.textContent="لا توجد نتائج")};i.oninput=m,m(),r.showModal(),i.focus()}},{signal:o});t.addEventListener("click",n=>{let i=n.target.closest('a[href^="#wm-"]');i&&(n.preventDefault(),r.close(),document.querySelector(i.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:o})}function He(t,o){for(let r of t.querySelectorAll("[data-wm-id]")){let e=o.find(p=>Number(p.id)===+r.dataset.wmId);if(!Tt(e)||!B(e)||typeof e.price!="number"||!Number.isFinite(e.price)||e.price<0||typeof e.unlimitedStock!="boolean"||!e.unlimitedStock&&!Number.isFinite(e.stock))continue;let a=r.querySelector(".wm-value"),s=document.createElement("strong"),n=document.createElement("span"),i=e.soldOut||!e.unlimitedStock&&e.stock<=0;s.textContent=J(e.price),n.className="wm-tag",n.textContent=G(Z([e.name,e.slug,Bt.find(p=>p.larmId===+e.id)?.url].join(" "))),a.replaceChildren(s,n);let l=r.querySelector("a"),m=r.querySelector(".wm-buy");l.href=B(e),r.hidden=!1,m.href=l.href+"#wm-buy",m.hidden=!!i;let d=r.querySelector(".wm-out");if(i&&!d&&(d=document.createElement("span"),d.className="wm-out",d.textContent="نفد المخزون",r.append(d)),i||d?.remove(),e.id==89){let p=t.querySelector(".wm-film-line");p.href=l.href,p.hidden=!1}}}function Oe(t,o){let r=!1,e=!1,a=0,s;async function n(){if(r||e||o.aborted||I())return;r=!0;let i=new AbortController,l=()=>i.abort(),m=setTimeout(l,18e3);o.addEventListener("abort",l,{once:!0});try{let d=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:i.signal});if(!d.ok)return;let p=await d.json();if(o.aborted||I()||p.ok===!1||!Array.isArray(p.products))return;Mt(p.products),He(t,p.products),qt(),t.querySelector(".wm-best").hidden=!t.querySelector(".wm-product:not([hidden])"),e=!t.querySelector(".wm-value:not(:has(strong))")}catch{}finally{r=!1,clearTimeout(m),o.removeEventListener("abort",l),!o.aborted&&!e&&!document.hidden&&++a<3&&(s=setTimeout(n,a*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!e&&(clearTimeout(s),a=0,n())},{signal:o}),o.addEventListener("abort",()=>clearTimeout(s)),n()}function xe(){if(location.pathname!=="/"||document.querySelector("link[data-wm-scene]"))return;let t=document.createElement("link");t.rel="preload",t.as="image",t.fetchPriority="high",t.dataset.wmScene="",t.href=T+"ensemble"+(matchMedia("(max-width:650px)").matches?"-m":matchMedia("(max-width:1120px)").matches?"-t":"")+".avif",document.head.append(t)}function De(t,o){let r=t.querySelector(".wm-scene"),e=t.querySelector(".wm-xbox .wm-subject"),a=t.querySelector('[data-wm-id="89"] .wm-cover'),s=t.querySelector(".wm-film"),n=[89].map(c=>[c,t.querySelector('[data-wm-id="'+c+'"] .wm-cover')]),i,l,m=()=>{l=0;let c=r.getBoundingClientRect(),u=e.getBoundingClientRect(),h=a.getBoundingClientRect(),w=c.top+c.height*.48>0,x=h.top<innerHeight&&h.bottom>0,y=s.classList.contains("wm-playing");for(let[b,g]of n){let _=g.querySelector("source"),L=g.querySelector("img"),v=w||b===89&&y;if(g.dataset.plain==="yes"===v||g.getBoundingClientRect().top>innerHeight+320&&!g.dataset.plain)continue;let D=T+(v?"mark-":"")+b+"-";L.dataset.src?(_.dataset.srcset=D+"400.avif",L.dataset.src=D+"640.avif"):(_.srcset=D+"400.avif",L.src=D+"640.avif"),g.dataset.plain=v?"yes":"no"}let q=!w&&!x&&!y;if(!i&&q&&u.top<innerHeight+350&&u.bottom>0){i=e.cloneNode(!0),i.style.visibility="hidden",i.querySelector("source").srcset=T+"duo320.avif";let b=i.querySelector("img");b.src=T+"duo576.avif",b.addEventListener("load",d,{signal:o}),e.after(i)}if(i){let b=q&&i.querySelector("img").naturalWidth>0;i.style.visibility=b?"visible":"hidden",e.style.visibility=b?"hidden":"visible"}};function d(){l||(l=requestAnimationFrame(m))}for(let c of["scroll","resize","pageshow","load"])window.addEventListener(c,d,{signal:o,passive:!0});let p=new MutationObserver(d);p.observe(s,{attributes:!0,attributeFilter:["class"]}),o.addEventListener("abort",()=>{p.disconnect(),cancelAnimationFrame(l)}),d()}function Be(t,o){let r=a=>{let s=a.querySelector("source"),n=a.querySelector("img");s.srcset=s.dataset.srcset,n.src=n.dataset.src,s.removeAttribute("data-srcset"),n.removeAttribute("data-src")},e=window.IntersectionObserver&&new IntersectionObserver(a=>{for(let{target:s,isIntersecting:n}of a)n&&(e.unobserve(s),r(s))},{rootMargin:"300px 0px"});for(let a of t.querySelectorAll("img[data-src]"))e?e.observe(a.parentElement):r(a.parentElement);o.addEventListener("abort",()=>e?.disconnect())}function be(t,o){ee(t,ie,o),Be(t,o),De(t,o);let r=t.querySelector(".wm-cast img"),e=()=>t.style.setProperty("--wm-mask",'url("'+(r.currentSrc||r.src)+'")');r.addEventListener("load",e,{signal:o}),r.complete&&r.currentSrc&&e(),Pe(t,o),ge(t,o),Fe(t.querySelector(".wm-film"),o)}function Ve(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function Lt(){U?.abort(),U=null,Vt=null,X=null,K.classList.remove("wm-active")}function Ue(){document.hidden||xt++,At=Date.now()+750,Lt(),Y(),!document.hidden&&xt<3&&setTimeout(O(Ut),800)}function Ke(t){let o=U=new AbortController,r=o.signal;Vt=t;let e=document.createElement("div");e.id="wm-top",e.dir="rtl",e.className="wm",e.hidden=!0,r.addEventListener("abort",()=>e.remove());try{if(t.before(e),getComputedStyle(e).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");e.innerHTML=oe(T,Bt),e.addEventListener("error",i=>{let l=i.target;l.tagName!=="IMG"||l.dataset.fallback||(l.dataset.fallback="1",l.closest(".wm-cast")?(l.parentElement.querySelector("source")?.remove(),l.src=T+"wordmark.svg"):l.style.opacity="0")},{capture:!0,signal:r}),be(e,r),e.hidden=!1,K.classList.add("wm-active"),Oe(e,r),Ft();let a=e.querySelector(".wm-count"),s=()=>{let i=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";a.textContent!==i&&(a.textContent=i),a.hidden=!i},n=new MutationObserver(s);n.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),s(),r.addEventListener("abort",()=>n.disconnect())}catch{U===o&&Ue()}}function Ye(t){if(V?.isConnected)return;let o=t.querySelector(".store-header__main");o&&(V=document.createElement("div"),V.className="wm wm-inner-audio",V.innerHTML='<div class="wm-tools">'+zt+"</div>",o.append(V),ge(V,new AbortController().signal))}function Dt(){V&&(V.remove(),V=null,X=null)}function we(){$?.remove(),$=null,K.classList.remove("wm-away","wm-gallery","wm-results")}function Ze(t){let o=location.pathname;K.classList.toggle("wm-away",o!=="/");let r=o.startsWith("/category/")?O(()=>decodeURIComponent(o.split("/")[2]))():"",e=r==="الألعاب"&&["#steam","#xbox"].includes(location.hash)?location.hash.slice(1):"",a=r+e,s=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب",e?G(e):"إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]]]).get(r),n=s&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if($&&(!n||$.nextElementSibling!==n||$.dataset.key!==a)&&($.remove(),$=null),K.classList.toggle("wm-gallery",!!n),!n||$)return;let[i,l,m,d,p]=s,c=(h,w="")=>'<picture class="wm-figure '+w+'"><source media="(max-width:700px)" srcset="'+T+h+'320.avif"><img src="'+T+h+'576.avif" alt=""></picture>',u=i==="ai"?c(i):c({games:e==="xbox"?"duo":"hornet",films:"marquee"}[i],"wm-wide");if($=document.createElement("section"),$.className="wm-opening wm-opening-"+i,$.dataset.key=a,$.innerHTML='<div class="wm-horizon"></div>'+u+"<h2>"+l+"<span>"+m+'</span></h2><img class="wm-chip" src="'+T+"s"+d+'.avif" alt=""><img class="wm-slice" src="'+T+"s"+p+'.avif" alt="">',i==="games"){$.dataset.first=e;let h=w=>`<a href="#${w}">${c(w==="steam"?"hornet":"duo")}<strong>ألعاب ${G(w)}</strong>${H("arrow")}</a>`;e?$.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="منصة الألعاب">'+["xbox","steam"].map(w=>`<a href="#${w}" aria-current="${e===w}">${G(w)}</a>`).join("")+"</nav>"):$.innerHTML=`<nav class="wm-doors" aria-label="اختر منصة الألعاب">${h("xbox")}${h("steam")}</nav>`}n.before($)}var $t;function ye(){if($t||location.pathname==="/"||I())return;let t=$t=new AbortController,o=setTimeout(()=>t.abort(),18e3);fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:t.signal}).then(r=>r.ok?r.json():null).then(r=>{t.signal.aborted||I()||!r||r.ok===!1||!Array.isArray(r.products)||(Mt(r.products),Ut())}).catch(()=>{}).finally(()=>clearTimeout(o))}function Ut(t){if(gt)return;let o=location.pathname+location.search,r=ht===void 0;if(o!==ht&&(ht=o,xt=0,At=0,$t?.abort(),$t=null,(location.pathname!=="/"||!U)&&Gt()),I()){mt(),st(),we(),U&&Lt(),Dt(),k&&!k.paused&&Y(),pt?.remove(),K.classList.remove("wm-inner");return}if(Ft())return;!r&&location.pathname==="/"&&xe(),de(t,r);let e=document.querySelector("#app .store-shell[data-market-front]");if(!e){st(),we(),Lt(),Dt(),Y(),K.classList.remove("wm-inner");return}pt?.isConnected||(pt=document.createElement("style"),pt.textContent=fe+Xt+ue.replaceAll("@ASSETS@",T)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(s=>"--wa-"+s+':url("'+T+s+'.avif")').join(";")+';--wa-word:url("'+T+'wordmark.svg")}@media(max-width:767px){html.wm-inner{--wa-scene:var(--wa-scene-m)}}',document.head.append(pt)),K.classList.add("wm-inner"),location.pathname!=="/"&&se(e),Ze(e),Jt(e),(document.querySelector(".store-search-input,.wm-opening-films")||location.pathname.startsWith("/catalog")||e.querySelector(".store-product-page__info-col"))&&ye(),ae(e),ne(e,T),me(),qt(),location.pathname!=="/"?pe(e):st();let a=Ve();U&&(a!==Vt||!document.getElementById("wm-top"))&&Lt(),location.pathname!=="/"&&getComputedStyle(K).getPropertyValue("--wm-theme").trim()==="1"?Ye(e):Dt(),a&&!U&&xt<3&&Date.now()>=At&&Ke(a),location.pathname==="/"&&!U&&k&&!k.paused&&Y()}if(!window.__wamdFlash&&!I())if(window.__wamdFlash=!0,xe(),gt)be(document.getElementById("wm-top"),new AbortController().signal);else{let t=O(Ut);document.addEventListener("input",r=>{!I()&&r.target.matches(".store-search-input")&&(ye(),qt())});let o=new MutationObserver(r=>{ht===location.pathname+location.search&&(I()||r.every(e=>e.attributeName==="class"&&!e.target.matches(".store-product-card__button,.store-home")||e.type==="characterData"&&!e.target.parentElement?.closest(".store-product-card__title,.store-product-card__price,.store-product-page__info-col,.cart-line,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),o.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled","href","data-companion-id","data-companion-product","class"]});for(let r of["popstate","pageshow","load","hashchange"])window.addEventListener(r,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!I()&&(xt=0,At=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{ht!==location.pathname+location.search&&t()},500),t()}})();
})();
