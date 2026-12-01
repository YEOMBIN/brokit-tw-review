/* BROKIT Motion Module v1 — 재사용 공통 모션 (TW/EN/JP 사이트에도 그대로 이식)
 * 의존성 없음(바닐라). 클래스명 기반 선언형 MAP 한 곳만 바꾸면 다른 언어/사이트에 적용.
 * 원칙: transform/clip-path/opacity만 사용(레이아웃 불변) · 1회 재생 · reduced-motion이면 전체 비활성 · 모바일은 가볍게. */
(function(){
'use strict';
var root=document.documentElement;
if(!/\bm-on\b/.test(root.className))return;           // head 인라인에서 reduced-motion이면 m-on 미부여
window.__m=true;
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var mob=function(){return window.innerWidth<768};
var vh=function(){return window.innerHeight};

/* ---------------- 선언형 MAP: [selector, type, options] ----------------
 * line     : 단어 단위 마스크 라이즈(Text Line Reveal)   opts.d=delay(ms)
 * mask     : 이미지 마스크 리빌 + 내부 스케일(Image Mask/Scale Reveal)  opts.par=true → 패럴랙스
 * stagger  : 자식 순차 등장(Stagger Reveal)               opts.k=자식 선택자(미지정 시 직접 자식)
 * fade     : 소프트 라이즈(보조 텍스트)                    opts.d=delay(ms)
 */
var MAP=[
 /* 공통 섹션 헤더 */
 ['.sec-head .lab','fade'],['.sec-head h2.en','line'],['.sec-head .ko','fade',{d:120}],['.sec-head .desc','fade',{d:200}],
 /* 서브 HERO */
 ['.hero .txt .crumb','diag',{dx:-36}],['.hero .txt .en','diag',{dx:-36,d:100}],['.hero .txt h1.ko','diag',{dx:-36,d:200}],['.hero .txt>p','diag',{dx:-36,d:320}],['.hero .img','mask',{par:true,dir:'r'}],
 /* 서브: 소개·고민·가격·포트폴리오·프로세스·FAQ */
 ['.intro .pic','mask',{par:true}],['.intro .lead','fade'],
 ['.concern .rows','stagger',{k:'.crow'}],['.price .plist','stagger',{k:'.prow'}],
 ['.port .cases','stagger',{k:'.case'}],['.port .note','fade'],
 ['.proc .steps','stagger',{k:'.step',dx:-32}],
 ['.faq .big','line'],['.faq .lead','fade',{d:150}],['.faq .wrap>div:last-child','stagger',{k:'.acc-i',span:.1,step:0}],
 /* 서브: 아티스트·채널·방문·갤러리·가격 */
 ['.pd-grid','stagger',{k:':scope>div'}],['.cons img','mask'],
 ['.know','stagger',{k:':scope>div'}],['.chc','fade'],['.brand .wrap>*','fade'],['.ch-head>*','fade'],
 ['.gacc','fade'],['.loc','fade'],['.mapi','mask'],
 /* 메인 */
 ['.welcome h2.en','line',{off:.22}],['.welcome .k1','fade',{d:120}],['.welcome .sub','fade',{d:200}],
 ['.welcome .btn-dark','fade',{d:150}],
 ['.serv .hd h2.en','line'],['.serv .sv','fade',{d:120}],['.serv .tabs','fade',{d:200}],['.serv .pnl.on .pi','mask'],
 ['.ba .hd h2.en','line'],['.ba .hd .k','fade',{d:120}],['.ba .hd .more','fade',{d:200}],['.ba .sub','fade',{d:200}],['.ba .chips','fade',{d:260}],
 ['.ba .bsl','fade',{d:200}],['.ba .bfoot','fade',{d:320}],
 ['.rev h2.en','line'],['.rev .k','fade',{d:120}],['.rev .rtabs','fade',{d:200}],['.rev .rrail','fade',{d:150}],
 ['.inl .hd h2.en','line'],['.inl .hd .k','fade',{d:120}],['.inl .ld','fade',{d:200}],['.inl .hyg','mask'],['.inl .gal','mask'],['.inl .mapw','mask'],
 /* CTA (전 페이지 공통) */
 ['.cta video','circ'],['.cta .en','line',{d:200}],['.cta .ko','fade',{d:350}],['.cta p','fade',{d:450}],['.cta .btn-cta','fade',{d:550}]
];

var io,items=[];
function split(el){
  if(el.__split)return;el.__split=1;var n=0;
  el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var parts=c.nodeValue.split(/(\s+)/),frag=document.createDocumentFragment();
        parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(' '));return;}
          var w=document.createElement('span');w.className='mw';w.setAttribute('aria-hidden','true');var i=document.createElement('span');i.className='mi';i.style.setProperty('--i',Math.min(n++,12));i.textContent=p;w.appendChild(i);frag.appendChild(w);});
        c.parentNode.replaceChild(frag,c);
      }else if(c.nodeType===1&&c.tagName!=='BR'&&!c.classList.contains('mw')){
        var w=document.createElement('span');w.className='mw';w.setAttribute('aria-hidden','true');var i=document.createElement('span');i.className='mi';i.style.setProperty('--i',Math.min(n++,12));
        c.parentNode.insertBefore(w,c);w.appendChild(i);i.appendChild(c);
      }
    });
  })(el);
  el.style.setProperty('--st',(0.5/Math.min(Math.max(n,1),13)).toFixed(3));
}
/* ================= 스크롤 연동(양방향) 엔진 =================
 * 요소 위치 → 진행률 p(0~1) 를 계산해 CSS 변수 --p 로 전달. 아래로 스크롤하면 정방향, 위로 스크롤하면 같은 경로로 되감김.
 * - 화면 위로 지나간 요소는 항상 p=1(완료 상태 유지), 화면 아래에 있는 요소는 p=0 → 화면 중앙의 콘텐츠가 숨겨지지 않음.
 * - 표시값은 지수 감속(lerp)으로 따라가 스크롤 정지 시 자연스럽게 안착, 방향 전환 시에도 현재 값에서 이어짐.
 * - 화면 근처(IntersectionObserver 근접 영역)에 있는 요소만 매 프레임 계산 → 성능 보호.  */
