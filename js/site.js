const nointro=/nointro/.test(location.hash);
// Always open at the top so the hero intro plays.
if('scrollRestoration' in history)history.scrollRestoration='manual';
(()=>{const top=()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo({top:0,left:0,behavior:'instant'})};
top();addEventListener('DOMContentLoaded',top);addEventListener('load',top);addEventListener('pageshow',e=>{if(e.persisted)top()})})();
'use strict';
(()=>{const kill=i=>{if(i&&i.tagName==='IMG'&&i.hasAttribute('data-opt'))i.remove()};
document.addEventListener('error',e=>kill(e.target),true);
document.querySelectorAll('img[data-opt]').forEach(i=>{if(i.complete&&!i.naturalWidth)i.remove()});})();
{
  const ov=document.getElementById('overlay'),mb=document.getElementById('menuBtn');
  const setMenu=o=>{ov.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
  mb.addEventListener('click',()=>setMenu(true));
  document.getElementById('closeBtn').addEventListener('click',()=>setMenu(false));
  ov.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  const ck=document.getElementById('clock');
  const tickClock=()=>{try{ck.textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' EST'}catch(e){}};
  tickClock();setInterval(tickClock,1000);

  const words=['Every day.','No excuses.','Your five.','Own it.'];let wi=0;const rot=document.getElementById('rot');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{wi=(wi+1)%words.length;rot.textContent=words[wi]},2400);

  const tw=['own your day','five standards','less screen','more life','keep the streak','join vlt'];
  const seq=tw.map((w,i)=>i%3===0?'<b>'+w+'</b>':w).join(' &nbsp;·&nbsp; ');
  document.getElementById('tick').innerHTML=(seq+' &nbsp;·&nbsp; ').repeat(4);



  const links=[...document.querySelectorAll('.rail a')];
  const secs=['top','origin','app','lock','code','join'].map(id=>document.getElementById(id));
  const railUpd=()=>{let cur='top';for(const s of secs){if(s.getBoundingClientRect().top<innerHeight*0.5)cur=s.id}links.forEach(l=>l.classList.toggle('on',l.dataset.s===cur));document.querySelector('.rail').classList.toggle('dk',cur==='origin'||cur==='code');document.querySelector('.rail').classList.toggle('off',cur==='app'||document.querySelector('.ft2').getBoundingClientRect().top<innerHeight*.62)};
  railUpd();
  const hero=document.querySelector('.hero');
  const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -2% 0px'});
  document.querySelectorAll('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));el.style.setProperty('--d',Math.min(sib.indexOf(el),6)*0.04+'s');rio.observe(el)});
  const hp=document.querySelector('.hphone'),hbg=document.querySelector('.hero .bg');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite=matchMedia('(max-width: 900px), (pointer: coarse)').matches;
const zs=lite?[]:[...document.querySelectorAll('[data-z]')];
  let ticking=false;
  const frame=()=>{ticking=false;const y=scrollY,vh=innerHeight;
    
    for(const el of zs){const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;
      let p=(vh-r.top)/(vh*0.85);p=p<0?0:p>1?1:p;const e=1-Math.pow(1-p,3);
      el.style.transform='translate3d(0,'+((1-e)*140).toFixed(1)+'px,0) scale('+(0.78+0.22*e).toFixed(4)+')';
      el.style.opacity=el.tagName==='H2'?1:(0.35+0.65*e).toFixed(3)}
    railUpd()};
  const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
  if(lite){}else if(!reduce){addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);frame()}else{addEventListener('scroll',railUpd,{passive:true})}
  const btns=[...document.querySelectorAll('#std button')],bar=document.getElementById('bar'),scN=document.getElementById('scN'),scMsg=document.getElementById('scMsg'),score=document.querySelector('.score'),stk=document.getElementById('streak');
  const MSG=['Day just started. Get moving.','One down. Keep going.','Two in. Stay locked.','Two to go. Finish strong.','One left. Close it out.','Day owned. Go live.'];
  const upd=()=>{const n=btns.filter(b=>b.getAttribute('aria-checked')==='true').length;document.querySelectorAll('.ring .sg').forEach((g,k)=>g.classList.toggle('on',k<n));scN.textContent=n+'/5';scMsg.textContent=MSG[n];score.classList.toggle('done',n===5);stk.textContent=(n===5?13:12)+' days';const em=document.getElementById('scEarn');if(em){const m=n*20,h=Math.floor(m/60),r=m%60;em.textContent=m===0?'+0m':'+'+(h?h+'h':'')+(h&&r?' ':'')+(r?r+'m':'')}};
  btns.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')==='true'?'false':'true');upd()}));document.querySelectorAll('.ring .sg').forEach((g,k)=>g.addEventListener('click',()=>btns[k].click()));upd();

  /* app lock: tap an app, it locks, do one thing, it opens */
  {const $=i=>document.getElementById(i),APPS=['Instagram','TikTok','X','Snapchat','YouTube','Facebook','Reddit','Netflix','Maps','Camera','Clock','Health'],DOCK=['Phone','Messages','Music','VLT'],LOCK=APPS.slice(0,8);
  const src=n=>n==='VLT'?'img/vlt-icon-3.png':'img/icons/'+n.toLowerCase()+'.png';
  const tile=(n,t)=>'<'+t+' class="ap" data-n="'+n+'"'+(t==='button'?' type="button" aria-label="'+n+'"':'')+'><div class="ic"><img class="ico" alt="" src="'+src(n)+'"></div><span><i class="hg"><svg viewBox="0 0 10 14" width="8" height="11" aria-hidden="true"><path fill="#fff" d="M1 0h8v1.5c0 2-1.6 3.4-3 5.5 1.4 2.1 3 3.5 3 5.5V14H1v-1.5C1 10.5 2.6 9.1 4 7 2.6 4.9 1 3.5 1 1.5z"/></svg></i>'+n+'</span></'+t+'>';
  $('grid').innerHTML=APPS.map(n=>tile(n,'button')).join('');$('dock').innerHTML=DOCK.map(n=>tile(n,'div')).join('');
  const tiles=[...$('grid').children],by=n=>tiles.find(t=>t.dataset.n===n),ls=$('ls'),btn=$('lbtn'),cap=$('fcap'),pw=$('pw'),home=ls.parentElement.querySelector('.home');
  let cur='Instagram',st='home',T=[];const at=(ms,f)=>T.push(setTimeout(f,ms)),clr=()=>{T.forEach(clearTimeout);T=[]};
  const wid=(b,l,w,c)=>{pw.classList.remove('zero','won');if(c)pw.classList.add(c);$('cd').textContent=b;$('cdl').textContent=l;$('pfill').style.width=w+'%'};
  const label=t=>btn.firstElementChild.textContent=t;
  const ringSvg='<svg viewBox="0 0 176 176" aria-hidden="true">'+[0,1,2,3,4].map(i=>'<circle'+(i===4?' class="last"':'')+' cx="88" cy="88" r="82" pathLength="100" stroke-dasharray="14 86" transform="rotate('+(-82+i*72)+' 88 88)"/>').join('')+'</svg>';
  const pad=o=>'<svg viewBox="0 0 20 20" width="19" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="2.2" fill="currentColor"/><path d="'+(o?'M6.8 9V6.2a3.2 3.2 0 0 1 6.1-1.4':'M6.8 9V6.2a3.2 3.2 0 0 1 6.4 0V9')+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const DO=[['Plan tomorrow','Takes 2 minutes'],['Text a loved one','Takes 1 minute']];
  const until=()=>new Date(Date.now()+12e5).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  function idle(){clr();st='home';ls.classList.remove('on','ok');ls.inert=true;home.inert=false;tiles.forEach(t=>{t.classList.remove('locked');t.classList.toggle('pick',t.dataset.n===cur)});label('Lock '+cur);cap.textContent='Tap any app'}
  function lock(n){clr();cur=n;st='busy';ls.classList.remove('on','ok');ls.inert=true;const t=by(n);tiles.forEach(x=>x.classList.remove('pick','locked'));label('Time is running out');cap.textContent='Your limit is about to hit';
   const g=t.querySelector('.ic').getBoundingClientRect(),p=ls.parentElement.getBoundingClientRect();ls.style.setProperty('--ox',((g.left+g.width/2-p.left)/p.width*100)+'%');ls.style.setProperty('--oy',((g.top+g.height/2-p.top)/p.height*100)+'%');
   ls.innerHTML='<img class="tint" alt="" src="'+src(n)+'"><div class="shade"></div><div class="in"><div class="rg">'+ringSvg+'<img alt="" src="'+src(n)+'"><span class="bd">'+pad(0)+'</span></div><h3>Time’s up.</h3><p>'+n+' is locked until you earn it back.</p><div class="cd"><small>Do one, get 20 minutes</small>'+DO.map((d,i)=>'<div class="rw"><span><b>'+d[0]+'</b><i>'+d[1]+'</i></span><button type="button" data-d="'+i+'">Do it +20m</button></div>').join('')+'</div></div>';
   wid('2m left','of 5h today',4);at(420,()=>wid('1m left','of 5h today',2));at(840,()=>{wid('Time’s up','Apps locked',0,'zero');cap.textContent='Time’s up'});
   LOCK.forEach((k,i)=>at(860+i*45,()=>by(k).classList.add('locked')));
   at(1500,()=>{st='locked';ls.classList.add('on');ls.inert=false;home.inert=true;label('Do one to unlock');cap.textContent=n+' is locked'})}
  function earn(i){if(st!=='locked')return;st='open';ls.classList.add('ok');ls.querySelector('.bd').innerHTML=pad(1);ls.querySelector('h3').textContent='+20 minutes.';ls.querySelector('p').textContent='You did one. '+cur+' is open until '+until()+'.';ls.querySelector('.cd').outerHTML='<button type="button" class="go">Back to home screen</button>';
   wid('20m left',DO[i][0]+' done',100,'won');label('Lock another app');cap.textContent=cur+' is open'}
  const back=()=>{const k=LOCK.indexOf(cur);cur=LOCK[(k+1)%LOCK.length];idle();cap.textContent='Tap another app'};
  $('grid').onclick=e=>{const t=e.target.closest('.ap');if(!t||st==='busy')return;const n=t.dataset.n;if(LOCK.includes(n))lock(n);else{t.classList.remove('no');void t.offsetWidth;t.classList.add('no');cap.textContent=n+' never locks'}};
  ls.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)earn(+b.dataset.d);else back()};
  btn.onclick=()=>{if(st==='home')lock(cur);else if(st==='locked')earn(0);else if(st==='open'){back();at(320,()=>lock(cur))}};
  idle();wid('3m left','of 5h today',6);
  const box=document.querySelector('.pf .box'),fit=()=>box.style.setProperty('--k',(box.clientWidth/300).toFixed(4));new ResizeObserver(fit).observe(box);fit()}

  /* app screens */
  {const $=i=>document.getElementById(i),S=[['Today','today','Know what’s left.','Check one off and the ring lights up.'],['Climb','climb','Level up every week.','Six levels, from Static to Volt.'],['Stats','stats','See your month.','Every day gets its own ring.'],['Widgets','home','Right on your home screen.','Tap it off without opening the app.']];
  $('word').innerHTML=S.map(s=>'<svg viewBox="0 -5 1000 273" preserveAspectRatio="none"><text x="0" y="262.5" font-family="Anton,Impact,sans-serif" font-size="300" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor">'+s[0].toUpperCase()+'</text></svg>').join('');
  $('shots').innerHTML=S.map(s=>'<img draggable="false" src="img/r4/'+s[1]+'.webp" alt="VLT '+s[0]+' screen">').join('');
  $('tabs').innerHTML=S.map(s=>'<button type="button" role="tab">'+s[0]+'</button>').join('');
  const tb=[...$('tabs').children];let c=0;
  const show=i=>{c=Math.max(0,Math.min(3,i));[...$('word').children].forEach((e,k)=>e.classList.toggle('on',k===c));[...$('shots').children].forEach((e,k)=>e.style.transform='translateX('+(k-c)*101+'%)');tb.forEach((e,k)=>e.setAttribute('aria-selected',k===c));$('tabs').style.setProperty('--i',c);$('cap').innerHTML='<b>'+S[c][2]+'</b><span>'+S[c][3]+'</span>'};
  tb.forEach((b,i)=>b.onclick=()=>show(i));show(0);
  let x=null;const dv=document.querySelector('.dev2');dv.onpointerdown=e=>x=e.clientX;dv.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>30)show(c-Math.sign(e.clientX-x));x=null}}
  {const tk=document.querySelector('.ticker div');new IntersectionObserver(e=>{tk.style.animationPlayState=e[e.length-1].isIntersecting?'running':'paused'}).observe(document.querySelector('.ticker'))}
  // hero video: autoplays muted at full quality. If the phone blocks autoplay, the sharp still stays and the first tap starts it.
  {const v=document.querySelector('video[data-v]'),hero=document.querySelector('.hero');
  const play=()=>{v.muted=true;const p=v.play();if(p)p.catch(async e=>{if(e.name==='NotAllowedError'&&!v.dataset.i){v.dataset.i=1;
    // Low Power Mode blocks video autoplay. Safari can still loop the same file as an image, at full quality.
    const im=new Image();im.alt='';im.className='vimg';im.onload=()=>{if(!v.paused)return;v.style.visibility='hidden';v.after(im);v.addEventListener('playing',()=>{im.remove();v.style.visibility=''},{once:true})};im.src=v.querySelector('source')?v.querySelector('source').src:v.src;return}if(e.name==='NotSupportedError'&&!v.dataset.b){v.dataset.b=1;try{const b=await(await fetch('video/hero.mp4')).blob();v.innerHTML='';v.src=URL.createObjectURL(b);v.load();play()}catch(_){}}})};
  new IntersectionObserver(es=>{es[es.length-1].isIntersecting?play():v.pause()},{rootMargin:'200px'}).observe(v);
  ['touchend','click'].forEach(n=>document.addEventListener(n,()=>{if(v.paused){const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)play()}},{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)play()})}
  const f=document.getElementById('f'),msg=document.getElementById('msg');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const em=f.email.value.trim(),nm=f.name.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){msg.textContent='Enter a valid email to get on the list.';f.email.focus();return}
    const body=encodeURIComponent('Add me to VLT early access.\nName: '+nm+'\nEmail: '+em);
    location.href='mailto:crew@joinvlt.app?subject='+encodeURIComponent('VLT early access')+'&body='+body;
    msg.textContent='Your email app should open with a message ready to send. If it doesn’t, email crew@joinvlt.app with "early access".';
  });
}
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion: reduce)'),NS='http://www.w3.org/2000/svg';
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k,out=(x,p=4)=>1-Math.pow(1-cl(x),p);
const vid=document.querySelector('video[data-v]'),ready=()=>document.querySelector('.hero').classList.add('ready');
/* logo reveal: one function of time */
const ring=$('ring'),segs=[],P=[772.1,416.5];
for(let k=0;k<9;k++)for(let i=0;i<5;i++){const c=document.createElementNS(NS,'circle');c.setAttribute('pathLength',100);ring.append(c);segs.push(c)}
function frame(t){
 const q=cl((t-1.3)/.46),e=q*q*(2.2*q-1.2>0?1:1)*q,R=150*(1-e),done=t>=.9,flash=cl(1-(t-.9)/.12);
 const mv=cl((t-1.4)/.42),m=mv*mv*(3-2*mv),x=mix(640,P[0],m),y=mix(360,P[1],m)-Math.sin(m*Math.PI)*34;
 const pop=done&&t<1.25?1+.075*Math.sin(cl((t-.9)/.35)*Math.PI):1;
 ring.setAttribute('opacity',t<1.78?1:0);
 ring.setAttribute('transform',`translate(${x} ${y}) rotate(${-90+330*e*q}) scale(${pop})`);
 const w=mix(30,19,e),glow=done?mix(1,.5,cl((t-.9)/.4)):0;
 segs.forEach((c,n)=>{const k=n/5|0,i=n%5,p=out((t-.08-i*.115)/.36,5),L=mix(12.6*p,20.2,cl((q-.25)/.4)),on=t>=.08+i*.115;
  c.setAttribute('r',Math.max(.1,R));c.setAttribute('stroke-dasharray',`${k?L:12.6} 200`);c.setAttribute('stroke-dashoffset',-(i*20+3.7-(k?cl((q-.25)/.4)*3.7:0)));
  if(k===0){c.setAttribute('stroke','#1C1E26');c.setAttribute('stroke-width',30);c.setAttribute('opacity',done?0:1)}
  else if(k===1){c.setAttribute('stroke',done?(flash>0?'#F6FFD6':'#C9F23A'):'#EFE9DC');c.setAttribute('stroke-width',w);c.setAttribute('opacity',on?1:0)}
  else{c.setAttribute('stroke','#C9F23A');c.setAttribute('stroke-width',w+(k-1)*(k-1)*2.1+(k-1)*5);c.setAttribute('opacity',on?glow*.062:0)}});
 const d=$('dot'),b=cl((t-1.78)/.2),sq=t>=1.78?Math.cos(b*Math.PI*1.5)*(1-b):0;
 d.setAttribute('opacity',t>=1.78?1:0);d.setAttribute('transform',`translate(${x} ${y}) scale(${1.159*(1+.55*sq)} ${1.159*(1-.35*sq)})`);
 const h=cl((t-1.82)/.36);$('hit').setAttribute('cx',P[0]);$('hit').setAttribute('cy',P[1]);$('hit').setAttribute('r',mix(14,96,out(h,3)));$('hit').setAttribute('stroke-width',mix(12,.5,h));$('hit').setAttribute('opacity',t>=1.82?.55*(1-h):0);
 const a=out((t-1.86)/.62,5),v=out((t-1.92)/.66,5),l=mix(P[0]-6,300,a),r=mix(P[0]+6,980,a),s=70*.625;
 $('wipe').setAttribute('points',t<1.86?'0,0 0,0 0,0':`${l+s},290 ${r+s},290 ${r-s},431 ${l-s},431`);
 $('lT').setAttribute('transform',`translate(${mix(-46,0,a)} 0)`);$('lV').setAttribute('transform',`translate(${mix(120,0,v)} 0)`);
}
const intro=$('intro'),isv=intro.querySelector('svg'),END=2.75;let raf;
function play(){
 cancelAnimationFrame(raf);intro.getAnimations({subtree:true}).forEach(a=>a.cancel());
 const tall=innerHeight>innerWidth;isv.setAttribute('viewBox',tall?'372 60 536 600':'0 0 1280 720');
 frame(0);intro.classList.add('on');document.documentElement.classList.remove('pre');$('mark').style.visibility='hidden';document.documentElement.style.overflow='hidden';let t0;
 const tick=ms=>{t0??=ms;const t=(ms-t0)/1000;frame(Math.min(t,END));if(t<END)raf=requestAnimationFrame(tick);else leave()};raf=requestAnimationFrame(tick);
}
function leave(){ /* the logo flies into the menu bar while the black lifts off the video */
 const g=isv.querySelector('#lV').getBoundingClientRect(),T=isv.querySelector('#lT').getBoundingClientRect(),L={x:g.left,y:Math.min(g.top,T.top),w:T.right-g.left},n=$('mark').querySelector('svg').getBoundingClientRect(),k=n.width/L.w;
 const o={duration:620,easing:'cubic-bezier(.76,0,.16,1)',fill:'forwards'};
 isv.animate([{transform:'none'},{transform:`translate(${n.left-L.x*k}px,${n.top-L.y*k}px) scale(${k})`}],o);
 $('dot').animate([{fill:'#C9F23A'},{fill:'#EFE9DC'}],o);
 ready();vid.currentTime=0;vid.play().catch(()=>{});
 intro.querySelector('.bg').animate([{transform:'none'},{transform:'translateY(-101%)'}],o).finished.then(()=>{$('mark').style.visibility='';intro.classList.remove('on');document.documentElement.style.overflow=''}).catch(()=>{});
}
$('mark').onclick=()=>{scrollTo({top:0,behavior:'instant'});play()};
if(!calm.matches&&!nointro)play();else{document.documentElement.classList.remove('pre');ready()}
}
