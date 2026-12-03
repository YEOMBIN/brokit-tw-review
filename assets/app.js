(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var EASE='cubic-bezier(.22,1,.36,1)';
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
/* ---------- GNB: 스크롤 시 헤더 축소·배경 전환 / 시술 드롭다운 ---------- */
var hdr=$('.hdr');if(hdr){var hs=function(){hdr.classList.toggle('scrolled',window.scrollY>40)};window.addEventListener('scroll',hs,{passive:true});hs();}
var dd=$('.dd');if(dd){var ddt=$('.ddt',dd);
  ddt.addEventListener('click',function(e){if(window.innerWidth<768)return;if(!dd.classList.contains('open')){e.preventDefault();dd.classList.add('open');ddt.setAttribute('aria-expanded','true');}});
  document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.classList.remove('open');ddt.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.classList.remove('open');ddt.setAttribute('aria-expanded','false');}});}
/* ---------- FAQ 아코디언: 한 번에 하나만, +/− 전환, 키보드(Enter/Space는 button 기본 동작) ---------- */
$$('.acc-q').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,list=it.parentNode;var willOpen=!it.classList.contains('open');
  $$('.acc-i',list).forEach(function(o){o.classList.remove('open');var q=$('.acc-q',o);q.setAttribute('aria-expanded','false');$('.tg',q).textContent='+';});
  if(willOpen){it.classList.add('open');b.setAttribute('aria-expanded','true');$('.tg',b).textContent='−';}});});
/* ---------- 전후 사진: 필터 + 아코디언 ---------- */
$$('.gh').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode;var o=it.classList.toggle('open');$('.ic',b).textContent=o?'−':'+';});});
var gch=$$('.gchips button');if(gch.length){gch.forEach(function(ch){ch.addEventListener('click',function(){gch.forEach(function(x){x.classList.toggle('on',x===ch)});var f=ch.dataset.f;
  $$('.gacc .it').forEach(function(it){var show=f==='all'||it.dataset.c===f;it.hidden=!show;var open=(f==='all')?it.dataset.c==='LIPS':it.dataset.c===f;it.classList.toggle('open',open&&show);$('.ic',it).textContent=(open&&show)?'−':'+';});});});}
