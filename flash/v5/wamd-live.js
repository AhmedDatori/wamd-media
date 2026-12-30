(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var U=[["Netflix","نتفلكس نتفليكس","/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",83],["شاهد VIP","Shahid في اي بي","/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",84],["Disney+","ديزني بلس","/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",85],["Prime Video","برايم فيديو امازون","/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",86],["OSN+","او اس ان بلس","/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",87],["EA SPORTS FC 27","فيفا اف سي","/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",88],["Grand Theft Auto VI","GTA 6 قراند جراند","/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",89],["Call of Duty Modern Warfare 4","COD MW4 كول اوف ديوتي كود مودرن وورفير","/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",90],["Forza Horizon 6","فورزا هورايزن","/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",91],["ARC Raiders","ارك رايدرز","/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",92],["Split Fiction","سبلت فيكشن","/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",93],["Resident Evil Requiem","ريزدنت ايفل ريكويم","/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",94],["Hollow Knight Silksong","هولو نايت سيلكسونغ","/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",95],["ChatGPT Plus","شات جي بي تي تشات جي بي تي شاتجبت OpenAI","/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",96],["Google Gemini","جيمناي جمني جيميني قوقل جوجل","/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",97]];var kt=".store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.cart-line__title,.related-products__card>div>a,.store-page-slot nav:has(+.store-product-page__grid)>span:last-child,.cart-upsell h3";function ct(t){let a=t.textContent.trim(),e=a.split(/\s+—\s+/u);if(e.length===2&&/^[\p{L}\p{N}]/u.test(e[0])&&/[A-Za-z0-9]/.test(e[0])&&/^\p{Script=Arabic}/u.test(e[1])&&!/[\r\n\u202a-\u202e\u2066-\u2069]|\s[-–]\s/u.test(a)&&!t.querySelector("button,input,svg,img")){let[r,n]=e;t.dataset.wmName!==r&&(t.dataset.wmName=r),t.dataset.wmDetail!==n&&(t.dataset.wmDetail=n)}else t.hasAttribute("data-wm-name")&&(delete t.dataset.wmName,delete t.dataset.wmDetail)}function lt(){for(let t of document.querySelectorAll(".store-search-result__content strong"))ct(t)}var j;function N(){j?.abort(),j=null}function St(t,a,e){if(j?.target===a&&j.second===e&&j.bar.isConnected){j.update();return}N();let o=j=new AbortController,{signal:r}=o,n=document.createElement("aside");n.className="wm-return",n.dir="rtl",n.hidden=!0,n.innerHTML='<div><bdi></bdi><strong></strong></div><button type="button">خيارات الشراء</button>';let i=n.querySelector("bdi"),c=n.querySelector("strong"),l=a.closest(".service-request-actions,.market-buy__actions")||a,p=t.closest(".store-shell")?.querySelector(".store-header"),s;function m(){s=0;let f=a.getBoundingClientRect(),S=e?.isConnected?e.getBoundingClientRect():f,y=Math.min(f.top,S.height?S.top:f.top),g=Math.max(f.bottom,S.bottom),q=document.querySelector(".market-buy-dock,.aj-pd-bar"),C=!f.height||!!(q?.getClientRects().length&&getComputedStyle(q).position==="fixed")||!c.textContent||!i.textContent||g>(p?.getBoundingClientRect().bottom||0)&&y<innerHeight;n.hidden!==C&&(n.hidden=C)}function u(){s||(s=requestAnimationFrame(m))}o.target=a,o.second=e,o.bar=n,o.update=()=>{let f=t.querySelector("h1"),S=t.querySelector(".service-price-row .riyal-amount,.service-price-row .gulf-price,.riyal-amount"),y=f?.dataset.wmName||f?.textContent.trim()||"",g=S?.textContent.trim()||"",q=g&&/[0-9٠-٩]/.test(g)?g+(/[ر﷼]|SAR/.test(g)?"":" ر.س"):"",C=y.endsWith("+")?y+"‎":y;i.textContent!==C&&(i.textContent=C),c.textContent!==q&&(c.textContent=q),u()},n.querySelector("button").onclick=()=>{a.isConnected&&(l.scrollIntoView({block:"center",behavior:"instant"}),a.focus({preventScroll:!0}),m())};let h=new ResizeObserver(u);h.observe(t),h.observe(l),h.observe(document.body);for(let f of["scroll","resize","pageshow"])window.addEventListener(f,u,{passive:!0,signal:r});r.addEventListener("abort",()=>{h.disconnect(),cancelAnimationFrame(s),n.remove()}),document.body.append(n),o.update()}function mt(t){for(let r of t.querySelectorAll(kt))ct(r);let a=t.querySelector(".store-product-page__info-col"),e,o;if(a)for(let r of a.querySelectorAll("button,a[role=button]")){let n=r.textContent.replace(/[\u200e\u200f]/g,"").trim().replace(/\s+/g," "),i=/^شراء (الآن|الان|سريع)$/.test(n)?"buy":/^أضف (إلى |الى |ل)(العربة|السلة|لعربة|لسلة)$/.test(n)?"cart":"";i!==r.dataset.wmAction&&(i?r.dataset.wmAction=i:r.dataset.wmAction&&delete r.dataset.wmAction),!(!i||!r.getClientRects().length||r.matches(":disabled,[aria-disabled=true]"))&&(i==="cart"?e=r:o=r)}(e||o)&&matchMedia("(max-width:767px)").matches?St(a,e||o,o):N()}var X;function pt(t,a){X?.();let e=location.pathname;if(!e.startsWith("/category/")||t?.type==="popstate"||t?.navigationType==="traverse"||t?.persisted||a&&performance.getEntriesByType("navigation")[0]?.type==="back_forward")return;let o=new AbortController,{signal:r}=o,n=()=>{o.abort(),clearTimeout(p),cancelAnimationFrame(l),X=null},i=performance.now()+2500;function c(){if(location.pathname!==e||performance.now()>=i)return n();window.scrollY>0&&window.scrollTo({top:0,behavior:"instant"})}let l=requestAnimationFrame(c),p=setTimeout(n,2500);X=n;for(let s of["wheel","touchstart","touchmove","pointerdown","mousedown","keydown","pagehide","popstate","hashchange"])window.addEventListener(s,n,{signal:r,capture:!0,passive:!0});window.addEventListener("scroll",c,{signal:r,passive:!0})}var tt=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],Et=[83,89,96,95,88,85,92,97],$t={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},x=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${$t[t]}"/></svg>`,G="https://wa.me/966543788610";function dt(t,a,e=""){let o=s=>t+s,r=`<img width="88" height="60" src="${o("wordmark.svg")}" alt="ومض">`,n=(s,m)=>`<img class="wm-shard wm-${m}" src="${o("s"+s+".avif")}" alt="" width="192" height="192">`,i=(s,m,u,h="",f=!0)=>`<picture class="${u}"><source media="(max-width:650px)" srcset="${t+s}.avif"><img src="${t+m}.avif" alt="${h}" ${f?'loading="lazy"':'fetchpriority="high"'}>${u==="wm-cast"?"<i></i>":""}</picture>`,c=tt.map(([s,m,u,h,f,S])=>`<a class="wm-card wm-${s}" href="${e}/category/${h}${s==="steam"||s==="xbox"?"#"+s:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${i(s+"320",s+"576","wm-subject","",!1)}${n(f,"red")}${n(S,"metal")}
 <span class="wm-copy"><b>${m}</b><span>${u}</span></span>
 <span class="wm-shop">تسوّق الآن ${x("cart")}</span></a>`).join(""),l=Et.map(s=>{let m=a.find(u=>u.larmId===s);return`<a class="wm-product" href="${e+m.url}" data-wm-id="${s}">${i(s+"-400",s+"-640","wm-cover")}<span class="wm-caption"><bdi lang="en" dir="ltr">${s===89?"Grand Theft Auto&nbsp;VI":m.title}</bdi>${x("arrow")}</span><span class="wm-value"></span></a>`}).join(""),p=(s,m)=>`<h2 class="wm-title"><small>${s}</small><strong>${m}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${x("menu")}</button><button aria-label="البحث" data-open="search">${x("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${r}</a>
 <div><a aria-label="السلة" href="${e}/cart">${x("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${e}/orders">${x("user")}</a>
 <button class="wm-music" aria-pressed="false" aria-label="تشغيل الموسيقى"><span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><b>الموسيقى</b></button></div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 ${i("scene-m","scene","wm-scene","",!1)}
 <div class="wm-stage">
 ${n(1,"one")}${n(5,"two")}${n(7,"three")}${n(8,"four")}
 <h1 class="wm-sign">${i("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل عوالمك في ومضة</p><a href="#wm-categories">تسوّق الآن ${x("arrow")}</a></div>
 </div></section>
 <section class="wm-rooms wm-wrap" id="wm-categories">${p("تصفّح","الأقسام")}<div class="wm-grid">${c}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${i("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${n(4,"near")}${n(7,"far")}
 <a class="wm-film-line" href="${e+a.find(s=>s.larmId===89).url}">إلى شوارع فايس سيتي ${x("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${p("مختارات","ومض")}<div class="wm-list">${l}</div>
 <a class="wm-more" href="${e}/catalog">كل المنتجات ${x("arrow")}</a></section>
 <a class="wm-support wm-wrap" href="${G}">${i("support-phone","support","wm-ad","دعمك علينا، راسلنا على واتساب")}</a>
 </main>
 <footer class="wm-end wm-wrap"><a href="#wm-top">${r}</a><nav><a href="#wm-categories">الأقسام</a><a href="#wm-picks">مختارات ومض</a><a href="${e}/orders">طلباتي</a><a href="${G}">تواصل معنا</a></nav><a href="#wm-top" class="wm-up" aria-label="العودة للأعلى">${x("up")}</a></footer>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${x("close")}</button></div><div class="wm-body"></div></dialog>`}var ut=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var ft=`@layer studio{@scope (html.wm-inner){/* Opening */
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
.store-header__main .wm-inner-audio .wm-music span{color:#ff2a1d!important}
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
.store-header .wm-inner-audio .wm-music i{width:2.5px!important;min-width:0!important}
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
`;var $=WAMD_ASSETS,gt=U.map(([t,a,e,o])=>({title:t,keywords:a,url:e,larmId:o})),T=document.documentElement,K=document.getElementById("wm-top")?.hasAttribute("data-preview"),k=()=>/(?:^|\/)(?:checkout|pay|payments?|(?:pay|checkout|payment|account|login|auth|sign-in)[-_][\w-]+|invoice|gift|newsletter|account|my-account|wallet|bank-transfer|customer-wallet|success|dashboard|admin-home|admin|orders?|my-orders|auth|oauth|login|log-in|sign[-_]?in|sign[-_]?up|register|registration|profile|user|customer|verify|otp|forgot-password|reset-password|logout)(?:\/|$)/i.test(_(()=>decodeURIComponent(location.pathname))()||location.pathname),et=K?"https://xn--1gb3ai.com":"",_=t=>(...a)=>{try{return t(...a)}catch{}},w,d,v=!1,Z=!1,J,I,W,z,rt,F,V=0,Y=0,A,ot="wamd.music.muted";function O(){if(!(!d||!I?.isConnected||v||document.hidden||k())){if(!d.paused){H();return}d.volume=0,d.play().then(()=>{if(v||!I?.isConnected||document.hidden||k())return M();Z=!0,H(),clearInterval(J),J=setInterval(()=>{d.volume=Math.min(.35,d.volume+.025),d.volume>=.35&&clearInterval(J)},60)}).catch(H)}}function M(){clearInterval(J),d?.pause(),H()}function H(){let t=!!d&&!d.paused&&!v;I?.setAttribute("aria-label",t?"كتم الموسيقى":"تشغيل الموسيقى"),I?.setAttribute("aria-pressed",String(t))}function bt(t,a){if(I=t.querySelector(".wm-music"),!d){v=_(()=>localStorage.getItem(ot))()==="yes",d=new Audio,d.preload="none",d.loop=!0,d.src=$+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?M():Z&&O()),window.addEventListener("pagehide",()=>{!k()&&Z&&!v&&_(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),d.currentTime])))(),M()});let e=_(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(e)&&Date.now()-e[0]<3e4&&!v&&_(()=>{d.currentTime=e[1]})(),_(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",r=>{r.key===ot&&!k()&&(v=r.newValue==="yes",v&&M())}),window.addEventListener("pageshow",()=>Z&&O());let o=r=>{!k()&&d.paused&&!v&&!r.target.closest?.(".wm-music")&&O()};for(let r of["click","keydown"])document.addEventListener(r,o,!0)}H(),O(),I.addEventListener("click",()=>{v=!d.paused&&!v,_(()=>localStorage.setItem(ot,v?"yes":"no"))(),v?M():O()},{signal:a})}function Lt(t,a){let e=matchMedia("(prefers-reduced-motion: reduce)"),o=t.querySelector(".wm-screen"),r="https://www.youtube-nocookie.com",n="QdBZY2fkU-0",i,c,l=!1,p=!1,s=!1,m=null,u=0,h=-1,f=!1,S=!1,y=()=>p&&!document.hidden&&!e.matches&&!a.aborted,g=(b,L=[])=>i?.contentWindow?.postMessage(JSON.stringify(b?{event:"command",func:b,args:L,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),r),q=()=>{t.classList.remove("wm-playing"),m=null,u=0};function C(){q(),clearInterval(c),i?.remove(),i=null,s=!1,h=-1,f=!1}function B(){if(e.matches||a.aborted||S)return C();l&&!i&&!document.hidden&&(i=document.createElement("iframe"),i.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",i.tabIndex=-1,i.id="wm-trailer",i.allow="autoplay; encrypted-media; picture-in-picture",i.referrerPolicy="strict-origin-when-cross-origin",i.src=r+"/embed/"+n+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(y()?1:0)+"&controls=0&loop=1&playlist="+n+"&origin="+encodeURIComponent(location.origin),i.addEventListener("load",()=>{let b=0;clearInterval(c),c=setInterval(()=>{if(s||++b>60)return clearInterval(c);g()},200)},{signal:a}),o.append(i)),y()||q(),s&&(g("mute"),g(y()?"playVideo":"pauseVideo"))}window.addEventListener("message",_(b=>{if(b.origin!==r||!i||b.source!==i.contentWindow)return;let{event:L,info:E}=JSON.parse(b.data);if(L==="onReady"){s=!0,g("addEventListener",["onError"]),B();return}if(L==="onError"){S=!0,C();return}if(!(L!=="infoDelivery"&&L!=="initialDelivery")){if(E.muted!=null&&(f=E.muted),f||g("mute"),E.playerState!=null&&(h=E.playerState),!y()&&h===1&&g("pauseVideo"),!y()||!f||h!==1){q();return}if(typeof E.currentTime=="number"){if(m!==null){let D=E.currentTime-m;D>0&&D<1.5&&(u+=D),u>=3&&t.classList.add("wm-playing")}m=E.currentTime}}}),{signal:a});let P;function yt(){P=0;let{top:b,bottom:L,height:E}=t.getBoundingClientRect(),D=b<innerHeight+230&&L>-230,st=b<innerHeight-E*.06&&L>E*.06;(D!==l||st!==p)&&(l=D,p=st,B())}function R(){P||(P=setTimeout(yt,80))}for(let b of["scroll","resize","pageshow","load"])window.addEventListener(b,R,{signal:a,passive:!0});let it=setInterval(()=>{document.hidden||R()},750),nt=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(it),R()},{rootMargin:"230px 0px"});nt?.observe(t),R(),document.addEventListener("visibilitychange",()=>{R(),B()},{signal:a}),e.addEventListener("change",B,{signal:a}),a.addEventListener("abort",()=>{clearInterval(it),clearTimeout(P),nt?.disconnect(),C()})}function At(t,a){let e=t.querySelector("dialog"),o=e.querySelector("strong"),r=e.querySelector(".wm-body");e.querySelector("button").onclick=()=>e.close(),e.onclick=i=>{(i.target===e||i.target.closest("a"))&&e.close()};let n=(i,c,l)=>{let p=document.createElement("a");p.href=l;let s=document.createElement("bdi");s.textContent=c,p.append(s),p.insertAdjacentHTML("beforeend",x("arrow")),i.append(p)};for(let i of t.querySelectorAll("[data-open]"))i.addEventListener("click",()=>{if(!K&&i.dataset.open==="search"){let c=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(c&&!c.disabled){c.click();return}}if(r.replaceChildren(),i.dataset.open==="menu"){o.textContent="القائمة",n(r,"الأقسام","#wm-categories"),n(r,"مختارات ومض","#wm-picks");for(let[c,l,p,s]of tt)n(r,l+" "+p,et+"/category/"+s+(["xbox","steam"].includes(c)?"#"+c:""));n(r,"كل المنتجات",et+"/catalog"),n(r,"تواصل معنا",G),e.showModal()}else{o.textContent="البحث";let c=document.createElement("input"),l=document.createElement("div");c.type="search",c.placeholder="ابحث عن منتج",c.setAttribute("aria-label",c.placeholder),r.append(c,l);let p=m=>m.toLowerCase().replace(/[أإآ]/g,"ا").trim(),s=()=>{let m=p(c.value);l.replaceChildren();for(let u of gt.filter(h=>p(h.title+" "+h.keywords).includes(m)))n(l,u.title,et+u.url);l.children.length||(l.textContent="لا توجد نتائج")};c.oninput=s,s(),e.showModal(),c.focus()}},{signal:a});t.addEventListener("click",i=>{let c=i.target.closest('a[href^="#wm-"]');c&&(i.preventDefault(),e.close(),document.querySelector(c.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:a})}function Tt(t,a){for(let e of t.querySelectorAll("[data-wm-id]")){let o=a.find(c=>Number(c.id)===+e.dataset.wmId);if(!o||o.is_active===0||o.status&&o.status!=="active"||typeof o.price!="number"||!Number.isFinite(o.price)||o.price<0||typeof o.unlimitedStock!="boolean"||!o.unlimitedStock&&!Number.isFinite(o.stock))continue;let r=e.querySelector(".wm-value"),n=document.createElement("strong"),i=document.createElement("span");n.textContent=Number(o.price).toLocaleString("ar-SA",{maximumFractionDigits:2})+" ر.س",i.textContent=o.soldOut||!o.unlimitedStock&&Number(o.stock)<=0?"نفد المخزون":"متوفر",i.textContent==="نفد المخزون"&&(i.className="wm-out"),r.replaceChildren(n,i),typeof o.slug=="string"&&o.slug&&!/[/?#\\]/.test(o.slug)&&(e.href="/p/"+encodeURIComponent(o.slug)),o.id==89&&(t.querySelector(".wm-film-line").href=e.href)}}function Mt(t,a){let e=!1,o=!1,r=0,n;async function i(){if(e||o||a.aborted||k())return;e=!0;let c=new AbortController,l=()=>c.abort(),p=setTimeout(l,18e3);a.addEventListener("abort",l,{once:!0});try{let s=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:c.signal});if(!s.ok)return;let m=await s.json();if(a.aborted||k()||m.ok===!1||!Array.isArray(m.products))return;Tt(t,m.products),o=!t.querySelector(".wm-value:empty")}catch{}finally{e=!1,clearTimeout(p),a.removeEventListener("abort",l),!a.aborted&&!o&&!document.hidden&&++r<3&&(n=setTimeout(i,r*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!o&&(clearTimeout(n),r=0,i())},{signal:a}),a.addEventListener("abort",()=>clearTimeout(n)),i()}function xt(t,a){let e=t.querySelector(".wm-cast img"),o=()=>t.style.setProperty("--wm-mask",'url("'+(e.currentSrc||e.src)+'")');e.addEventListener("load",o,{signal:a}),o(),At(t,a),bt(t,a),Lt(t.querySelector(".wm-film"),a)}function zt(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function Q(){z?.abort(),z=null,rt=null,I=null,T.classList.remove("wm-active")}function It(){document.hidden||V++,Y=Date.now()+750,Q(),M(),!document.hidden&&V<3&&setTimeout(_(vt),800)}function jt(t){let a=z=new AbortController,e=a.signal;rt=t;let o=document.createElement("div");o.id="wm-top",o.dir="rtl",o.className="wm",o.hidden=!0,e.addEventListener("abort",()=>o.remove());try{if(t.before(o),getComputedStyle(o).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");o.innerHTML=dt($,gt),o.addEventListener("error",c=>{let l=c.target;l.tagName!=="IMG"||l.dataset.fallback||(l.dataset.fallback="1",l.closest(".wm-cast")?(l.parentElement.querySelector("source")?.remove(),l.src=$+"wordmark.svg"):l.style.opacity="0")},{capture:!0,signal:e}),xt(o,e),o.hidden=!1,T.classList.add("wm-active"),Mt(o,e);let r=o.querySelector(".wm-count"),n=()=>{let c=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";r.textContent!==c&&(r.textContent=c),r.hidden=!c},i=new MutationObserver(n);i.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),n(),e.addEventListener("abort",()=>i.disconnect())}catch{z===a&&It()}}function Dt(t){if(A?.isConnected)return;let a=t.querySelector(".store-header__main");a&&(A=document.createElement("div"),A.className="wm wm-inner-audio",A.innerHTML='<div class="wm-tools"><button class="wm-music" aria-pressed="false" aria-label="تشغيل الموسيقى"><span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><b>الموسيقى</b></button></div>',a.append(A),bt(A,new AbortController().signal))}function at(){A&&(A.remove(),A=null,I=null)}function ht(){w?.remove(),w=null,T.classList.remove("wm-away","wm-gallery")}function wt(){let t=location.hash==="#xbox"?"xbox":location.hash==="#steam"?"steam":"";w.dataset.first=t;for(let a of w.querySelectorAll(".wm-platform a"))a.setAttribute("aria-current",String(a.hash==="#"+t))}function Nt(t){let a=location.pathname;T.classList.toggle("wm-away",a!=="/");let e=a.startsWith("/category/")?_(()=>decodeURIComponent(a.split("/")[2]))():a==="/catalog"&&!new URLSearchParams(location.search).has("q")?"catalog":"",o=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب","إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]],["catalog",["all","كل","المنتجات",2,7]]]).get(e),r=o&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(w&&(!r||w.nextElementSibling!==r||w.dataset.key!==e)&&(w.remove(),w=null),T.classList.toggle("wm-gallery",!!r),w&&e==="الألعاب"&&wt(),!r||w)return;let[n,i,c,l,p]=o,s=(u,h="")=>'<picture class="wm-figure '+h+'"><source media="(max-width:700px)" srcset="'+$+u+'320.avif"><img src="'+$+u+'576.avif" alt=""></picture>',m=n==="games"?s("steam","wm-back")+s("xbox"):n==="all"?s("films","wm-back")+s("ai"):s(n);w=document.createElement("section"),w.className="wm-opening wm-opening-"+n,w.dataset.key=e,w.innerHTML='<div class="wm-horizon"></div>'+m+"<h2>"+i+"<span>"+c+'</span></h2><img class="wm-chip" src="'+$+"s"+l+'.avif" alt=""><img class="wm-slice" src="'+$+"s"+p+'.avif" alt="">',n==="games"&&w.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="عرض المنصة أولاً"><a href="#xbox">إكس بوكس</a><a href="#steam">ستيم</a></nav>'),r.before(w),n==="games"&&wt()}function vt(t){if(K)return;let a=location.pathname+location.search;if(a!==W&&(W?.split("?")[0]!==location.pathname&&pt(t,W===void 0),W=a,V=0,Y=0),k()){N(),ht(),z&&Q(),at(),d&&!d.paused&&M(),F?.remove(),T.classList.remove("wm-inner");return}let e=document.querySelector("#app .store-shell[data-market-front]");if(!e){N(),ht(),Q(),at(),M(),T.classList.remove("wm-inner");return}F?.isConnected||(F=document.createElement("style"),F.textContent=ft+ut.replaceAll("@ASSETS@",$)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(r=>"--wa-"+r+':url("'+$+r+'.avif")').join(";")+';--wa-word:url("'+$+'wordmark.svg")}',document.head.append(F)),T.classList.add("wm-inner"),Nt(e),lt(),location.pathname!=="/"?mt(e):N();let o=zt();z&&(o!==rt||!document.getElementById("wm-top"))&&Q(),location.pathname!=="/"&&getComputedStyle(T).getPropertyValue("--wm-theme").trim()==="1"?Dt(e):at(),o&&!z&&V<3&&Date.now()>=Y&&jt(o),location.pathname==="/"&&!z&&d&&!d.paused&&M()}if(!window.__wamdFlash&&!k())if(window.__wamdFlash=!0,K)xt(document.getElementById("wm-top"),new AbortController().signal);else{let t=_(vt),a=new MutationObserver(e=>{W===location.pathname+location.search&&(k()||e.every(o=>o.type==="characterData"&&!o.target.parentElement?.closest(".store-product-card__title,.store-product-page__info-col,.cart-line,.related-products,.store-search-result,.store-search-result__content,.cart-upsell,nav:has(+.store-product-page__grid)")))||t()});matchMedia("(max-width:767px)").addEventListener("change",t),a.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","aria-disabled"]});for(let e of["popstate","pageshow","load","hashchange"])window.addEventListener(e,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!k()&&(V=0,Y=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{W!==location.pathname+location.search&&t()},500),t()}})();
})();
