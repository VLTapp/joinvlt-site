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

  const words=['No excuses.','No audience.','Just work.','Own it.'];let wi=0;const rot=document.getElementById('rot');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{wi=(wi+1)%words.length;rot.textContent=words[wi]},2400);

  const tw=['own your day','five standards','less screen','more life','keep the streak','join vlt'];
  const seq=tw.map((w,i)=>i%3===0?'<b>'+w+'</b>':w).join(' &nbsp;·&nbsp; ');
  document.getElementById('tick').innerHTML=(seq+' &nbsp;·&nbsp; ').repeat(4);



  const links=[...document.querySelectorAll('.rail a')];
  const secs=['top','origin','app','lock','code','join'].map(id=>document.getElementById(id));
  const railUpd=()=>{let cur='top';for(const s of secs){if(s.getBoundingClientRect().top<innerHeight*0.5)cur=s.id}links.forEach(l=>l.classList.toggle('on',l.dataset.s===cur))};
  railUpd();
  const hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('ready'),60));
  const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));el.style.setProperty('--d',Math.min(sib.indexOf(el),6)*0.08+'s');rio.observe(el)});
  const hp=document.querySelector('.hphone'),hbg=document.querySelector('.hero .bg');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps=[...document.querySelectorAll('.step')],shots=[...document.querySelectorAll('.shots img')],dots=[...document.querySelectorAll('.dots i')];let curStep=0;
  const lite=matchMedia('(max-width: 900px), (pointer: coarse)').matches;
