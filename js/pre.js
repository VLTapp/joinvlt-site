// The site always opens at the very top, until the visitor scrolls.
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
(()=>{let moved=false;const m=()=>{moved=true},top=()=>{if(!moved)scrollTo({top:0,left:0,behavior:'instant'})};
['wheel','touchmove','keydown','pointerdown'].forEach(e=>addEventListener(e,m,{passive:true}));
addEventListener('DOMContentLoaded',top);addEventListener('load',()=>{top();setTimeout(top,80);setTimeout(top,350)});
addEventListener('pageshow',e=>{if(e.persisted)moved=false;top()})})();