var S=[],raf=0,lastT=0,scrolling=false,sio;
function reg(el,span,off){if(el.__s)return;var s={el:el,span:span,off:off||0,t:0,d:0,near:false,set:-1};el.__s=s;S.push(s);if(sio)sio.observe(el);}
function paint(s,v){if(Math.abs(v-s.set)<.0007&&!(v===1||v===0))return;s.set=v;s.el.style.setProperty('--p',v===0||v===1?String(v):v.toFixed(3));var on=v>.985;if(on!==!!s.on){s.on=on;s.el.classList.toggle('in',on);var g=s.el.classList.contains('m-sk')&&s.el.closest('.m-st');if(g)g.classList.toggle('in',!g.querySelector('.m-sk:not(.in)'));}}
function engineInit(){
  sio=new IntersectionObserver(function(es){es.forEach(function(e){var s=e.target.__s;if(!s)return;s.near=e.isIntersecting;
    if(!e.isIntersecting){var up=e.boundingClientRect.top<0;s.d=s.t=up?1:0;paint(s,s.d);}      // 근처를 벗어난 요소는 즉시 최종 상태(위=완료, 아래=대기)
    else kick();});},{rootMargin:'35% 0px 35% 0px'});
  S.forEach(function(s){sio.observe(s.el);});
  var onS=function(){scrolling=true;kick();clearTimeout(onS.t);onS.t=setTimeout(function(){scrolling=false;},160);};
  window.addEventListener('scroll',onS,{passive:true});window.addEventListener('resize',function(){kick();});
  window.addEventListener('pageshow',function(){kick();});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
}
function kick(){if(!raf&&!document.hidden){lastT=performance.now();raf=requestAnimationFrame(frame);}}
function frame(now){raf=0;var dt=Math.min(.05,Math.max(.001,(now-lastT)/1000));lastT=now;var vh=window.innerHeight,busy=false,i,s,r,k=1-Math.exp(-dt*9);
  for(i=0;i<S.length;i++){s=S[i];r=s.el.getBoundingClientRect();var hid=(r.width===0&&r.height===0);
    if(s.near){s.t=hid?1:Math.min(1,Math.max(0,(vh*(.95-s.off)-r.top)/(s.span*vh)));}
    else{s.t=s.d=(hid||r.top<vh*.65)?1:0;}}                                   /* 근처 밖(점프로 지나친 요소 포함): 위/중앙 = 완료, 아래 = 대기 */
  for(i=0;i<S.length;i++){s=S[i];if(s.near){var dl=s.t-s.d;if(Math.abs(dl)>.0008){s.d+=dl*k;busy=true;}else s.d=s.t;}paint(s,s.d);}
  if(busy||scrolling)raf=requestAnimationFrame(frame);
}
function engineStart(){kick();}

