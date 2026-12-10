(() => {
 const menu=document.getElementById('menu'),navigation=document.getElementById('navigation');function closeMenu(){menu.setAttribute('aria-expanded','false');navigation.classList.remove('open')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open)});navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 const header=document.getElementById('topbar'),progress=document.getElementById('progress');let scrollPending=false;function onScroll(){header.classList.toggle('scrolled',window.scrollY>10);const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?Math.min(100,Math.max(0,scrollY/total*100)):0)+'%';scrollPending=false}window.addEventListener('scroll',()=>{if(!scrollPending){requestAnimationFrame(onScroll);scrollPending=true}},{passive:true});onScroll();
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
})();

(() => {
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const stage=document.querySelector('.stage');if(!stage)return;
 let raf=false;function upd(){const r=stage.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(innerHeight/2-(r.top+r.height/2))/innerHeight));stage.style.setProperty('--p',p.toFixed(3));raf=false}
 addEventListener('scroll',()=>{if(!raf){raf=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
