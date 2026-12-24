// Black cover from the first paint, so the page doesn't flash before the logo intro.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/nointro/.test(location.hash)){document.documentElement.classList.add('pre');setTimeout(()=>document.documentElement.classList.remove('pre'),6000)}
