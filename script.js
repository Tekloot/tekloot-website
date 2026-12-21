(() => {const root=document.documentElement;const saved=localStorage.getItem('tekloot-theme');if(saved==='light')root.dataset.theme='light';const syncBrand=()=>document.querySelectorAll('.brand img[data-light-src]').forEach(img=>{img.src=root.dataset.theme==='light'?img.dataset.lightSrc:img.dataset.darkSrc||'assets/images/tekloot-logo.png';});document.querySelectorAll('.brand img[data-light-src]').forEach(img=>{img.dataset.darkSrc=img.getAttribute('src');});syncBrand();const theme=document.querySelector('#theme-toggle');theme?.addEventListener('click',()=>{const light=root.dataset.theme!=='light';if(light)root.dataset.theme='light';else delete root.dataset.theme;localStorage.setItem('tekloot-theme',light?'light':'dark');syncBrand();});const menu=document.querySelector('#menu-toggle'),nav=document.querySelector('#site-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});document.querySelector('#year').textContent=new Date().getFullYear();
// Lightweight motion system: progressive reveals, gentle desktop image parallax,
// and builder feedback. All effects respect reduced-motion preferences.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion){
  const revealTargets=document.querySelectorAll('.home-intro,.page-hero,.hero-copy,.hero-art,.showcase-feature,.showcase-side,.home-bottom,.section-head,.feature-card,.content-card,.build-card,.product,.review-card,.builder-controls,.builder-result,.split-band,.guide-reference-card,.component');
  revealTargets.forEach((el,i)=>{el.classList.add('motion-reveal');el.style.setProperty('--reveal-delay',`${Math.min(i%4,3)*75}ms`);});
  document.documentElement.classList.add('motion-ready');
  if('IntersectionObserver' in window){
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});
    revealTargets.forEach(el=>revealObserver.observe(el));
  }else revealTargets.forEach(el=>el.classList.add('is-visible'));
  // Restrict pointer-follow effects to devices with a real, fine pointer.
  if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    document.querySelectorAll('.showcase-image,.hero-art').forEach(panel=>{
      const img=panel.querySelector('img');if(!img)return;
      panel.addEventListener('pointermove',e=>{const r=panel.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;img.style.transform=`translate3d(${x*7}px,${y*7}px,0) scale(1.025)`;});
      panel.addEventListener('pointerleave',()=>{img.style.transform='';});
    });
  }
}
// Give builder totals a brief highlight when their displayed value changes.
const total=document.querySelector('.price-total');
if(total&&!reduceMotion){new MutationObserver(()=>{total.classList.remove('value-updated');void total.offsetWidth;total.classList.add('value-updated');}).observe(total,{childList:true,subtree:true,characterData:true});}
})();