/* CTA 원형 리빌: 원점(하단 중앙 16px 위)에서 가장 먼 모서리까지의 반지름을 실측으로 계산(리사이즈·회전 시 재계산) */
var circs=[];function circR(el){circs.push(el);}
function circCalc(){circs.forEach(function(el){var b=el.parentNode.getBoundingClientRect();if(!b.width)return;el.style.setProperty('--cr',Math.ceil(Math.hypot(b.width/2,b.height-16))+2+'px');});}
window.addEventListener('resize',function(){circCalc();});window.addEventListener('orientationchange',function(){setTimeout(circCalc,250);});window.addEventListener('load',circCalc);
function prep(sel,type,o){
  o=o||{};
  $$(sel).forEach(function(el){
    if(el.__m)return;el.__m=type;
    if(el.closest('.mhero'))return;                         // HERO는 자체 인트로(체커보드)가 담당
    var d=o.d||0;el.style.setProperty('--d',d+'ms');
    if(type==='line'){split(el);el.classList.add('m-line');}
    else if(type==='mask'){el.classList.add('m-mask');if(o.par)el.classList.add('m-par');if(o.dir==='r')el.classList.add('m-mr');else if(o.dir==='u')el.classList.add('m-mu');}
    else if(type==='diag'){el.classList.add('m-fade');el.classList.add('m-dg');el.style.setProperty('--dx',(o.dx||0)+'px');el.style.setProperty('--dy',(o.dy===undefined?12:o.dy)+'px');}
    else if(type==='circ'){el.classList.add('m-circ');}
    else if(type==='fade'){el.classList.add('m-fade');}
    else if(type==='stagger'){
      el.classList.add('m-st');var kids=o.k?(o.k.indexOf(':scope')===0?Array.prototype.filter.call(el.children,function(c){return o.k==':scope>*'||c.matches(o.k.slice(7))}):$$(o.k,el)):Array.prototype.slice.call(el.children);
      if(o.dx)el.style.setProperty('--sx',o.dx+'px');kids.forEach(function(k,i){k.classList.add('m-sk');k.style.setProperty('--i',Math.min(i,7));});
    }
    if(type==='stagger'){$$('.m-sk',el).forEach(function(k,i){reg(k,o.span||.30,Math.min(i,7)*(o.step===undefined?.025:o.step));});}
    else if(type==='line')reg(el,.24,o.off||0);
    else if(type==='mask')reg(el,.40,0);
    else if(type==='circ'){reg(el,.50,.12);circR(el);}   // 영상은 텍스트보다 늦게 차오름
    else reg(el,.26,0);
    items.push(el);
  });
}
function show(el,instant){
  if(el.__in)return;el.__in=1;
  if(instant){el.classList.add('m-now');el.classList.add('in');requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.remove('m-now');});});}
  else el.classList.add('in');
  io.unobserve(el);
}
function boot(){
  engineInit();setTimeout(circCalc,0);
  MAP.forEach(function(m){prep(m[0],m[1],m[2]);});
  root.setAttribute('data-m-ready','1');
  welcomeRows();bgShift();hoverHdr();pageTransition();
  scrollLoop();stickyFaq();floatIdle();engineStart();
}


/* ---------------- Welcome to BROKIT: POINT 행별 방향성 마스킹 + 대각선 텍스트 ----------------
 * 홀수 행(이미지 좌/텍스트 우): 이미지 좌→우로 열림, 텍스트 우하단→제자리 / 짝수 행: 반대. 행마다 독립 실행(top 82%). */
function welcomeRows(){
  var rows=$$('.welcome .wrow');if(!rows.length)return;
  rows.forEach(function(r){var t=r.children[1];if(!t)return;r.classList.add('m-wrow');t.classList.add('wt');Array.prototype.forEach.call(t.children,function(k,i){k.style.setProperty('--i',i);});reg(r,.5,0);});
}