/* ---------- 메인 Services 탭(PC) / 아코디언(모바일) ---------- */
var tabs=$$('.tabs button');tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x,j){x.classList.toggle('on',j===i)});$$('.pnl').forEach(function(p,j){p.classList.toggle('on',j===i)});});});
$$('.ash').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode;it.classList.toggle('on');var c=$('.tc',b);if(c)c.textContent=it.classList.contains('on')?'−':'+';});});
/* ---------- 메인 Before & After: 필터·카운터·화살표 ---------- */
/* ---------- 메인 Before & After: 중앙 집중형 무한 루프 캐러셀 ---------- */
(function(){var vp=$('.bsl'),tr=$('.bscroll');if(!vp||!tr)return;var all=$$('.bcard',tr),chips=$$('.chips:not(.gchips) button'),bn=$('.bprog .bn'),bt=$('.bprog .bt'),bar=$('.bprog .trk i'),sr=$('#bsr'),trk=$('.bprog .trk');var idx=0,vis=[],ext=[],off=0,fixT=0;
 var mod=function(i,n){return ((i%n)+n)%n;};
 var gap=function(){return parseFloat(getComputedStyle(tr).columnGap)||parseFloat(getComputedStyle(tr).gap)||24;};
 /* 앞뒤로 복제 카드를 붙여 좌우에 항상 이웃 카드가 보이게 함 */
 var build=function(){$$('.bcard.clone',tr).forEach(function(c){c.remove();});vis=all.filter(function(c){return !c.hidden;});var n=vis.length;ext=vis.slice();off=0;if(n<2)return;var K=n<5?2:1;var pre=[],post=[];for(var k=0;k<K;k++){vis.forEach(function(c){var a1=c.cloneNode(true),a2=c.cloneNode(true);[a1,a2].forEach(function(x){x.classList.add('clone');x.classList.remove('is-active');x.setAttribute('aria-hidden','true');x.removeAttribute('data-c');x.setAttribute('inert','');});pre.push(a1);post.push(a2);});}
  pre.slice().reverse().forEach(function(c){tr.insertBefore(c,tr.firstChild);});post.forEach(function(c){tr.appendChild(c);});
  off=n*K;ext=$$('.bcard',tr).filter(function(c){return !c.hidden;});};
 var center=function(i){var c=ext[off+i];if(!c)return 0;return vp.clientWidth/2-(c.offsetLeft+c.offsetWidth/2);};
 var render=function(){var n=vis.length;if(!n)return;var ai=mod(idx,n);ext.forEach(function(c){c.classList.remove('is-active');});var cur=ext[off+idx];if(cur)cur.classList.add('is-active');all.forEach(function(c){c.setAttribute('aria-hidden',c===vis[ai]?'false':'true');});tr.style.transform='translate3d('+center(idx)+'px,0,0)';if(bn)bn.textContent=('0'+(ai+1)).slice(-2);if(bt)bt.textContent=('0'+n).slice(-2);if(bar)bar.style.transform='scaleX('+(n>1?Math.max(.04,ai/(n-1)):1).toFixed(3)+')';if(sr&&vis[ai])sr.textContent=(ai+1)+' / '+n+' '+(vis[ai].querySelector('.cp small')||{textContent:''}).textContent;};
 var jump=function(){tr.classList.add('nt');render();void tr.offsetWidth;tr.classList.remove('nt');};
 var settle=function(){clearTimeout(fixT);fixT=setTimeout(function(){var n=vis.length;if(!n)return;if(idx<0||idx>n-1){idx=mod(idx,n);jump();}},860);};
 var go=function(i,wrap){var n=vis.length;if(!n)return;if(wrap){idx=Math.max(-off,Math.min(n-1+off,i));}else{idx=Math.max(0,Math.min(n-1,i));}render();settle();};
 var step=function(d){go(idx+d,true);};
 $$('.ba .ar .p').forEach(function(b){b.addEventListener('click',function(){step(-1);});});$$('.ba .ar .n').forEach(function(b){b.addEventListener('click',function(){step(1);});});
 if(trk)trk.addEventListener('click',function(e){var r=trk.getBoundingClientRect();go(Math.round(((e.clientX-r.left)/r.width)*(vis.length-1)),false);});
 vp.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(1);}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}else if(e.key==='Home'){e.preventDefault();go(0);}else if(e.key==='End'){e.preventDefault();go(vis.length-1);}});
 chips.forEach(function(ch){ch.addEventListener('click',function(){chips.forEach(function(x){x.classList.toggle('on',x===ch);});var f=ch.dataset.f;all.forEach(function(c){c.hidden=!(f==='all'||c.dataset.c===f);});build();idx=0;jump();});});
 /* 드래그/스와이프 */
 var dn=false,sx=0,sy=0,dx=0,base=0,moved=false,lock=null,t0=0;
 vp.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;dn=true;moved=false;lock=null;sx=e.clientX;sy=e.clientY;dx=0;clearTimeout(fixT);var n=vis.length;if(idx<0||idx>n-1){idx=mod(idx,n);jump();}base=center(idx);t0=Date.now();});
 window.addEventListener('pointermove',function(e){if(!dn)return;var ddx=e.clientX-sx,ddy=e.clientY-sy;if(lock===null&&(Math.abs(ddx)>6||Math.abs(ddy)>6))lock=Math.abs(ddx)>Math.abs(ddy)?'x':'y';if(lock==='y'){dn=false;return;}if(lock==='x'){moved=true;dx=ddx;vp.classList.add('drag');tr.style.transform='translate3d('+(base+dx)+'px,0,0)';}});
 var end=function(){if(!dn)return;dn=false;vp.classList.remove('drag');if(!moved){return;}var w=(vis[0]?vis[0].offsetWidth:300)+gap(),v=Math.abs(dx)/Math.max(1,Date.now()-t0);var d=0;if(Math.abs(dx)>w*.18||v>.45)d=dx<0?1:-1;go(idx+d,true);};
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 vp.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
 vp.addEventListener('dragstart',function(e){e.preventDefault();});
 var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){jump();},120);});
 window.addEventListener('load',function(){jump();});
 build();jump();})();