const zs=lite?[]:[...document.querySelectorAll('[data-z]')];
  let ticking=false;
  const frame=()=>{ticking=false;const y=scrollY,vh=innerHeight;
    if(!lite&&y<vh*1.3){hp.style.setProperty('--py',(-y*0.12).toFixed(1)+'px');hbg.style.transform='translate3d(0,'+(y*0.25).toFixed(1)+'px,0)'}
    for(const el of zs){const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;
      let p=(vh-r.top)/(vh*0.85);p=p<0?0:p>1?1:p;const e=1-Math.pow(1-p,3);
      el.style.transform='translate3d(0,'+((1-e)*140).toFixed(1)+'px,0) scale('+(0.78+0.22*e).toFixed(4)+')';
      el.style.opacity=el.tagName==='H2'?1:(0.35+0.65*e).toFixed(3)}
    let best=0,bd=1e9;const mid=vh*0.5;
    steps.forEach((s,k)=>{const r=s.getBoundingClientRect();const c=r.top+r.height/2;const d=Math.abs(c-mid);if(d<bd){bd=d;best=k}
      if(!lite){let o=1-Math.max(0,d-vh*0.18)/(vh*0.42);s.style.opacity=(o<0.28?0.28:o>1?1:o).toFixed(3)}});
    if(best!==curStep){curStep=best;shots.forEach((s,k)=>s.classList.toggle('on',k===best));dots.forEach((s,k)=>s.classList.toggle('on',k===best))}
    railUpd()};
  const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
  if(!reduce){addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);frame()}else{addEventListener('scroll',railUpd,{passive:true})}
  const btns=[...document.querySelectorAll('#std button')],bar=document.getElementById('bar'),scN=document.getElementById('scN'),scMsg=document.getElementById('scMsg'),score=document.querySelector('.score'),stk=document.getElementById('streak');
  const MSG=['Day just started. Get moving.','One down. Keep going.','Two in. Stay locked.','Two to go. Finish strong.','One left. Close it out.','Day owned. Go live.'];
  const upd=()=>{const n=btns.filter(b=>b.getAttribute('aria-checked')==='true').length;document.querySelectorAll('.ring .sg').forEach((g,k)=>g.classList.toggle('on',k<n));scN.textContent=n+'/5';scMsg.textContent=MSG[n];score.classList.toggle('done',n===5);stk.textContent=(n===5?13:12)+' days';const em=document.getElementById('scEarn');if(em){const m=n*20,h=Math.floor(m/60),r=m%60;em.textContent=m===0?'+0m':'+'+(h?h+'h':'')+(h&&r?' ':'')+(r?r+'m':'')}};
  btns.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')==='true'?'false':'true');upd()}));upd();

  {const APPS=[['Instagram','Ig'],['TikTok','Tt'],['X','X'],['Snapchat','Sc'],['YouTube','Yt'],['Facebook','Fb'],['Reddit','Rd'],['Netflix','Nf'],['Maps','Mp'],['Camera','Cm'],['Clock','Ck'],['Health','He']];
  const DOCK=[['Phone','Ph'],['Messages','Ms'],['Music','Mu'],['VLT','V']];
  const LOCKABLE=APPS.slice(0,8).map(a=>a[0]);const sel=new Set(['Instagram','TikTok','X','Snapchat','YouTube']);
  const lockSvg='';
  const slug=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'');
  const tile=a=>'<div class="ap" data-n="'+a[0]+'"><div class="ic"><b class="mono">'+a[1]+'</b><img class="ico" alt="" src="'+(a[0]==='VLT'?'img/vlt-icon.png':'img/icons/'+slug(a[0])+'.png')+'" data-opt>'+lockSvg+'</div><span><i class="hg"><svg viewBox="0 0 10 14" width="8" height="11" aria-hidden="true"><path fill="#fff" d="M1 0h8v1.5c0 2-1.6 3.4-3 5.5 1.4 2.1 3 3.5 3 5.5V14H1v-1.5C1 10.5 2.6 9.1 4 7 2.6 4.9 1 3.5 1 1.5z"/></svg></i>'+a[0]+'</span></div>';
  const grid=document.getElementById('grid');grid.innerHTML=APPS.map(tile).join('');document.getElementById('dock').innerHTML=DOCK.map(tile).join('');
  const ial=document.getElementById('ialist');
  const drawList=()=>{ial.innerHTML=LOCKABLE.map(n=>{const m=APPS.find(a=>a[0]===n)[1];return '<button type="button" class="ia-row" role="switch" aria-checked="'+sel.has(n)+'" data-n="'+n+'"><i class="mi"><img alt="" src="img/icons/'+slug(n)+'.png"></i><span>'+n+'</span><i class="tg'+(sel.has(n)?' on':'')+'"></i></button>'}).join('')};
  drawList();
  const cd=document.getElementById('cd'),cdl=document.getElementById('cdl'),pw=document.getElementById('pw'),pf=document.getElementById('pfill');
  const apps=[...grid.querySelectorAll('.ap')];let timers=[];const clr=()=>{timers.forEach(clearTimeout);timers=[]};const at=(ms,f)=>timers.push(setTimeout(f,ms));
  const LIMIT=300,STEP=1300;
  const rows=()=>[...ial.querySelectorAll('.ia-row')];
  const run=()=>{clr();apps.forEach(a=>a.classList.remove('locked','locking'));rows().forEach(r=>r.querySelector('.tg').classList.remove('on'));
    const SEL=LOCKABLE.filter(n=>sel.has(n));const T0=400;pw.classList.remove('zero');cdl.textContent='of 5h limit';
    [297,298,299,300].forEach((m,i)=>at(T0+i*STEP,()=>{cd.textContent=Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m';pf.style.width=(m/LIMIT*100)+'%';if(m>=LIMIT){pw.classList.add('zero');cdl.textContent='limit reached'}}));
    const L=apps.filter(a=>sel.has(a.dataset.n));const t0=T0+3*STEP+300;
    L.forEach((a,i)=>at(t0+i*120,()=>a.classList.add('locked')));
    const T1=t0+L.length*120+1400;SEL.forEach((n,i)=>at(T1+i*420,()=>{const r=ial.querySelector('[data-n="'+n+'"] .tg');r&&r.classList.add('on')}));
    at(T1+SEL.length*420+3500,run)};
  const boxes=[...document.querySelectorAll('.pf .box')];const fit=()=>boxes.forEach(b=>b.style.setProperty('--k',(b.clientWidth/300).toFixed(4)));new ResizeObserver(fit).observe(document.querySelector('.duo2'));fit();
  const dev=document.querySelector('.devwrap');let live=false;
  const sio2=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!live){live=true;run();sio2.disconnect()}},{threshold:.2});sio2.observe(dev);
}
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