/* ---------------- Background Color Transition ----------------
 * 섹션 진입 시 이전 섹션 배경색 → 자기 배경색으로 1.2s 전환 (종료 상태는 시안 그대로) */
function bgShift(){
  var secs=$$('main>section,body>section,.band,.cta');var seen=[];secs=secs.filter(function(s){if(seen.indexOf(s)>-1)return false;seen.push(s);return true;});
  var bio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var s=e.target;bio.unobserve(s);
    var i=secs.indexOf(s),prev=secs[i-1];if(!prev||s.__bg)return;s.__bg=1;
    if(e.boundingClientRect.top<0)return;                       // 이미 지나친 섹션은 건너뜀
    var own=getComputedStyle(s).backgroundColor,pc=getComputedStyle(prev).backgroundColor;
    if(own===pc||own==='rgba(0, 0, 0, 0)'||pc==='rgba(0, 0, 0, 0)')return;
    s.style.transition='none';s.style.backgroundColor=pc;void s.offsetWidth;
    s.style.transition='background-color 1.2s cubic-bezier(.65,0,.35,1)';s.style.backgroundColor=own;
    setTimeout(function(){s.style.transition='';s.style.backgroundColor='';},1300);
  });},{rootMargin:'0px 0px -12% 0px',threshold:0});
  secs.forEach(function(s){bio.observe(s);});
}

/* ---------------- 헤더: 아래로 스크롤 시 숨김 / 위로 시 복귀 ---------------- */
function hoverHdr(){
  var h=$('.hdr');if(!h)return;var last=window.scrollY,acc=0;
  window.addEventListener('scroll',function(){
    var y=window.scrollY,dy=y-last;last=y;
    if(document.body.classList.contains('lbo')||($('.menu.open')))return;
    if(y<160){h.classList.remove('m-hide');acc=0;return;}
    acc=(dy>0)===(acc>0)?acc+dy:dy;
    if(acc>24)h.classList.add('m-hide');else if(acc<-8)h.classList.remove('m-hide');
  },{passive:true});
}

/* ---------------- 페이지 전환 (fade) ---------------- */
function pageTransition(){
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(tel:|mailto:|javascript:)/.test(h)||a.target==='_blank'||a.hasAttribute('download'))return;
    var u;try{u=new URL(a.href,location.href);}catch(x){return;}
    if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;
    e.preventDefault();root.classList.add('m-leave');setTimeout(function(){location.href=u.href;},260);
  });
  window.addEventListener('pageshow',function(ev){root.classList.remove('m-leave');});   // 뒤로가기/bfcache 복귀 시 초기화
}

/* ---------------- 스크롤 연동 루프: 패럴랙스 + HERO 스크롤 아웃 ---------------- */
var par=[],mh,mhW,rafP=0;
function scrollLoop(){
  par=$$('.m-par');mh=$('.mhero');mhW=mh&&$('.wrap',mh);
  var vis=new IntersectionObserver(function(es){es.forEach(function(e){e.target.__vis=e.isIntersecting;});},{rootMargin:'20% 0px'});
  par.forEach(function(p){vis.observe(p);});
  var tick=function(){rafP=0;var y=window.scrollY,H=vh();
    if(!mob())par.forEach(function(p){if(!p.__vis)return;var im=p.firstElementChild&&(p.firstElementChild.tagName==='IMG'?p.firstElementChild:p.querySelector('img'));if(!im)return;
      var r=p.getBoundingClientRect(),c=(r.top+r.height/2-H/2)/H;                    // 뷰포트 중앙에서 0
      im.style.translate='0 '+(Math.max(-1,Math.min(1,c))*-r.height*.07).toFixed(1)+'px';});
    var sc=$('.scue');if(sc){var so=Math.max(0,1-y/140);if(so!==sc.__o){sc.__o=so;sc.style.opacity=so.toFixed(3);sc.style.visibility=so<=0?'hidden':'visible';}}   // 스크롤 유도: 스크롤하면 사라짐
    if(mh){var wl=$('.welcome');if(wl){var cv=wl.getBoundingClientRect().top<=0;if(cv!==!!mh.__cov){mh.__cov=cv;mh.classList.toggle('cov',cv);}}}   // HERO 완전히 덮임: 반복 연산 정지
  };
  var onS=function(){if(!rafP)rafP=requestAnimationFrame(tick);};
  window.addEventListener('scroll',onS,{passive:true});window.addEventListener('resize',onS);tick();
}