/* ---------- 고객 리뷰: 자동 무한 롤링(마키) + 클릭 확대 모달 ---------- */
(function(){var rails=$$('.rrail');if(!rails.length)return;var RST=false,MO=false,modal=null,box=null,list=[],mi=0,opener=null,inerted=[];
 var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');};
 var fill=function(i,dir){var c=list[i];if(!c)return;var f=function(s){return $(s,c);};var n=list.length;var body=$('.rvc',box);var html='<div class="rvt"><span class="rtag">'+esc(f('.rtag').textContent)+'</span><span class="rsrc">'+esc(f('.rsrc').textContent)+'</span></div><div class="st" role="img" aria-label="별점 5점 만점 5점">'+esc(f('.st').textContent)+'</div><p class="rvx2">'+esc(f('.rtx').textContent)+'</p><div class="rvf"><b>'+esc(f('.rf b').textContent)+'</b>'+(f('.rf em')?'<em>번역된 리뷰</em>':'')+'</div>';
  if(dir&&!reduced){body.classList.remove('sl-n','sl-p');void body.offsetWidth;body.classList.add(dir>0?'sl-n':'sl-p');}
  body.innerHTML=html;$('.rvn2',box).textContent=('0'+(i+1)).slice(-2)+' / '+('0'+n).slice(-2);body.scrollTop=0;};
 var go=function(d){mi=(mi+d+list.length)%list.length;fill(mi,d);};
 var build=function(){modal=document.createElement('div');modal.className='rvm';modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','고객 리뷰 상세');
  modal.innerHTML='<div class="rvb"><button type="button" class="rvclose" aria-label="닫기"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l12 12M16 4L4 16"/></svg></button><div class="rvc" aria-live="polite"></div><div class="rvbar"><span class="rvn2"></span></div><button type="button" class="rvp" aria-label="이전 리뷰"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4L6 10L12 16"/></svg></button><button type="button" class="rvnx" aria-label="다음 리뷰"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 4L14 10L8 16"/></svg></button></div>';
  document.body.appendChild(modal);box=$('.rvb',modal);
  $('.rvclose',modal).addEventListener('click',close);$('.rvp',modal).addEventListener('click',function(){go(-1);});$('.rvnx',modal).addEventListener('click',function(){go(1);});
  modal.addEventListener('click',function(e){if(e.target===modal)close();});
  modal.addEventListener('keydown',function(e){if(e.key==='Tab'){var f=$$('button',modal);var k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
  document.addEventListener('keydown',function(e){if(modal.hidden)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='ArrowRight'){e.preventDefault();go(1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}});
  var sx=0,sy=0,dn=false;box.addEventListener('pointerdown',function(e){dn=true;sx=e.clientX;sy=e.clientY;});window.addEventListener('pointerup',function(e){if(!dn)return;dn=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?1:-1);});};
 var open=function(l,i,op){if(!modal)build();list=l;mi=i;opener=op;fill(mi,0);modal.hidden=false;void modal.offsetWidth;modal.classList.add('on');document.body.classList.add('rvo');MO=true;
  inerted=[];Array.prototype.forEach.call(document.body.children,function(el){if(el!==modal&&el.tagName!=='SCRIPT'&&!el.hasAttribute('inert')){el.setAttribute('inert','');inerted.push(el);}});$('.rvclose',modal).focus();};
 var close=function(){if(!modal||modal.hidden)return;modal.classList.remove('on');document.body.classList.remove('rvo');inerted.forEach(function(el){el.removeAttribute('inert');});inerted=[];setTimeout(function(){modal.hidden=true;},reduced?0:320);MO=false;var t=opener&&document.body.contains(opener)?opener:list[mi];if(t&&t.focus){RST=true;t.focus({preventScroll:true});setTimeout(function(){RST=false;},80);}};
 rails.forEach(function(rail){var cards=$$('.rc.rv',rail);if(!cards.length)return;var total=cards.length;var moved=false;
  cards.forEach(function(c,i){c.setAttribute('role','button');c.setAttribute('tabindex','0');c.setAttribute('aria-haspopup','dialog');c.setAttribute('aria-label',$('.rtag',c).textContent+' 리뷰 전체 보기 ('+(i+1)+'/'+total+')');});
  var activate=function(c){var id=c.dataset.id;var k=cards.findIndex(function(x){return x.dataset.id===id;});open(cards,k<0?0:k,c);};
  rail.addEventListener('click',function(e){var c=e.target.closest('.rc.rv');if(!c||moved){moved=false;return;}activate(c.classList.contains('rclone')?cards[cards.findIndex(function(x){return x.dataset.id===c.dataset.id;})]:c);});
  rail.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var c=e.target.closest('.rc.rv');if(!c)return;e.preventDefault();activate(c);});
  if(total<4||reduced)return;                      /* 카드가 적거나 모션 감소 설정이면 자동 롤링 없이 정적 표시 */
  var track=document.createElement('div');track.className='rtrack';while(rail.firstChild)track.appendChild(rail.firstChild);rail.appendChild(track);rail.classList.add('rmq');
  var clones=cards.map(function(c){var k=c.cloneNode(true);k.classList.add('rclone');k.setAttribute('aria-hidden','true');k.setAttribute('tabindex','-1');k.removeAttribute('role');k.removeAttribute('aria-label');return k;});clones.forEach(function(k){track.appendChild(k);});
  var x=0,speed=72,hover=false,drag=false,user=false,vis=false,hold=0,last=0,raf=0;
  var cyc=function(){return clones[0].offsetLeft-cards[0].offsetLeft;};
  var wrap=function(){var c=cyc();if(c>0){while(x<=-c)x+=c;while(x>0)x-=c;}};
  var paint=function(){track.style.transform='translate3d('+x+'px,0,0)';};
  var tick=function(t){raf=requestAnimationFrame(tick);if(!last)last=t;var dt=Math.min(64,t-last);last=t;if(hover||drag||user||MO||document.hidden||t<hold)return;x-=speed*dt/1000;wrap();paint();};
  var io2=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf){last=0;raf=requestAnimationFrame(tick);}else if(!vis&&raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'120px'});io2.observe(rail);
  rail.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true;});rail.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false;});
  rail.addEventListener('focusin',function(){if(RST)return;hover=true;});rail.addEventListener('focusout',function(){hover=false;});
  var sx=0,sy=0,bx=0,dn=false,lock=null;
  rail.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;dn=true;moved=false;lock=null;sx=e.clientX;sy=e.clientY;bx=x;});
  window.addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(lock===null&&(Math.abs(dx)>6||Math.abs(dy)>6))lock=Math.abs(dx)>Math.abs(dy)?'x':'y';if(lock==='y'){dn=false;return;}if(lock==='x'){moved=true;drag=true;x=bx+dx;wrap();paint();rail.classList.add('drag');}});
  var up=function(){if(!dn)return;dn=false;if(drag){drag=false;rail.classList.remove('drag');hold=performance.now()+900;}};window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  rail.addEventListener('dragstart',function(e){e.preventDefault();});
  var pb=document.createElement('button');pb.type='button';pb.className='rpause';pb.setAttribute('aria-pressed','false');pb.innerHTML='<span class="ri" aria-hidden="true"></span><span class="rt">자동 롤링 일시정지</span>';var row=document.createElement('div');row.className='rrow';rail.parentNode.insertBefore(row,rail.nextSibling);row.appendChild(pb);var lk=$('.rglink',rail.parentNode);if(lk)row.appendChild(lk);   /* 구글 리뷰 더 보기: 일시정지 줄 우측 끝 */
  pb.addEventListener('click',function(){user=!user;pb.setAttribute('aria-pressed',user);pb.classList.toggle('on',user);$('.rt',pb).textContent=user?'자동 롤링 재생':'자동 롤링 일시정지';});
  window.addEventListener('resize',function(){wrap();paint();});
 });
})();
/* ---------- 셀럽(인플루언서) 리뷰: 자동 롤링 + 이미지 확대 모달 + 좌우 탐색 ---------- */
(function(){var rail=$('.crail');if(!rail)return;var cards=$$('.cc',rail);if(!cards.length)return;
 var BASE='/brokit-tw-review/assets/01_메인/셀럽/',seq=[],ver=rail.getAttribute('data-v')||'';
 cards.forEach(function(c,ci){var n=c.getAttribute('data-n'),k=+c.getAttribute('data-full')||1;for(var j=1;j<=k;j++)seq.push({ci:ci,src:BASE+'celeb-'+n+'-full-'+j+'.webp'+(ver?'?v='+ver:''),j:j,k:k});c.setAttribute('aria-label',$('.cnm b',c).textContent+' 이미지 크게 보기');});
 var MO=false,RST=false,inited=false,modal,mi=0,opener,inerted=[];
 var first=function(ci){for(var i=0;i<seq.length;i++)if(seq[i].ci===ci)return i;return 0;};
 var fill=function(i,dir){var s=seq[i],c=cards[s.ci],img=$('.cvimg img',modal),body=$('.cvimg',modal);img.src=s.src;img.alt=$('.cnm b',c).textContent;$('.cvcap b',modal).textContent=$('.cnm b',c).textContent;$('.cvcap span',modal).textContent=$('.chd',c).textContent;$('.cvn',modal).textContent=('0'+(i+1)).slice(-2)+' / '+('0'+seq.length).slice(-2);body.scrollTop=0;
  if(dir&&!reduced){body.classList.remove('sl-n','sl-p');void body.offsetWidth;body.classList.add(dir>0?'sl-n':'sl-p');}};
 var go=function(d){mi=(mi+d+seq.length)%seq.length;fill(mi,d);};
 var build=function(){modal=document.createElement('div');modal.className='cvm';modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','인플루언서 상세 이미지');
  modal.innerHTML='<div class="cvb"><button type="button" class="cvclose" aria-label="닫기"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l12 12M16 4L4 16"/></svg></button><div class="cvimg" aria-live="polite"><img alt="" draggable="false"></div><div class="cvcap"><b></b><span></span></div><span class="cvn"></span><button type="button" class="cvp" aria-label="이전"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12.5 4L6.5 10l6 6"/></svg></button><button type="button" class="cvnx" aria-label="다음"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7.5 4l6 6-6 6"/></svg></button></div>';
  document.body.appendChild(modal);
  $('.cvclose',modal).addEventListener('click',close);$('.cvp',modal).addEventListener('click',function(){go(-1);});$('.cvnx',modal).addEventListener('click',function(){go(1);});
  modal.addEventListener('click',function(e){if(e.target===modal)close();});
  modal.addEventListener('keydown',function(e){if(e.key==='Tab'){var f=$$('button',modal),k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
  document.addEventListener('keydown',function(e){if(modal.hidden)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='ArrowRight'){e.preventDefault();go(1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}});
  var sx=0,sy=0,dn=false,bx=$('.cvb',modal);bx.addEventListener('pointerdown',function(e){dn=true;sx=e.clientX;sy=e.clientY;});window.addEventListener('pointerup',function(e){if(!dn)return;dn=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?1:-1);});};
 var open=function(ci,op){if(!modal)build();opener=op;mi=first(ci);fill(mi,0);modal.hidden=false;void modal.offsetWidth;modal.classList.add('on');document.body.classList.add('rvo');MO=true;
  inerted=[];Array.prototype.forEach.call(document.body.children,function(el){if(el!==modal&&el.tagName!=='SCRIPT'&&!el.hasAttribute('inert')){el.setAttribute('inert','');inerted.push(el);}});$('.cvclose',modal).focus();};
 var close=function(){if(!modal||modal.hidden)return;modal.classList.remove('on');document.body.classList.remove('rvo');inerted.forEach(function(el){el.removeAttribute('inert');});inerted=[];setTimeout(function(){modal.hidden=true;},reduced?0:320);MO=false;if(opener&&document.body.contains(opener)){RST=true;opener.focus({preventScroll:true});setTimeout(function(){RST=false;},80);}};
 var moved=false,cidx=function(c){return cards.indexOf(c);};
 var activate=function(c){var i=cidx(c);if(i<0){var n=c.getAttribute('data-n');for(var q=0;q<cards.length;q++)if(cards[q].getAttribute('data-n')===n)i=q;}open(i,c);};
 rail.addEventListener('click',function(e){var c=e.target.closest('.cc');if(!c||moved){moved=false;return;}activate(c);});
 rail.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var c=e.target.closest('.cc');if(!c)return;e.preventDefault();activate(c);});
 var init=function(){if(inited)return;inited=true;if(cards.length<4||reduced)return;
  var track=document.createElement('div');track.className='rtrack';while(rail.firstChild)track.appendChild(rail.firstChild);rail.appendChild(track);rail.classList.add('rmq');
  var clones=cards.map(function(c){var k=c.cloneNode(true);k.classList.add('rclone');k.setAttribute('aria-hidden','true');k.setAttribute('tabindex','-1');k.removeAttribute('role');k.removeAttribute('aria-label');return k;});clones.forEach(function(k){track.appendChild(k);});
  var x=0,speed=72,hover=false,drag=false,user=false,vis=false,hold=0,last=0,raf=0;
  var cyc=function(){return clones[0].offsetLeft-cards[0].offsetLeft;};
  var wrap=function(){var c=cyc();if(c>0){while(x<=-c)x+=c;while(x>0)x-=c;}};
  var paint=function(){track.style.transform='translate3d('+x+'px,0,0)';};
  var tick=function(t){raf=requestAnimationFrame(tick);if(!last)last=t;var dt=Math.min(64,t-last);last=t;if(hover||drag||user||MO||document.hidden||t<hold)return;x-=speed*dt/1000;wrap();paint();};
  var io=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf){last=0;raf=requestAnimationFrame(tick);}else if(!vis&&raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'120px'});io.observe(rail);
  rail.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true;});rail.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false;});
  rail.addEventListener('focusin',function(){if(RST)return;hover=true;});rail.addEventListener('focusout',function(){hover=false;});
  var sx=0,sy=0,bx=0,dn=false,lock=null;
  rail.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;dn=true;moved=false;lock=null;sx=e.clientX;sy=e.clientY;bx=x;});
  window.addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(lock===null&&(Math.abs(dx)>6||Math.abs(dy)>6))lock=Math.abs(dx)>Math.abs(dy)?'x':'y';if(lock==='y'){dn=false;return;}if(lock==='x'){moved=true;drag=true;x=bx+dx;wrap();paint();rail.classList.add('drag');}});
  var up=function(){if(!dn)return;dn=false;if(drag){drag=false;rail.classList.remove('drag');hold=performance.now()+900;}};window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  rail.addEventListener('dragstart',function(e){e.preventDefault();});
  var pb=document.createElement('button');pb.type='button';pb.className='rpause';pb.setAttribute('aria-pressed','false');pb.innerHTML='<span class="ri" aria-hidden="true"></span><span class="rt">자동 롤링 일시정지</span>';var row=document.createElement('div');row.className='rrow';rail.parentNode.insertBefore(row,rail.nextSibling);row.appendChild(pb);
  pb.addEventListener('click',function(){user=!user;pb.setAttribute('aria-pressed',user);pb.classList.toggle('on',user);$('.rt',pb).textContent=user?'자동 롤링 재생':'자동 롤링 일시정지';});
  window.addEventListener('resize',function(){wrap();paint();});};
 window.__cvInit=init;})();

