(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var V=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var dt=new Map,q;function Lt(){let t=window.navigation?.currentEntry?.key;if(t)return"wm.y."+t;let e=history.state?.position;return Number.isSafeInteger(e)?"wm.y.vue."+e:null}function qt(t){if(!t){let e=history.state?.__wmListingY;return Number.isFinite(e)&&e>=0?e:void 0}try{let e=sessionStorage.getItem(t);if(e!==null&&Number.isFinite(+e)&&+e>=0)return+e}catch{}return dt.get(t)}function Ct(t,e){if(!(!t||!Number.isFinite(e))){dt.set(t,e);try{sessionStorage.setItem(t,String(e))}catch{}}}function B(){q?.close(),q=null}function pt(t,e){let a=location.pathname;if(!a.startsWith("/category/")&&a!=="/catalog"&&a!=="/catalog/"){B();return}let o=Lt(),r=location.href;if(q?.url===r&&q.key===o&&!t?.persisted){q.layout?.();return}let n=q&&q.path===a&&q.hash!==location.hash,i=t?.persisted||t?.navigationType==="traverse"||t?.type==="popstate"||e&&performance.getEntriesByType("navigation")[0]?.type==="back_forward";B();let c=i?qt(o):n?void 0:0,l=new AbortController,d={signal:l.signal,passive:!0,capture:!0},s=Math.max(0,scrollY),m=c!==void 0;function p(){!m&&r===location.href&&(s=Math.max(0,scrollY))}function h(){l.abort(),Ct(o,s)}if(q={key:o,url:r,path:a,hash:location.hash,close:h},window.navigation?.addEventListener("navigate",p,d),window.addEventListener("click",p,d),!o){let _,H=()=>{if(clearTimeout(_),r!==location.href||m)return;p();let b=history.state;if(!(b!==null&&(!Number.isFinite(b?.__wmListingY)||Object.keys(b).length!==1))&&b?.__wmListingY!==s)try{history.replaceState({__wmListingY:s},"")}catch{}};window.addEventListener("scroll",()=>{clearTimeout(_),_=setTimeout(H,90)},{signal:l.signal,passive:!0});for(let b of["scrollend","click","pagehide"])window.addEventListener(b,H,d);l.signal.addEventListener("abort",()=>clearTimeout(_))}if(window.addEventListener("pagehide",()=>{p(),B()},d),window.addEventListener("scroll",()=>{m?M():p()},{signal:l.signal,passive:!0}),!m)return;let f=new AbortController,x,v,g,L=!1;function y(){m&&(m=!1,q.layout=null,f.abort(),v?.disconnect(),clearTimeout(g),cancelAnimationFrame(x),l.signal.aborted||p())}function M(){if(!m||r!==location.href)return;let _=i&&document.querySelector(".store-page-slot :is(.store-home,.store-products-wrap,.store-products-grid)");if(i&&!_)return;let H=Math.max(0,document.scrollingElement.scrollHeight-document.documentElement.clientHeight),b=Math.min(c,H);Math.abs(scrollY-b)>.5&&window.scrollTo({top:b,behavior:"instant"}),s=b,!L&&H>=c&&(!i||_.querySelector(".store-product-card"))&&(L=!0,clearTimeout(g),g=setTimeout(y,2500))}l.signal.addEventListener("abort",y,{once:!0});for(let _ of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown"])window.addEventListener(_,y,{signal:f.signal,capture:!0,passive:!0});g=setTimeout(()=>{M(),y()},i?8e3:2500),v=new ResizeObserver(M),v.observe(document.body),q.layout=()=>{x||(x=requestAnimationFrame(()=>{x=0,M()}))},q.layout()}var Tt=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function ut(t){let e=t.textContent.trim(),a=e.split(/\s+—\s+/u);if(a.length===2&&/^[\p{L}\p{N}]/u.test(a[0])&&/[A-Za-z0-9]/.test(a[0])&&/^\p{Script=Arabic}/u.test(a[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(e)&&!t.querySelector("button,input,svg,img")){let[r,n]=a;t.dataset.wmName!==r&&(t.dataset.wmName=r),t.dataset.wmDetail!==n&&(t.dataset.wmDetail=n)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function ft(){for(let t of document.querySelectorAll(".store-search-result__content strong"))ut(t)}var R;function O(){R?.abort(),R=null}function $t(t,e,a){if(R?.target===e&&R.second===a&&R.bar.isConnected){R.update();return}O();let o=R=new AbortController,{signal:r}=o,n=document.createElement("aside");n.className="wm-return",n.dir="rtl",n.hidden=!0,n.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let i=n.querySelector("bdi"),c=n.querySelector("strong"),l=e.closest(".service-request-actions,.market-buy__actions")||e,d=t.closest(".store-shell")?.querySelector(".store-header"),s;function m(){s=0;let f=e.getBoundingClientRect(),x=a?.isConnected?a.getBoundingClientRect():f,v=Math.min(f.top,x.height?x.top:f.top),g=Math.max(f.bottom,x.bottom),L=document.querySelector(".market-buy-dock,.aj-pd-bar"),y=!f.height||!!(L?.getClientRects().length&&getComputedStyle(L).position==="fixed")||!c.textContent||!i.textContent||g>(d?.getBoundingClientRect().bottom||0)&&v<innerHeight;n.hidden!==y&&(n.hidden=y)}function p(){s||(s=requestAnimationFrame(m))}o.target=e,o.second=a,o.bar=n,o.update=()=>{let f=t.querySelector("h1"),x=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),v=f?.dataset.wmName||f?.textContent.trim()||"",g=x?.textContent.trim()||"",L=g&&/[0-9٠-٩]/.test(g)?g+(/[ر﷼]|SAR/.test(g)?"":" ر.س"):"",y=v.endsWith("+")?v+"‎":v;i.textContent!==y&&(i.textContent=y),c.textContent!==L&&(c.textContent=L),p()},n.querySelector("button").onclick=()=>{e.isConnected&&(l.scrollIntoView({block:"center",behavior:"instant"}),e.focus({preventScroll:!0}),m())};let h=new ResizeObserver(p);h.observe(t),h.observe(l),h.observe(document.body);for(let f of["scroll","resize","pageshow"])window.addEventListener(f,p,{passive:!0,signal:r});r.addEventListener("abort",()=>{h.disconnect(),cancelAnimationFrame(s),n.remove()}),document.body.append(n),o.update()}function ht(t){for(let r of t.querySelectorAll(Tt))ut(r);let e=t.querySelector(".store-product-page__info-col"),a,o;if(e)for(let r of e.querySelectorAll("button,a[role=button]")){let n=r.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),i=/^شراء (الآن|الان|سريع)$/.test(n)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(n)?"cart":"";i!==r.dataset.wmAction&&(i?r.dataset.wmAction=i:r.dataset.wmAction&&delete r.dataset.wmAction),!(!i||!r.getClientRects().length||r.matches(":disabled,[aria-disabled=true]"))&&(i==="cart"?a=r:o=r)}(a||o)&&matchMedia("(max-width:767px)").matches?$t(e,a||o,o):O()}var ot='<button type="button" class="wm-music" aria-pressed="false" aria-label="الموسيقى"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 2H29L38 11V30Q38 38 30 38H10Q2 38 2 30V10Q2 2 10 2Z" fill="#1c1c20" stroke="#aaaab3"/><path fill="currentColor" d="M9 17Q9 16 10 16H13L19 11Q20 10 20 12V28Q20 30 19 29L13 24H10Q9 24 9 23Z"/><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="m24 17 6 6m0-6-6 6"/><path d="M24 16q3 4 0 8m4-12q7 8 0 16"/></g></svg><b>الموسيقى</b></button>',at=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],At=[83,89,96,95,88,85,92,97],Mt={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},S=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Mt[t]}"/></svg>`,J="https://wa.me/966543788610";function gt(t,e,a=""){let o=s=>t+s,r=`<img width="88" height="60" src="${o("wordmark.svg")}" alt="ومض">`,n=(s,m)=>`<img class="wm-shard wm-${m}" src="${o("s"+s+".avif")}" alt="" width="192" height="192">`,i=(s,m,p,h="",f=!0)=>`<picture class="${p}"><source media="(max-width:650px)" srcset="${t+s}.avif"><img src="${t+m}.avif" alt="${h}" ${f?'loading="lazy"':'fetchpriority="high"'}>${p==="wm-cast"?"<i></i>":""}</picture>`,c=at.map(([s,m,p,h,f,x])=>`<a class="wm-card wm-${s}" href="${a}/category/${h}${s==="steam"||s==="xbox"?"#"+s:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${i(s+"320",s+"576","wm-subject","",!1)}${n(f,"red")}${n(x,"metal")}
 <span class="wm-copy"><b>${m}</b><span>${p}</span></span>
 <span class="wm-shop">تسوّق الآن ${S("cart")}</span></a>`).join(""),l=At.map(s=>{let m=e.find(p=>p.larmId===s);return`<a class="wm-product" href="${a+m.url}" data-wm-id="${s}">${i(s+"-400",s+"-640","wm-cover")}<span class="wm-caption"><bdi lang="en" dir="ltr">${s===89?"Grand Theft Auto&nbsp;VI":m.title}</bdi>${S("arrow")}</span><span class="wm-value"></span></a>`}).join(""),d=(s,m)=>`<h2 class="wm-title"><small>${s}</small><strong>${m}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${S("menu")}</button><button aria-label="البحث" data-open="search">${S("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${r}</a>
 <div><a aria-label="السلة" href="${a}/cart">${S("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${a}/orders">${S("user")}</a>
 ${ot}</div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 <picture class="wm-scene"><source media="(max-width:650px)" srcset="${t}ensemble-m.avif"><source media="(max-width:1120px)" srcset="${t}ensemble-t.avif"><img src="${t}ensemble.avif" alt="" fetchpriority="high"></picture>
 <div class="wm-stage">

 <h1 class="wm-sign">${i("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل عوالمك في ومضة</p><a href="#wm-categories">تسوّق الآن ${S("arrow")}</a></div>
 </div></section>
 <section class="wm-rooms wm-wrap" id="wm-categories">${d("تصفّح","الأقسام")}<div class="wm-grid">${c}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${i("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${n(4,"near")}${n(7,"far")}
 <a class="wm-film-line" href="${a+e.find(s=>s.larmId===89).url}">إلى شوارع فايس سيتي ${S("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${d("مختارات","ومض")}<div class="wm-list">${l}</div>
 <a class="wm-more" href="${a}/catalog">كل المنتجات ${S("arrow")}</a></section>
 <a class="wm-support wm-wrap" href="${J}">${i("support-phone","support","wm-ad","دعمك علينا، راسلنا على واتساب")}</a>
 </main>
 <footer class="wm-end wm-wrap"><a href="#wm-top">${r}</a><nav><a href="#wm-categories">الأقسام</a><a href="#wm-picks">مختارات ومض</a><a href="${a}/orders">طلباتي</a><a href="${J}">تواصل معنا</a></nav><a href="#wm-top" class="wm-up" aria-label="العودة للأعلى">${S("up")}</a></footer>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${S("close")}</button></div><div class="wm-body"></div></dialog>`}var wt=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var bt=`@layer studio{@scope (html.wm-inner){/* Opening */
.wm-opening{position:relative;isolation:isolate;container-type:inline-size;width:min(88%,1230px);aspect-ratio:4.8;margin:clamp(70px,8vw,130px) auto 24px}
.wm-horizon,.wm-horizon:before{position:absolute;inset:0;background:linear-gradient(160deg,#eee,#494949 27%,#eee 48%,#454545 74%,#ddd);clip-path:polygon(4% 0,100% 0,100% 100%,0 100%,0 21%);border-radius:0 5cqw 5cqw 5cqw}
.wm-horizon:before{content:"";inset:1.5px;background:radial-gradient(ellipse 37% 160% at 29% 75%,#f12a19ad,transparent 80%),linear-gradient(110deg,transparent 24%,#0a0a0b 58%,#1118),var(--wa-scene) center/cover}
.wm-figure{position:absolute;left:11%;bottom:0;width:29%;mask-image:linear-gradient(black 76%,transparent);pointer-events:none}
.wm-figure img{display:block;width:100%}
.wm-back{left:4%;width:27%;filter:brightness(.8)}
.wm-back+.wm-figure{left:21%;width:26%;bottom:-2%;rotate:8deg}
.wm-opening h2{position:absolute;inset:0 6% 0 auto;display:grid;align-content:center;text-align:right;color:white;font:900 8.35cqw/1.06 var(--face);margin:0;text-shadow:0 4px 12px #0009}
.wm-opening h2 span{font:500 3.45cqw/1.45 WmText,Tahoma,sans-serif}
.wm-chip,.wm-slice{position:absolute;width:10%;left:-2%;bottom:9%;filter:drop-shadow(0 10px 8px #0008)}
.wm-slice{width:7%;left:46%;bottom:73%;rotate:18deg}
.wm-opening-all h2{font-size:7cqw}
.wm-opening-all h2 span{font:900 6.2cqw/1.15 var(--face);color:#ff4539}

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
.store-footer__main{padding-block:0!important;margin:0!important}
.store-footer__brand{gap:5px!important}
.store-footer__identity,.store-footer__logo{min-height:0!important;height:auto!important;padding:0!important;margin:0!important}
.store-footer__identity{width:110px!important}
.store-footer__identity img{display:block!important;aspect-ratio:1.47}
.store-footer__column nav{gap:0!important}
.store-footer__column,.store-footer__contact,.store-footer__links,.store-footer__payments{padding-block:8px!important;margin:0!important}
.store-footer__bottom{text-align:center!important}
.store-footer__description,.store-trust{margin:0!important;padding:0!important}
.store-footer__shell,.store-footer__default{gap:12px!important}
.store-footer__main{gap:15px!important}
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
.store-footer__main{grid-template-columns:minmax(0,2fr) minmax(0,1fr)!important;gap:32px!important}
.store-footer__links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}
.store-footer__contact{grid-column:2!important;grid-row:2!important}
.store-footer__links{grid-column:1!important;grid-row:2!important}
.store-footer__shell{max-width:1060px!important;margin:auto!important}
.store-footer__column nav a,.store-footer__contact-list a{justify-content:flex-start!important}
@media(min-width:1001px){
.store-products-grid:has(>.store-product-card:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,365px))!important;justify-content:center!important;gap:44px!important}
.store-products-grid:has(>.store-product-card:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,345px))!important;justify-content:center!important;gap:32px!important}
}
@media(max-width:950px){.store-header .wm-inner-audio .wm-music{margin-left:0!important}}
@media(max-width:767px){
.store-footer__main{grid-template-columns:minmax(0,1fr)!important;gap:10px!important}
.store-footer__contact{grid-column:1!important;grid-row:3!important}
.store-footer__column h2,.store-footer__contact h2{font-size:16px!important}
 .wm-opening{margin:53px auto 6px;aspect-ratio:2.95}
 .wm-horizon,.wm-horizon:before{clip-path:polygon(6% 0,100% 0,100% 100%,0 100%,0 18%);border-radius:0 8cqw 8cqw 8cqw}
 .wm-figure{width:43%;left:4%}.wm-back{width:42%;left:-1%}.wm-back+.wm-figure{width:35%;left:16%;bottom:0}
 .wm-opening h2{font-size:11.4cqw;right:5%}.wm-opening h2 span{font-size:5.05cqw}
 .wm-opening-all h2 span{font-size:8cqw}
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
.wm-opening-games[data-first=xbox]+.store-page-slot .store-products-grid>.store-product-card:has(:is([data-companion-id="88"],[data-companion-id="89"],[data-companion-id="90"],[data-companion-id="91"])),
.wm-opening-games[data-first=steam]+.store-page-slot .store-products-grid>.store-product-card:has(:is([data-companion-id="92"],[data-companion-id="93"],[data-companion-id="94"],[data-companion-id="95"])){order:-1!important}
.wm-opening-games+.store-page-slot .store-section-heading:has(+.store-products-grid--view-all){margin-top:-53px!important;pointer-events:none}
.wm-opening-games+.store-page-slot .store-section-heading>a{pointer-events:auto!important}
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
`;var A=WAMD_ASSETS,yt=V.map(([t,e,a,o])=>({title:t,keywords:e,url:a,larmId:o})),N=document.documentElement,et=document.getElementById("wm-top")?.hasAttribute("data-preview"),T=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(C(()=>decodeURIComponent(location.pathname))()||location.pathname),rt=et?"https://xn--1gb3ai.com":"",C=t=>(...e)=>{try{return t(...e)}catch{}},w,u,E=!1,U=!1,K,F,G,D,st,P,Z=0,tt=0,z,it="wamd.music.muted";function Q(){if(!(!u||!F?.isConnected||E||document.hidden||T())){if(!u.paused){Y();return}u.volume=0,u.play().then(()=>{if(E||!F?.isConnected||document.hidden||T())return j();U=!0,Y(),clearInterval(K),K=setInterval(()=>{u.volume=Math.min(.35,u.volume+.025),u.volume>=.35&&clearInterval(K)},60)}).catch(Y)}}function j(){clearInterval(K),u?.pause(),Y()}function Y(){let t=!!u&&!u.paused&&!E;F?.setAttribute("title",t?"كتم الموسيقى":"تشغيل الموسيقى"),F?.setAttribute("aria-pressed",String(t))}function _t(t,e){if(F=t.querySelector(".wm-music"),!u){E=C(()=>localStorage.getItem(it))()==="yes",u=new Audio,u.preload="none",u.loop=!0,u.src=A+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?j():U&&Q()),window.addEventListener("pagehide",()=>{!T()&&U&&!E&&C(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),u.currentTime])))(),j()});let a=C(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(a)&&Date.now()-a[0]<3e4&&!E&&C(()=>{u.currentTime=a[1]})(),C(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",r=>{r.key===it&&!T()&&(E=r.newValue==="yes",E&&j())}),window.addEventListener("pageshow",()=>U&&Q());let o=r=>{!T()&&u.paused&&!E&&!r.target.closest?.(".wm-music")&&Q()};for(let r of["click","keydown"])document.addEventListener(r,o,!0)}Y(),U&&Q(),F.addEventListener("click",()=>{E=!u.paused&&!E,C(()=>localStorage.setItem(it,E?"yes":"no"))(),E?j():Q()},{signal:e})}function Nt(t,e){let a=matchMedia("(prefers-reduced-motion: reduce)"),o=t.querySelector(".wm-screen"),r="https://www.youtube-nocookie.com",n="QdBZY2fkU-0",i,c,l=!1,d=!1,s=!1,m=null,p=0,h=-1,f=!1,x=!1,v=()=>d&&!document.hidden&&!a.matches&&!e.aborted,g=(k,I=[])=>i?.contentWindow?.postMessage(JSON.stringify(k?{event:"command",func:k,args:I,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),r),L=()=>{t.classList.remove("wm-playing"),m=null,p=0};function y(){L(),clearInterval(c),i?.remove(),i=null,s=!1,h=-1,f=!1}function M(){if(a.matches||e.aborted||x)return y();l&&!i&&!document.hidden&&(i=document.createElement("iframe"),i.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",i.tabIndex=-1,i.id="wm-trailer",i.allow="autoplay; encrypted-media; picture-in-picture",i.referrerPolicy="strict-origin-when-cross-origin",i.src=r+"/embed/"+n+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(v()?1:0)+"&controls=0&loop=1&playlist="+n+"&origin="+encodeURIComponent(location.origin),i.addEventListener("load",()=>{let k=0;clearInterval(c),c=setInterval(()=>{if(s||++k>60)return clearInterval(c);g()},200)},{signal:e}),o.append(i)),v()||L(),s&&(g("mute"),g(v()?"playVideo":"pauseVideo"))}window.addEventListener("message",C(k=>{if(k.origin!==r||!i||k.source!==i.contentWindow)return;let{event:I,info:$}=JSON.parse(k.data);if(I==="onReady"){s=!0,g("addEventListener",["onError"]),M();return}if(I==="onError"){x=!0,y();return}if(!(I!=="infoDelivery"&&I!=="initialDelivery")){if($.muted!=null&&(f=$.muted),f||g("mute"),$.playerState!=null&&(h=$.playerState),!v()&&h===1&&g("pauseVideo"),!v()||!f||h!==1){L();return}if(typeof $.currentTime=="number"){if(m!==null){let W=$.currentTime-m;W>0&&W<1.5&&(p+=W),p>=3&&t.classList.add("wm-playing")}m=$.currentTime}}}),{signal:e});let _;function H(){_=0;let{top:k,bottom:I,height:$}=t.getBoundingClientRect(),W=k<innerHeight+230&&I>-230,mt=k<innerHeight-$*.06&&I>$*.06;(W!==l||mt!==d)&&(l=W,d=mt,M())}function b(){_||(_=setTimeout(H,80))}for(let k of["scroll","resize","pageshow","load"])window.addEventListener(k,b,{signal:e,passive:!0});let ct=setInterval(()=>{document.hidden||b()},750),lt=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(ct),b()},{rootMargin:"230px 0px"});lt?.observe(t),b(),document.addEventListener("visibilitychange",()=>{b(),M()},{signal:e}),a.addEventListener("change",M,{signal:e}),e.addEventListener("abort",()=>{clearInterval(ct),clearTimeout(_),lt?.disconnect(),y()})}function jt(t,e){let a=t.querySelector("dialog"),o=a.querySelector("strong"),r=a.querySelector(".wm-body");a.querySelector("button").onclick=()=>a.close(),a.onclick=i=>{(i.target===a||i.target.closest("a"))&&a.close()};let n=(i,c,l)=>{let d=document.createElement("a");d.href=l;let s=document.createElement("bdi");s.textContent=c,d.append(s),d.insertAdjacentHTML("beforeend",S("arrow")),i.append(d)};for(let i of t.querySelectorAll("[data-open]"))i.addEventListener("click",()=>{if(!et&&i.dataset.open==="search"){let c=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(c&&!c.disabled){c.click();return}}if(r.replaceChildren(),i.dataset.open==="menu"){o.textContent="القائمة",n(r,"الأقسام","#wm-categories"),n(r,"مختارات ومض","#wm-picks");for(let[c,l,d,s]of at)n(r,l+" "+d,rt+"/category/"+s+(["xbox","steam"].includes(c)?"#"+c:""));n(r,"كل المنتجات",rt+"/catalog"),n(r,"تواصل معنا",J),a.showModal()}else{o.textContent="البحث";let c=document.createElement("input"),l=document.createElement("div");c.type="search",c.placeholder="ابحث عن منتج",c.setAttribute("aria-label",c.placeholder),r.append(c,l);let d=m=>m.toLowerCase().replace(/[أإآ]/g,"ا").trim(),s=()=>{let m=d(c.value);l.replaceChildren();for(let p of yt.filter(h=>d(h.title+" "+h.keywords).includes(m)))n(l,p.title,rt+p.url);l.children.length||(l.textContent="لا توجد نتائج")};c.oninput=s,s(),a.showModal(),c.focus()}},{signal:e});t.addEventListener("click",i=>{let c=i.target.closest('a[href^="#wm-"]');c&&(i.preventDefault(),a.close(),document.querySelector(c.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:e})}function Dt(t,e){for(let a of t.querySelectorAll("[data-wm-id]")){let o=e.find(c=>Number(c.id)===+a.dataset.wmId);if(!o||o.is_active===0||o.status&&o.status!=="active"||typeof o.price!="number"||!Number.isFinite(o.price)||o.price<0||typeof o.unlimitedStock!="boolean"||!o.unlimitedStock&&!Number.isFinite(o.stock))continue;let r=a.querySelector(".wm-value"),n=document.createElement("strong"),i=document.createElement("span");n.textContent=Number(o.price).toLocaleString("ar-SA",{maximumFractionDigits:2})+" ر.س",i.textContent=o.soldOut||!o.unlimitedStock&&Number(o.stock)<=0?"نفد المخزون":"متوفر",i.textContent==="نفد المخزون"&&(i.className="wm-out"),r.replaceChildren(n,i),typeof o.slug=="string"&&o.slug&&!/[/?#\\]/.test(o.slug)&&(a.href="/p/"+encodeURIComponent(o.slug)),o.id==89&&(t.querySelector(".wm-film-line").href=a.href)}}function Ft(t,e){let a=!1,o=!1,r=0,n;async function i(){if(a||o||e.aborted||T())return;a=!0;let c=new AbortController,l=()=>c.abort(),d=setTimeout(l,18e3);e.addEventListener("abort",l,{once:!0});try{let s=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:c.signal});if(!s.ok)return;let m=await s.json();if(e.aborted||T()||m.ok===!1||!Array.isArray(m.products))return;Dt(t,m.products),o=!t.querySelector(".wm-value:empty")}catch{}finally{a=!1,clearTimeout(d),e.removeEventListener("abort",l),!e.aborted&&!o&&!document.hidden&&++r<3&&(n=setTimeout(i,r*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!o&&(clearTimeout(n),r=0,i())},{signal:e}),e.addEventListener("abort",()=>clearTimeout(n)),i()}function kt(t,e){let a=t.querySelector(".wm-cast img"),o=()=>t.style.setProperty("--wm-mask",'url("'+(a.currentSrc||a.src)+'")');a.addEventListener("load",o,{signal:e}),o(),jt(t,e),_t(t,e),Nt(t.querySelector(".wm-film"),e)}function Ht(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function X(){D?.abort(),D=null,st=null,F=null,N.classList.remove("wm-active")}function Rt(){document.hidden||Z++,tt=Date.now()+750,X(),j(),!document.hidden&&Z<3&&setTimeout(C(St),800)}function Wt(t){let e=D=new AbortController,a=e.signal;st=t;let o=document.createElement("div");o.id="wm-top",o.dir="rtl",o.className="wm",o.hidden=!0,a.addEventListener("abort",()=>o.remove());try{if(t.before(o),getComputedStyle(o).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");o.innerHTML=gt(A,yt),o.addEventListener("error",c=>{let l=c.target;l.tagName!=="IMG"||l.dataset.fallback||(l.dataset.fallback="1",l.closest(".wm-cast")?(l.parentElement.querySelector("source")?.remove(),l.src=A+"wordmark.svg"):l.style.opacity="0")},{capture:!0,signal:a}),kt(o,a),o.hidden=!1,N.classList.add("wm-active"),Ft(o,a);let r=o.querySelector(".wm-count"),n=()=>{let c=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";r.textContent!==c&&(r.textContent=c),r.hidden=!c},i=new MutationObserver(n);i.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),n(),a.addEventListener("abort",()=>i.disconnect())}catch{D===e&&Rt()}}function Ot(t){if(z?.isConnected)return;let e=t.querySelector(".store-header__main");e&&(z=document.createElement("div"),z.className="wm wm-inner-audio",z.innerHTML='<div class="wm-tools">'+ot+"</div>",e.append(z),_t(z,new AbortController().signal))}function nt(){z&&(z.remove(),z=null,F=null)}function xt(){w?.remove(),w=null,N.classList.remove("wm-away","wm-gallery")}function vt(){let t=location.hash==="#xbox"?"xbox":location.hash==="#steam"?"steam":"";w.dataset.first=t;for(let e of w.querySelectorAll(".wm-platform a"))e.setAttribute("aria-current",String(e.hash==="#"+t))}function Vt(t){let e=location.pathname;N.classList.toggle("wm-away",e!=="/");let a=e.startsWith("/category/")?C(()=>decodeURIComponent(e.split("/")[2]))():e==="/catalog"&&!new URLSearchParams(location.search).has("q")?"catalog":"",o=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب","إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]],["catalog",["all","كل","المنتجات",2,7]]]).get(a),r=o&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(w&&(!r||w.nextElementSibling!==r||w.dataset.key!==a)&&(w.remove(),w=null),N.classList.toggle("wm-gallery",!!r),w&&a==="الألعاب"&&vt(),!r||w)return;let[n,i,c,l,d]=o,s=(p,h="")=>'<picture class="wm-figure '+h+'"><source media="(max-width:700px)" srcset="'+A+p+'320.avif"><img src="'+A+p+'576.avif" alt=""></picture>',m=n==="games"?s("steam","wm-back")+s("xbox"):n==="all"?s("films","wm-back")+s("ai"):s(n);w=document.createElement("section"),w.className="wm-opening wm-opening-"+n,w.dataset.key=a,w.innerHTML='<div class="wm-horizon"></div>'+m+"<h2>"+i+"<span>"+c+'</span></h2><img class="wm-chip" src="'+A+"s"+l+'.avif" alt=""><img class="wm-slice" src="'+A+"s"+d+'.avif" alt="">',n==="games"&&w.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="عرض المنصة أولاً"><a href="#xbox">إكس بوكس</a><a href="#steam">ستيم</a></nav>'),r.before(w),n==="games"&&vt()}function St(t){if(et)return;let e=location.pathname+location.search,a=G===void 0;if(e!==G&&(G=e,Z=0,tt=0),T()){B(),O(),xt(),D&&X(),nt(),u&&!u.paused&&j(),P?.remove(),N.classList.remove("wm-inner");return}pt(t,a);let o=document.querySelector("#app .store-shell[data-market-front]");if(!o){O(),xt(),X(),nt(),j(),N.classList.remove("wm-inner");return}P?.isConnected||(P=document.createElement("style"),P.textContent=bt+wt.replaceAll("@ASSETS@",A)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(n=>"--wa-"+n+':url("'+A+n+'.avif")').join(";")+';--wa-word:url("'+A+'wordmark.svg")}',document.head.append(P)),N.classList.add("wm-inner"),Vt(o),ft(),location.pathname!=="/"?ht(o):O();let r=Ht();D&&(r!==st||!document.getElementById("wm-top"))&&X(),location.pathname!=="/"&&getComputedStyle(N).getPropertyValue("--wm-theme").trim()==="1"?Ot(o):nt(),r&&!D&&Z<3&&Date.now()>=tt&&Wt(r),location.pathname==="/"&&!D&&u&&!u.paused&&j()}if(!window.__wamdFlash&&!T())if(window.__wamdFlash=!0,et)kt(document.getElementById("wm-top"),new AbortController().signal);else{let t=C(St),e=new MutationObserver(a=>{G===location.pathname+location.search&&(T()||a.every(o=>o.type==="characterData"&&!o.target.parentElement?.closest(".store-product-card__title,.store-product-page__info-col,.cart-line,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),e.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled"]});for(let a of["popstate","pageshow","load","hashchange"])window.addEventListener(a,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!T()&&(Z=0,tt=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{G!==location.pathname+location.search&&t()},500),t()}})();
})();