/* ---------------- 모바일 플로팅 버튼(빠른메뉴·TOP): 스크롤 중에는 숨겨 콘텐츠(가격 등)를 가리지 않음 ---------------- */
function floatIdle(){var t,on=false;window.addEventListener('scroll',function(){if(!mob())return;if(!on){root.classList.add('m-scrolling');on=true;}clearTimeout(t);t=setTimeout(function(){root.classList.remove('m-scrolling');on=false;},650);},{passive:true});}

/* ---------------- Sticky: FAQ 좌측 타이틀 고정(PC) ---------------- */
function stickyFaq(){var b=$('.faq .wrap>div:first-child');if(b)b.classList.add('m-sticky');}

/* ---------------- Horizontal Scroll + Pin: 메인 전후 사진(PC) ----------------
 * 섹션이 고정(sticky)된 동안 세로 스크롤이 카드 레일을 가로로 이동. 모바일은 기존 가로 스와이프 유지. */
function pinBA(){
  var sec=$('.band.ba'),sc=sec&&$('.bscroll',sec),wrap=sec&&$('.wrap',sec);if(!sc||!wrap)return;
  var travel=0,start=0,on=false,rafH=0,sp=null;
  function measure(){
    on=false;sec.classList.remove('m-pin');if(sp){sp.remove();sp=null;}wrap.style.top='';sc.style.scrollSnapType='';
    if(mob()||window.innerWidth<1024)return;
    var max=sc.scrollWidth-sc.clientWidth;if(max<40)return;
    var wh=wrap.offsetHeight;if(wh>vh()-20)return;                   // 뷰포트보다 크면 고정 불가
    travel=Math.round(Math.min(max,vh()*1.3));on=true;sec.classList.add('m-pin');
    sp=document.createElement('div');sp.setAttribute('aria-hidden','true');sp.style.cssText='height:'+travel+'px;pointer-events:none';sec.appendChild(sp);wrap.style.top=Math.max(0,Math.round((vh()-wh)/2))+'px';sc.style.scrollSnapType='none';
    start=sec.getBoundingClientRect().top+window.scrollY+(parseFloat(getComputedStyle(sec).paddingTop)||0)-parseFloat(wrap.style.top);
    apply();
  }
  function apply(){rafH=0;if(!on)return;var p=Math.max(0,Math.min(1,(window.scrollY-start)/travel));sc.scrollLeft=p*(sc.scrollWidth-sc.clientWidth);}
  window.addEventListener('scroll',function(){if(on&&!rafH)rafH=requestAnimationFrame(apply);},{passive:true});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(measure,200);});
  $$('.chips button',sec).forEach(function(b){b.addEventListener('click',function(){setTimeout(measure,60);});});
  $$('.pager button',sec).forEach(function(b,i,all){b.addEventListener('click',function(){if(!on)return;window.scrollTo({top:start+(i?travel:0),behavior:'smooth'});});});
  $$('.ar button',sec).forEach(function(bt){bt.addEventListener('click',function(e){if(!on)return;e.stopImmediatePropagation();var d=bt.classList.contains('n')?1:-1,card=$('.bcard:not([hidden])',sec),w=(card?card.getBoundingClientRect().width:400)+24,max=sc.scrollWidth-sc.clientWidth;window.scrollBy({top:d*w*travel/max,behavior:'smooth'});},true);});
  window.BrokitMotion=window.BrokitMotion||{};window.BrokitMotion.seek=function(f){if(!on)return false;window.scrollTo({top:start+f*travel,behavior:'smooth'});return true;};
  window.addEventListener('load',function(){setTimeout(measure,60);});
  if(document.readyState==='complete')setTimeout(measure,60);
}

window.BrokitMotion=window.BrokitMotion||{};window.BrokitMotion.MAP=MAP;window.BrokitMotion.refresh=function(){MAP.forEach(function(m){prep(m[0],m[1],m[2]);});};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