$$('.rtabs button').forEach(function(b){b.addEventListener('click',function(){$$('.rtabs button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b?'true':'false');});var celeb=b.getAttribute('data-t')==='celeb',sec=b.closest('.rev'),cv=sec&&$('.cvis',sec);if(sec)sec.classList.toggle('is-celeb',celeb);if(cv)cv.hidden=!celeb;if(celeb&&window.__cvInit)window.__cvInit();});});   /* 고객 리뷰 ↔ 셀럽 리뷰 전환 */
/* ---------- 모바일 메뉴 / 퀵메뉴(+) / TOP / 하단 CTA 바 ---------- */
var mdt=$('.mddt');if(mdt)mdt.addEventListener('click',function(){var o=mdt.getAttribute('aria-expanded')!=='true';mdt.setAttribute('aria-expanded',String(o));mdt.parentNode.classList.toggle('open',o);});
var mn=$('.menu');$$('[data-menu]').forEach(function(b){b.addEventListener('click',function(){mn.classList.toggle('open');});});
var mq=$('.mq');if(mq){var fab=$('.fab',mq),scrim=$('.scrim',mq);var tg=function(f){var o=(f===undefined)?!mq.classList.contains('open'):f;mq.classList.toggle('open',o);$('.p',fab).style.display=o?'none':'block';$('.x',fab).style.display=o?'block':'none';};
  fab.addEventListener('click',function(){tg()});scrim.addEventListener('click',function(){tg(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});}
$$('[data-top]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});});});
var bar=$('.mbar');if(bar){var onS=function(){var on=window.scrollY>(window.innerHeight*0.6);bar.classList.toggle('show',on);document.documentElement.classList.toggle('mbar-on',on);};window.addEventListener('scroll',onS,{passive:true});onS();}
/* ---------- 가격 점프 내비: 현재 위치 하단 2px 선 ---------- */
var jl=$$('.jump a');if(jl.length&&'IntersectionObserver' in window){var secs=jl.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  var spy=function(){var y=window.scrollY+150,cur=0;secs.forEach(function(s,i){if(s.offsetTop<=y)cur=i;});jl.forEach(function(a,i){a.classList.toggle('on',i===cur)});};window.addEventListener('scroll',spy,{passive:true});spy();}
/* ---------- 지도: 클릭 시 활성 ---------- */
/* ---------- 전후 사진 확대(라이트박스, ESC·화살표) ---------- */
var lb,lbList=[],lbI=0,lastFocus=null;
function lbBuild(){lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','전후 사진 확대');
  lb.innerHTML='<span class="ct"></span><button class="x" aria-label="닫기"><svg viewBox="0 0 22 22" stroke="currentColor" stroke-width="2"><path d="M3 3l16 16M19 3L3 19"/></svg></button><button class="pv" aria-label="이전"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3L6 11L14 19"/></svg></button><button class="nx" aria-label="다음"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3L16 11L8 19"/></svg></button><div class="pair"><figure><img alt="시술 전"><figcaption>Before</figcaption></figure><figure><img alt="시술 후"><figcaption>After</figcaption></figure></div><div class="cap"></div>';
  document.body.appendChild(lb);
  $('.x',lb).addEventListener('click',lbClose);$('.pv',lb).addEventListener('click',function(){lbGo(-1)});$('.nx',lb).addEventListener('click',function(){lbGo(1)});
  lb.addEventListener('click',function(e){if(e.target===lb)lbClose();});}
function lbShow(){var d=lbList[lbI];var im=$$('img',lb);im[0].src=d.b;im[1].src=d.a;im[0].alt=d.cat+' 시술 전';im[1].alt=d.cat+' 시술 후';$('.cap',lb).innerHTML=d.cap;$('.ct',lb).textContent=(lbI+1)+' / '+lbList.length;
  $('.pv',lb).style.display=$('.nx',lb).style.display=lbList.length>1?'grid':'none';}
function lbGo(d){lbI=(lbI+d+lbList.length)%lbList.length;lbShow();}
function lbOpen(list,i){if(!lb)lbBuild();lbList=list;lbI=i;lastFocus=document.activeElement;lbShow();lb.classList.add('open');document.body.classList.add('lbo');$('.x',lb).focus();}
function lbClose(){lb.classList.remove('open');document.body.classList.remove('lbo');if(lastFocus&&lastFocus.focus)lastFocus.focus();}
document.addEventListener('keydown',function(e){if(!lb||!lb.classList.contains('open'))return;if(e.key==='Escape')lbClose();else if(e.key==='ArrowLeft')lbGo(-1);else if(e.key==='ArrowRight')lbGo(1);else if(e.key==='Tab'){var f=$$('button',lb).filter(function(b){return b.style.display!=='none'});var i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
function cardData(c){var im=$$('img',c).slice(0,2);var isCase=c.classList.contains('case');var name,cat;if(isCase){name=($('.cap small',c)||{textContent:''}).textContent;cat=(($('.cap b',c)||{textContent:''}).textContent||'').trim();}else{name=($('.cp small',c)||{textContent:''}).textContent;var b=$('.cp b',c);cat=b?b.childNodes[0].textContent.trim():'';}return {b:im[0].currentSrc||im[0].src,a:im[1].currentSrc||im[1].src,cat:cat,cap:'<b>'+(name||cat)+'</b>'+(name?'<small>'+cat+'</small>':'')};}
function bindLB(sel,ctx){$$(sel).forEach(function(t){t.setAttribute('tabindex','0');t.setAttribute('role','button');t.setAttribute('aria-label','전후 사진 크게 보기');
  var open=function(){var card=t.closest('.case,.bcard');var root=card.closest(ctx);var all=$$('.case:not(:has(.slot)),.bcard',root).filter(function(c){return !c.hidden&&!c.classList.contains('clone')&&!c.closest('[hidden]')&&c.offsetParent!==null&&$$('img',c).length>=2;});var i=all.indexOf(card);if(i<0)return;lbOpen(all.map(cardData),i);};
  t.addEventListener('click',open);t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});}
bindLB('.case .ims','.gb,.cases');bindLB('.bcard .im','.bscroll');
/* ---------- 메인 HERO: Checkerboard Stagger Reveal ---------- */
var mh=$('.mhero');
if(mh){var grid=$$('.grid',mh).filter(function(g){return getComputedStyle(g).display!=='none'})[0];var imgs=grid?$$('img',grid):[];
  var seen=store('brokit_intro_v1'),force=/[?&]intro=1/.test(location.search);
  if(imgs.length&&!reduced&&(!seen||force)){
    mh.classList.add('introplay');var timers=[],done=false;var skip=document.createElement('button');skip.className='skip';skip.type='button';skip.textContent='인트로 건너뛰기';mh.appendChild(skip);
    var finish=function(){if(done)return;done=true;timers.forEach(clearTimeout);imgs.forEach(function(im){im.style.transition='opacity 400ms '+EASE;im.style.opacity='.3';});mh.classList.add('fin');mh.classList.add('go');store('brokit_intro_v1','1');};
    var STG=window.innerWidth<768?100:90,maxD=0;imgs.forEach(function(im){maxD=Math.max(maxD,(+im.dataset.r||0)+(+im.dataset.c||0));});
    imgs.forEach(function(im,i){im.style.transition='opacity 700ms '+EASE;timers.push(setTimeout(function(){im.style.opacity='.55';},((+im.dataset.r||0)+(+im.dataset.c||0))*STG));});   /* 좌상단→우하단 대각선 웨이브 */
    var tEnd=maxD*STG+800;
    timers.push(setTimeout(function(){imgs.forEach(function(im){im.style.transition='opacity 800ms '+EASE;im.style.opacity='.3';});mh.classList.add('fin');mh.classList.add('go');},tEnd));
    timers.push(setTimeout(function(){done=true;store('brokit_intro_v1','1');},tEnd+900));
    skip.addEventListener('click',finish);
  }else{mh.classList.add('go');}}
/* ---------- HERO: 랜덤 모자이크 크로스페이드 + 일시정지 (무한 가로 스크롤과 레이어 분리) ---------- */
(function(){if(!mh||reduced)return;var inView=true,userPause=false,busy=0,timer=0,CUR=function(){return $$('.grid',mh).filter(function(g){return getComputedStyle(g).display!=='none'})[0];};
 var first=$('.grid img',mh);if(!first)return;var base=first.getAttribute('src').replace(/main-hero-model-\d+\.webp.*$/,'main-hero-model-');var pool=[];for(var n=1;n<=17;n++)pool.push(('0'+n).slice(-2));
 pool.forEach(function(n){var im=new Image();im.src=base+n+'.webp';});                     /* 기존 17장 사전 로딩(재사용) */
 var idOf=function(el){var m=(el.getAttribute('src')||'').match(/model-(\d+)\.webp/);return m?m[1]:'';};
 var xfade=function(el,id){var src=base+id+'.webp';var ov=new Image();ov.className='mov';ov.alt='';ov.setAttribute('aria-hidden','true');ov.src=src;var b=el.style.opacity||getComputedStyle(el).opacity||'.3';
  (ov.decode?ov.decode():Promise.resolve()).catch(function(){}).then(function(){ov.setAttribute('style',el.getAttribute('style')||'');ov.style.transition='none';ov.style.opacity='0';el.parentNode.insertBefore(ov,el.nextSibling);void ov.offsetWidth;
   var T='opacity 1000ms cubic-bezier(.33,1,.67,1)';ov.style.transition=T;el.style.transition=T;ov.style.opacity=b;el.style.opacity='0';
   setTimeout(function(){el.src=src;el.setAttribute('data-id',id);el.style.transition='none';el.style.opacity=b;void el.offsetWidth;ov.remove();el.style.transition='';busy--;},1060);});};
 var tick=function(){clearTimeout(timer);timer=setTimeout(tick,2500+Math.random()*1000);if(!inView||userPause||document.hidden||!mh.classList.contains('go')||mh.classList.contains('cov')||busy>0)return;
  var g=CUR();if(!g)return;var els=$$('img:not(.mov)',g);var byK={};els.forEach(function(e){(byK[e.dataset.k]=byK[e.dataset.k]||[]).push(e);});var ks=Object.keys(byK);
  var shown={};els.forEach(function(e){shown[idOf(e)]=1;});var N=window.innerWidth<768?1:(Math.random()<.5?2:3);
  for(var i=0;i<N&&ks.length;i++){var k=ks.splice(Math.floor(Math.random()*ks.length),1)[0];var cur=idOf(byK[k][0]);var cand=pool.filter(function(x){return !shown[x]&&x!==cur;});if(!cand.length)cand=pool.filter(function(x){return x!==cur;});var id=cand[Math.floor(Math.random()*cand.length)];shown[id]=1;
   byK[k].forEach(function(el){busy++;xfade(el,id);});}};      /* 복제 트랙까지 같은 셀(data-k)에 동시 적용 → 반복 경계에서 이미지 불일치 없음 */
 timer=setTimeout(tick,3200);
 if('IntersectionObserver' in window){new IntersectionObserver(function(es){inView=es[0].isIntersecting;mh.classList.toggle('off',!inView);}).observe(mh);}
 document.addEventListener('visibilitychange',function(){mh.classList.toggle('off',document.hidden||!inView);});

})();
/* ---------- 위챗 QR 팝업 ---------- */
(function(){var t=document.querySelectorAll('[data-wechat]');if(!t.length)return;var d=document.createElement('div');d.className='wcm';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','위챗 QR 코드');d.innerHTML='<div class="wcb"><button type="button" class="wcx" aria-label="닫기">×</button><img src="/brokit-tw-review/assets/05_채널/qr/qr-wechat.png" alt="위챗 QR 코드" width="240" height="240"><p class="wt">QR 코드를 스캔해 친구로 추가해 주세요.</p><p class="wi">WeChat ID · <b>brokit</b></p></div>';document.body.appendChild(d);var last;var close=function(){d.hidden=true;document.body.classList.remove('wco');if(last&&last.focus)last.focus();};t.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();last=a;d.hidden=false;document.body.classList.add('wco');d.querySelector('.wcx').focus();});});d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('wcx'))close();});document.addEventListener('keydown',function(e){if(!d.hidden&&e.key==='Escape')close();});})();

/* ---------- 상세 전후 사진 캐러셀 ---------- */
(function(){$$('.car').forEach(function(car){var sc=$('.cases',car),cs=$$('.case',sc),cn=$('.cn b',car),bar=$('.ctr i',car),ctl=$('.cctl',car);if(!sc||cs.length<1)return;var step=function(){var c=cs[0];return c.getBoundingClientRect().width+(parseFloat(getComputedStyle(sc).columnGap)||parseFloat(getComputedStyle(sc).gap)||12);};
 var upd=function(){var mx=Math.max(1,sc.scrollWidth-sc.clientWidth);var ov=sc.scrollWidth>sc.clientWidth+2;ctl.classList.toggle('off',!ov);var f=Math.min(1,Math.max(0,sc.scrollLeft/mx));if(cn)cn.textContent=('0'+(Math.round(f*(cs.length-1))+1)).slice(-2);if(bar)bar.style.transform='scaleX('+Math.max(.06,f).toFixed(3)+')';};
 var go=function(d){sc.scrollBy({left:d*step(),behavior:reduced?'auto':'smooth'});};
 $('.ca .p',car).addEventListener('click',function(){go(-1)});$('.ca .n',car).addEventListener('click',function(){go(1)});
 sc.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);sc.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}});
 /* PC 마우스 드래그 */
 var dn=false,sx=0,sl=0,mv=false;sc.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=true;mv=false;sx=e.clientX;sl=sc.scrollLeft;});window.addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-sx;if(Math.abs(dx)>6){mv=true;sc.style.scrollSnapType='none';sc.scrollLeft=sl-dx;}});window.addEventListener('pointerup',function(){if(!dn)return;dn=false;sc.style.scrollSnapType='';if(mv){var s=step();sc.scrollTo({left:Math.round(sc.scrollLeft/s)*s,behavior:'smooth'});}});sc.addEventListener('click',function(e){if(mv){e.stopPropagation();e.preventDefault();mv=false;}},true);
 upd();setTimeout(upd,400);});})();

/* ---------- 모바일 Services: 카테고리 선택 ---------- */
(function(){var g=$('.mgrid');if(!g)return;var tabs=$$('.mc',g),ps=$$('.mp');var sel=function(i,focus){tabs.forEach(function(t,j){var on=j===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});ps.forEach(function(p,j){var on=j===i;p.classList.toggle('on',on);p.setAttribute('aria-hidden',!on);var l=$('a',p);if(l)l.tabIndex=on?0:-1;});if(focus)tabs[i].focus();};tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i);});t.addEventListener('keydown',function(e){var n=tabs.length,d=0;if(e.key==='ArrowRight')d=1;else if(e.key==='ArrowLeft')d=-1;else if(e.key==='ArrowDown')d=4;else if(e.key==='ArrowUp')d=-4;else if(e.key==='Home'){e.preventDefault();sel(0,true);return;}else if(e.key==='End'){e.preventDefault();sel(n-1,true);return;}if(d){e.preventDefault();var k=i+d;if(k>=0&&k<n)sel(k,true);}});});})();

})();
