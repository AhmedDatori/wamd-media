(()=>{const WAMD_ASSETS = new URL("./assets/",document.currentScript.src).href;
(()=>{var Q=[["films","أفلام","ومسلسلات","أفلام-ومسلسلات",4,7],["xbox","ألعاب","إكس بوكس","الألعاب",2,6],["steam","ألعاب","ستيم","الألعاب",1,8],["ai","الذكاء","الاصطناعي","الذكاء-الاصطناعي",5,7]],ht=[83,89,96,95,88,85,92,97],wt={menu:"M3 5h18M3 12h18M3 19h12",search:"M17.8 10.5a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0ZM16 16l5 5",cart:"M2 3h2l3.2 13h11.2L21 7H5.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",user:"M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21a8 7 0 0 1 16 0Z",arrow:"M21 12H3m7-7-7 7 7 7",up:"M12 21V3m-7 7 7-7 7 7",close:"M5 5l14 14M5 19 19 5",go:"M19 18V5H6m13 0L5 19"},g=t=>`<svg class="wm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${wt[t]}"/></svg>`,D="https://wa.me/966543788610";function rt(t,a,o=""){let e=i=>t+i,s=`<img width="88" height="60" src="${e("wordmark.svg")}" alt="ومض">`,m=(i,c)=>`<img class="wm-shard wm-${c}" src="${e("s"+i+".avif")}" alt="" width="192" height="192">`,r=(i,c,f,h="",I=!0)=>`<picture class="${f}"><source media="(max-width:650px)" srcset="${t+i}.avif"><img src="${t+c}.avif" alt="${h}" ${I?'loading="lazy"':'fetchpriority="high"'}>${f==="wm-cast"?"<i></i>":""}</picture>`,n=Q.map(([i,c,f,h,I,V])=>`<a class="wm-card wm-${i}" href="${o}/category/${h}${i==="steam"||i==="xbox"?"#"+i:""}">
 <span class="wm-plate"><i></i></span>
 <svg class="wm-frame" viewBox="0 0 300 382" fill="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M41 1H242Q299 1 299 58V324Q299 381 242 381H58Q1 381 1 324V41Z" stroke="url(#wm-silver)" stroke-width="1.5"/></svg>
 ${r(i+"320",i+"576","wm-subject","",!1)}${m(I,"red")}${m(V,"metal")}
 <span class="wm-copy"><b>${c}</b><span>${f}</span></span>
 <span class="wm-shop">تسوّق الآن ${g("cart")}</span></a>`).join(""),l=ht.map(i=>{let c=a.find(f=>f.larmId===i);return`<a class="wm-product" href="${o+c.url}" data-wm-id="${i}">${r(i+"-400",i+"-640","wm-cover")}<span class="wm-caption"><bdi lang="en" dir="ltr">${i===89?"Grand Theft Auto&nbsp;VI":c.title}</bdi>${g("arrow")}</span><span class="wm-value"></span></a>`}).join(""),d=(i,c)=>`<h2 class="wm-title"><small>${i}</small><strong>${c}</strong></h2>`;return`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><linearGradient id="wm-silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="#626266"/><stop offset=".45" stop-color="#fdfdfd"/><stop offset=".68" stop-color="#747478"/><stop offset="1" stop-color="#f5f5f5"/></linearGradient></defs></svg>
 <header class="wm-bar"><div class="wm-tools">
 <div><button aria-label="القائمة" data-open="menu">${g("menu")}</button><button aria-label="البحث" data-open="search">${g("search")}</button></div>
 <a href="#wm-top" class="wm-brand">${s}</a>
 <div><a aria-label="السلة" href="${o}/cart">${g("cart")}<span class="wm-count" hidden></span></a><a aria-label="حسابي وطلباتي" href="${o}/orders">${g("user")}</a>
 <button class="wm-music" aria-pressed="false" aria-label="تشغيل الموسيقى"><span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><b>الموسيقى</b></button></div></div></header>
 <main>
 <section class="wm-hero" aria-label="ومض">
 ${r("scene-m","scene","wm-scene","",!1)}
 <div class="wm-stage">
 ${m(1,"one")}${m(5,"two")}${m(7,"three")}${m(8,"four")}
 <h1 class="wm-sign">${r("crest-m","crest","wm-cast","ومض",!1)}<i class="wm-flash"></i></h1>
 <div class="wm-call"><p>كل عوالمك في ومضة</p><a href="#wm-categories">تسوّق الآن ${g("arrow")}</a></div>
 </div></section>
 <section class="wm-rooms wm-wrap" id="wm-categories">${d("تصفّح","الأقسام")}<div class="wm-grid">${n}</div></section>
 <section class="wm-film" aria-label="العرض الرسمي للعبة غراند ثفت أوتو ٦">
 <div class="wm-screen"></div>${r("miami-m","miami","wm-poster")}
 <div class="wm-vignette"></div>${m(4,"near")}${m(7,"far")}
 <a class="wm-film-line" href="${o+a.find(i=>i.larmId===89).url}">إلى شوارع فايس سيتي ${g("arrow")}</a>
 </section>
 <section class="wm-best wm-wrap" id="wm-picks">${d("مختارات","ومض")}<div class="wm-list">${l}</div>
 <a class="wm-more" href="${o}/catalog">كل المنتجات ${g("arrow")}</a></section>
 <a class="wm-support wm-wrap" href="${D}">${r("support-phone","support","wm-ad","دعمك علينا، راسلنا على واتساب")}</a>
 </main>
 <footer class="wm-end wm-wrap"><a href="#wm-top">${s}</a><nav><a href="#wm-categories">الأقسام</a><a href="#wm-picks">مختارات ومض</a><a href="${o}/orders">طلباتي</a><a href="${D}">تواصل معنا</a></nav><a href="#wm-top" class="wm-up" aria-label="العودة للأعلى">${g("up")}</a></footer>
 <dialog class="wm-pop" aria-labelledby="wm-dialog-title"><div class="wm-pop-head"><strong id="wm-dialog-title"></strong><button aria-label="إغلاق">${g("close")}</button></div><div class="wm-body"></div></dialog>`}var it=[{id:"cinema",title:"أفلام ومسلسلات",products:[{id:"netflix",title:"Netflix",keywords:"نتفلكس نتفليكس",url:"/p/حساب-netflix-اشتراك-ترفيهي-لمشاهدة-الأفلام-والمسلسلات-83",larmId:83},{id:"shahid",title:"شاهد VIP",keywords:"Shahid في اي بي",url:"/p/اشتراك-شاهد-vip-محتوى-عربي-وترفيهي-بجودة-عالية-84",larmId:84},{id:"disney",title:"Disney+",keywords:"ديزني بلس",url:"/p/اشتراك-disney-أفلام-ومسلسلات-للعائلة-85",larmId:85},{id:"prime",title:"Prime Video",keywords:"برايم فيديو امازون",url:"/p/اشتراك-prime-video-أفلام-ومسلسلات-أونلاين-86",larmId:86},{id:"osn",title:"OSN+",keywords:"او اس ان بلس",url:"/p/اشتراك-osn-أفلام-ومسلسلات-مختارة-87",larmId:87}]},{id:"games",title:"ألعاب إكس بوكس",products:[{id:"fc",title:"EA SPORTS FC 27",keywords:"فيفا اف سي",url:"/p/ea-sports-fc-27-xbox-لعبة-كرة-قدم-رقمية-88",larmId:88},{id:"gta",title:"Grand Theft Auto VI",keywords:"GTA 6 قراند جراند",url:"/p/grand-theft-auto-vi-xbox-لعبة-رقمية-لجهاز-xbox-89",larmId:89},{id:"cod",title:"Call of Duty Modern Warfare 4",keywords:"COD MW4 كول اوف ديوتي كود مودرن وورفير",url:"/p/call-of-duty-modern-warfare-4-xbox-لعبة-تصويب-رقمية-90",larmId:90},{id:"forza",title:"Forza Horizon 6",keywords:"فورزا هورايزن",url:"/p/forza-horizon-6-xbox-تجربة-سباق-رقمية-91",larmId:91}]},{id:"steam",title:"ألعاب ستيم",products:[{id:"arc",title:"ARC Raiders",keywords:"ارك رايدرز",url:"/p/arc-raiders-steam-لعبة-أكشن-رقمية-92",larmId:92},{id:"split",title:"Split Fiction",keywords:"سبلت فيكشن",url:"/p/split-fiction-steam-مغامرة-تعاونية-رقمية-93",larmId:93},{id:"requiem",title:"Resident Evil Requiem",keywords:"ريزدنت ايفل ريكويم",url:"/p/resident-evil-requiem-steam-تجربة-رعب-رقمية-94",larmId:94},{id:"silksong",title:"Hollow Knight Silksong",keywords:"هولو نايت سيلكسونغ",url:"/p/hollow-knight-silksong-steam-مغامرة-رقمية-95",larmId:95}]},{id:"ai",title:"الذكاء الاصطناعي",products:[{id:"chatgpt",title:"ChatGPT Plus",keywords:"شات جي بي تي تشات جي بي تي شاتجبت OpenAI",url:"/p/اشتراك-chatgpt-plus-أداة-ذكاء-اصطناعي-للعمل-والتعلم-96",larmId:96},{id:"gemini",title:"Google Gemini",keywords:"جيمناي جمني جيميني قوقل جوجل",url:"/p/اشتراك-google-gemini-مساعد-ذكاء-اصطناعي-للمهام-اليومية-97",larmId:97}]}];var nt=`@font-face{font-family:WmHead;font-weight:900;src:url("@ASSETS@rubik.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@ibm-plex-sans-arabic.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmLatin;font-weight:400;src:url("@ASSETS@anton.woff2") format("woff2");font-display:swap}
@font-face{font-family:WmText;font-weight:500;src:url("@ASSETS@plex-500.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:WmText;font-weight:700;src:url("@ASSETS@plex-700.woff2") format("woff2");font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
`;var st=`@layer studio{@scope (html.wm-inner){/* Opening */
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
@media(max-width:767px){.terra-toast-stack{bottom:calc(90px + env(safe-area-inset-bottom))!important}}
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
.store-product-page__info-col h1{display:block!important;text-align:center!important}
.store-product-card__title,.store-product-page__info-col h1,.cart-line h3,.store-search-result__content strong{font-weight:700!important}
.store-header .wm-inner-audio .wm-tools{margin-inline:0!important;width:auto!important}
.store-header .wm-inner-audio .wm-music{margin-left:11px!important}
.store-header .wm-inner-audio .wm-music i{width:2.5px!important;min-width:0!important}
.related-products__card>div>a{min-height:0!important;overflow-wrap:break-word!important;white-space:normal!important}
.related-products__card>a:first-child img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important}
.store-product-page__media-col:before{background:radial-gradient(ellipse 65% 65%,#0000 54%,#c4161538 74%,transparent 89%),var(--wa-scene) center/100% 100%!important;opacity:1!important}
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
 .wm-opening{margin:55px auto 4px;aspect-ratio:3}
 .wm-horizon,.wm-horizon:before{clip-path:polygon(6% 0,100% 0,100% 100%,0 100%,0 18%);border-radius:0 8cqw 8cqw 8cqw}
 .wm-figure{width:43%;left:4%}.wm-back{width:41%;left:0%}.wm-back+.wm-figure{width:33%;left:16%;bottom:0}
 .wm-opening h2{font-size:11.5cqw;right:5%}.wm-opening h2 span{font-size:4.9cqw}
 .wm-opening-all h2 span{font-size:8cqw}
 .wm-slice{bottom:81%;width:9%;left:43%}.wm-chip{width:13%;bottom:12%}

.wm-opening{aspect-ratio:2.95;margin:53px auto 6px}
.wm-opening h2{font-size:11.4cqw}
.wm-opening h2 span{font-size:5.05cqw}
.wm-back{width:42%;left:-1%}
.wm-back+.wm-figure{width:35%;left:16%}
.wm-slice{bottom:82%;left:48%;width:10%}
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
`;var _=WAMD_ASSETS,ct=it.flatMap(t=>t.products),$=document.documentElement,B=document.getElementById("wm-top")?.hasAttribute("data-preview"),x=()=>/^\/(?:checkout|pay|gift|newsletter|account|my-account|bank-transfer|customer-wallet|success|dashboard|admin-home)(?:\/|$)/i.test(location.pathname),K=B?"https://xn--1gb3ai.com":"",v=t=>(...a)=>{try{return t(...a)}catch{}},u,p,b=!1,F=!1,P,L,G,q,tt,z,O=0,U=0,S,Y="wamd.music.muted";function j(){if(!(!p||!L?.isConnected||b||document.hidden||x())){if(!p.paused){N();return}p.volume=0,p.play().then(()=>{if(b||!L?.isConnected||document.hidden||x())return E();F=!0,N(),clearInterval(P),P=setInterval(()=>{p.volume=Math.min(.35,p.volume+.025),p.volume>=.35&&clearInterval(P)},60)}).catch(N)}}function E(){clearInterval(P),p?.pause(),N()}function N(){let t=!!p&&!p.paused&&!b;L?.setAttribute("aria-label",t?"كتم الموسيقى":"تشغيل الموسيقى"),L?.setAttribute("aria-pressed",String(t))}function pt(t,a){if(L=t.querySelector(".wm-music"),!p){b=v(()=>localStorage.getItem(Y))()==="yes",p=new Audio,p.preload="none",p.loop=!0,p.src=_+"Overture.mp3",document.addEventListener("visibilitychange",()=>document.hidden?E():F&&j()),window.addEventListener("pagehide",()=>{!x()&&F&&!b&&v(()=>sessionStorage.setItem("wm.cursor",JSON.stringify([Date.now(),p.currentTime])))(),E()});let o=v(()=>JSON.parse(sessionStorage.getItem("wm.cursor")))();Array.isArray(o)&&Date.now()-o[0]<3e4&&!b&&v(()=>{p.currentTime=o[1]})(),v(()=>sessionStorage.removeItem("wm.cursor"))(),window.addEventListener("storage",s=>{s.key===Y&&!x()&&(b=s.newValue==="yes",b&&E())}),window.addEventListener("pageshow",()=>F&&j());let e=s=>{!x()&&p.paused&&!b&&!s.target.closest?.(".wm-music")&&j()};for(let s of["click","keydown"])document.addEventListener(s,e,!0)}N(),j(),L.addEventListener("click",()=>{b=!p.paused&&!b,v(()=>localStorage.setItem(Y,b?"yes":"no"))(),b?E():j()},{signal:a})}function yt(t,a){let o=matchMedia("(prefers-reduced-motion: reduce)"),e=t.querySelector(".wm-screen"),s="https://www.youtube-nocookie.com",m="QdBZY2fkU-0",r,n,l=!1,d=!1,i=!1,c=null,f=0,h=-1,I=!1,V=!1,M=()=>d&&!document.hidden&&!o.matches&&!a.aborted,T=(w,k=[])=>r?.contentWindow?.postMessage(JSON.stringify(w?{event:"command",func:w,args:k,id:"wm-trailer"}:{event:"listening",id:"wm-trailer"}),s),Z=()=>{t.classList.remove("wm-playing"),c=null,f=0};function J(){Z(),clearInterval(n),r?.remove(),r=null,i=!1,h=-1,I=!1}function H(){if(o.matches||a.aborted||V)return J();l&&!r&&!document.hidden&&(r=document.createElement("iframe"),r.title="العرض الرسمي للعبة غراند ثفت أوتو ٦",r.tabIndex=-1,r.id="wm-trailer",r.allow="autoplay; encrypted-media; picture-in-picture",r.referrerPolicy="strict-origin-when-cross-origin",r.src=s+"/embed/"+m+"?enablejsapi=1&playsinline=1&mute=1&autoplay="+(M()?1:0)+"&controls=0&loop=1&playlist="+m+"&origin="+encodeURIComponent(location.origin),r.addEventListener("load",()=>{let w=0;clearInterval(n),n=setInterval(()=>{if(i||++w>60)return clearInterval(n);T()},200)},{signal:a}),e.append(r)),M()||Z(),i&&(T("mute"),T(M()?"playVideo":"pauseVideo"))}window.addEventListener("message",v(w=>{if(w.origin!==s||!r||w.source!==r.contentWindow)return;let{event:k,info:y}=JSON.parse(w.data);if(k==="onReady"){i=!0,T("addEventListener",["onError"]),H();return}if(k==="onError"){V=!0,J();return}if(!(k!=="infoDelivery"&&k!=="initialDelivery")){if(y.muted!=null&&(I=y.muted),I||T("mute"),y.playerState!=null&&(h=y.playerState),!M()&&h===1&&T("pauseVideo"),!M()||!I||h!==1){Z();return}if(typeof y.currentTime=="number"){if(c!==null){let C=y.currentTime-c;C>0&&C<1.5&&(f+=C),f>=3&&t.classList.add("wm-playing")}c=y.currentTime}}}),{signal:a});let W;function ft(){W=0;let{top:w,bottom:k,height:y}=t.getBoundingClientRect(),C=w<innerHeight+230&&k>-230,at=w<innerHeight-y*.06&&k>y*.06;(C!==l||at!==d)&&(l=C,d=at,H())}function A(){W||(W=setTimeout(ft,80))}for(let w of["scroll","resize","pageshow","load"])window.addEventListener(w,A,{signal:a,passive:!0});let et=setInterval(()=>{document.hidden||A()},750),ot=window.IntersectionObserver&&new IntersectionObserver(()=>{clearInterval(et),A()},{rootMargin:"230px 0px"});ot?.observe(t),A(),document.addEventListener("visibilitychange",()=>{A(),H()},{signal:a}),o.addEventListener("change",H,{signal:a}),a.addEventListener("abort",()=>{clearInterval(et),clearTimeout(W),ot?.disconnect(),J()})}function vt(t,a){let o=t.querySelector("dialog"),e=o.querySelector("strong"),s=o.querySelector(".wm-body");o.querySelector("button").onclick=()=>o.close(),o.onclick=r=>{(r.target===o||r.target.closest("a"))&&o.close()};let m=(r,n,l)=>{let d=document.createElement("a");d.href=l;let i=document.createElement("bdi");i.textContent=n,d.append(i),d.insertAdjacentHTML("beforeend",g("arrow")),r.append(d)};for(let r of t.querySelectorAll("[data-open]"))r.addEventListener("click",()=>{if(!B&&r.dataset.open==="search"){let n=document.querySelector(matchMedia("(max-width:767px)").matches?".store-header__mobile-search":".store-header__search-box");if(n&&!n.disabled){n.click();return}}if(s.replaceChildren(),r.dataset.open==="menu"){e.textContent="القائمة",m(s,"الأقسام","#wm-categories"),m(s,"مختارات ومض","#wm-picks");for(let[n,l,d,i]of Q)m(s,l+" "+d,K+"/category/"+i+(["xbox","steam"].includes(n)?"#"+n:""));m(s,"كل المنتجات",K+"/catalog"),m(s,"تواصل معنا",D),o.showModal()}else{e.textContent="البحث";let n=document.createElement("input"),l=document.createElement("div");n.type="search",n.placeholder="ابحث عن منتج",n.setAttribute("aria-label",n.placeholder),s.append(n,l);let d=c=>c.toLowerCase().replace(/[أإآ]/g,"ا").trim(),i=()=>{let c=d(n.value);l.replaceChildren();for(let f of ct.filter(h=>d(h.title+" "+h.keywords).includes(c)))m(l,f.title,K+f.url);l.children.length||(l.textContent="لا توجد نتائج")};n.oninput=i,i(),o.showModal(),n.focus()}},{signal:a});t.addEventListener("click",r=>{let n=r.target.closest('a[href^="#wm-"]');n&&(r.preventDefault(),o.close(),document.querySelector(n.hash)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},{signal:a})}function _t(t,a){for(let o of t.querySelectorAll("[data-wm-id]")){let e=a.find(n=>Number(n.id)===+o.dataset.wmId);if(!e||e.is_active===0||e.status&&e.status!=="active"||typeof e.price!="number"||!Number.isFinite(e.price)||e.price<0||typeof e.unlimitedStock!="boolean"||!e.unlimitedStock&&!Number.isFinite(e.stock))continue;let s=o.querySelector(".wm-value"),m=document.createElement("strong"),r=document.createElement("span");m.textContent=Number(e.price).toLocaleString("ar-SA",{maximumFractionDigits:2})+" ر.س",r.textContent=e.soldOut||!e.unlimitedStock&&Number(e.stock)<=0?"نفد المخزون":"متوفر",r.textContent==="نفد المخزون"&&(r.className="wm-out"),s.replaceChildren(m,r),typeof e.slug=="string"&&e.slug&&!/[/?#\\]/.test(e.slug)&&(o.href="/p/"+encodeURIComponent(e.slug)),e.id==89&&(t.querySelector(".wm-film-line").href=o.href)}}function kt(t,a){let o=!1,e=!1,s=0,m;async function r(){if(o||e||a.aborted||x())return;o=!0;let n=new AbortController,l=()=>n.abort(),d=setTimeout(l,18e3);a.addEventListener("abort",l,{once:!0});try{let i=await fetch("/api/products",{cache:"no-store",credentials:"same-origin",signal:n.signal});if(!i.ok)return;let c=await i.json();if(a.aborted||x()||c.ok===!1||!Array.isArray(c.products))return;_t(t,c.products),e=!t.querySelector(".wm-value:empty")}catch{}finally{o=!1,clearTimeout(d),a.removeEventListener("abort",l),!a.aborted&&!e&&!document.hidden&&++s<3&&(m=setTimeout(r,s*2400))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&!e&&(clearTimeout(m),s=0,r())},{signal:a}),a.addEventListener("abort",()=>clearTimeout(m)),r()}function dt(t,a){let o=t.querySelector(".wm-cast img"),e=()=>t.style.setProperty("--wm-mask",'url("'+(o.currentSrc||o.src)+'")');o.addEventListener("load",e,{signal:a}),e(),vt(t,a),pt(t,a),yt(t.querySelector(".wm-film"),a)}function St(){if(location.pathname!=="/")return null;let t=document.querySelector("#app .store-shell[data-market-front] > .store-page-slot:has(> .store-home:not(.is-category-view))");return t?.querySelector(".store-home :is([role=alert],.payment-connection-banner,.store-error,.error-message)")?null:t}function R(){q?.abort(),q=null,tt=null,L=null,$.classList.remove("wm-active")}function $t(){document.hidden||O++,U=Date.now()+750,R(),E(),!document.hidden&&O<3&&setTimeout(v(ut),800)}function Et(t){let a=q=new AbortController,o=a.signal;tt=t;let e=document.createElement("div");e.id="wm-top",e.dir="rtl",e.className="wm",e.hidden=!0,o.addEventListener("abort",()=>e.remove());try{if(t.before(e),getComputedStyle(e).getPropertyValue("--wm-ready").trim()!=="1"||!CSS.supports("selector(:has(*))"))throw Error("Missing CSS");e.innerHTML=rt(_,ct),e.addEventListener("error",n=>{let l=n.target;l.tagName!=="IMG"||l.dataset.fallback||(l.dataset.fallback="1",l.closest(".wm-cast")?(l.parentElement.querySelector("source")?.remove(),l.src=_+"wordmark.svg"):l.style.opacity="0")},{capture:!0,signal:o}),dt(e,o),e.hidden=!1,$.classList.add("wm-active"),kt(e,o);let s=e.querySelector(".wm-count"),m=()=>{let n=document.querySelector(".store-cart-control__badge")?.textContent.trim()||"";s.textContent!==n&&(s.textContent=n),s.hidden=!n},r=new MutationObserver(m);r.observe(t.parentElement.querySelector(".store-header")||t.parentElement,{childList:!0,characterData:!0,subtree:!0}),m(),o.addEventListener("abort",()=>r.disconnect())}catch{q===a&&$t()}}function It(t){if(S?.isConnected)return;let a=t.querySelector(".store-header__main");a&&(S=document.createElement("div"),S.className="wm wm-inner-audio",S.innerHTML='<div class="wm-tools"><button class="wm-music" aria-pressed="false" aria-label="تشغيل الموسيقى"><span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><b>الموسيقى</b></button></div>',a.append(S),pt(S,new AbortController().signal))}function X(){S&&(S.remove(),S=null,L=null)}function mt(){u?.remove(),u=null,$.classList.remove("wm-away","wm-gallery")}function lt(){let t=location.hash==="#xbox"?"xbox":location.hash==="#steam"?"steam":"";u.dataset.first=t;for(let a of u.querySelectorAll(".wm-platform a"))a.setAttribute("aria-current",String(a.hash==="#"+t))}function qt(t){let a=location.pathname;$.classList.toggle("wm-away",a!=="/");let o=a.startsWith("/category/")?v(()=>decodeURIComponent(a.split("/")[2]))():a==="/catalog"&&!new URLSearchParams(location.search).has("q")?"catalog":"",e=new Map([["أفلام-ومسلسلات",["films","أفلام","ومسلسلات",4,7]],["الألعاب",["games","ألعاب","إكس بوكس وستيم",1,8]],["الذكاء-الاصطناعي",["ai","الذكاء","الاصطناعي",5,6]],["catalog",["all","كل","المنتجات",2,7]]]).get(o),s=e&&t.querySelector(":scope > .store-page-slot:has(>.store-home)");if(u&&(!s||u.nextElementSibling!==s||u.dataset.key!==o)&&(u.remove(),u=null),$.classList.toggle("wm-gallery",!!s),u&&o==="الألعاب"&&lt(),!s||u)return;let[m,r,n,l,d]=e,i=(f,h="")=>'<picture class="wm-figure '+h+'"><source media="(max-width:700px)" srcset="'+_+f+'320.avif"><img src="'+_+f+'576.avif" alt=""></picture>',c=m==="games"?i("steam","wm-back")+i("xbox"):m==="all"?i("films","wm-back")+i("ai"):i(m);u=document.createElement("section"),u.className="wm-opening wm-opening-"+m,u.dataset.key=o,u.innerHTML='<div class="wm-horizon"></div>'+c+"<h2>"+r+"<span>"+n+'</span></h2><img class="wm-chip" src="'+_+"s"+l+'.avif" alt=""><img class="wm-slice" src="'+_+"s"+d+'.avif" alt="">',m==="games"&&u.insertAdjacentHTML("beforeend",'<nav class="wm-platform" aria-label="عرض المنصة أولاً"><a href="#xbox">إكس بوكس</a><a href="#steam">ستيم</a></nav>'),s.before(u),m==="games"&&lt()}function ut(){if(B)return;let t=location.pathname+location.search;if(t!==G&&(G=t,O=0,U=0),x()){mt(),q&&R(),X(),p&&!p.paused&&E(),z?.remove(),$.classList.remove("wm-inner");return}let a=document.querySelector("#app .store-shell[data-market-front]");if(!a){mt(),R(),X(),E(),$.classList.remove("wm-inner");return}z?.isConnected||(z=document.createElement("style"),z.textContent=st+nt.replaceAll("@ASSETS@",_)+"html.wm-inner{"+["scene","scene-m","crest-m","xbox320","steam320","films320","ai320","s1","s2","s4","s5","s6","s7","s8"].map(e=>"--wa-"+e+':url("'+_+e+'.avif")').join(";")+';--wa-word:url("'+_+'wordmark.svg")}',document.head.append(z)),$.classList.add("wm-inner"),qt(a);let o=St();q&&(o!==tt||!document.getElementById("wm-top"))&&R(),location.pathname!=="/"&&getComputedStyle($).getPropertyValue("--wm-theme").trim()==="1"?It(a):X(),o&&!q&&O<3&&Date.now()>=U&&Et(o),location.pathname==="/"&&!q&&p&&!p.paused&&E()}if(!window.__wamdFlash&&!x())if(window.__wamdFlash=!0,B)dt(document.getElementById("wm-top"),new AbortController().signal);else{let t=v(ut);new MutationObserver(()=>{(!x()||G!==location.pathname+location.search)&&t()}).observe(document.body,{childList:!0,subtree:!0});for(let o of["popstate","pageshow","load","hashchange"])window.addEventListener(o,t);document.addEventListener("visibilitychange",()=>{!document.hidden&&!x()&&(O=0,U=0,t())}),window.navigation?.addEventListener("currententrychange",t),window.navigation||setInterval(()=>{G!==location.pathname+location.search&&t()},500),t()}})();
})();
