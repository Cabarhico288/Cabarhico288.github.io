'use strict';
const root = document.documentElement;
root.classList.add('js');
const header = document.querySelector('.site-header');
const progressBar = document.querySelector('.scroll-progress');
const menu = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const hero = document.querySelector('.hero');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 833px) and (pointer: fine)');
const links = [...header.querySelectorAll('a[href^="#"]:not(.brand)')].map(link => ({link, section:document.querySelector(link.hash)})).filter(item => item.section);
let frame = 0;
function updateScroll() {
  frame = 0;
  const range = root.scrollHeight - innerHeight;
  const progress = range > 0 ? Math.max(0, Math.min(1, scrollY/range)) : 0;
  progressBar.style.setProperty('--scroll-progress', progress);
  let current = null;
  for (const item of links) if (item.section.getBoundingClientRect().top <= header.offsetHeight + 100) current = item.link;
  if (progress >= .995 && range > 0) current = links[links.length-1]?.link;
  for (const {link} of links) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function scheduleScroll(){if(!frame) frame = requestAnimationFrame(updateScroll);}
addEventListener('scroll',scheduleScroll,{passive:true});
addEventListener('resize',scheduleScroll);
document.fonts?.ready.then(scheduleScroll);
updateScroll();
function setMenu(open, focusToggle = false){
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  menu.classList.toggle('is-open',open);
  if(focusToggle) toggle.focus();
}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')setMenu(false,true);});
document.addEventListener('click',event=>{if(!header.contains(event.target)&&toggle.getAttribute('aria-expanded')==='true')setMenu(false);});
matchMedia('(min-width: 833px)').addEventListener('change',()=>setMenu(false));
if('IntersectionObserver' in window && !reducedMotion.matches){
  const elements = [...document.querySelectorAll('[data-reveal]')];
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}}
  },{threshold:0,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.skill-grid, .project-grid, .timeline').forEach(group=>{
    group.querySelectorAll('[data-reveal]').forEach((element,index)=>element.style.setProperty('--reveal-delay',`${Math.min(index,3)*90}ms`));
  });
  elements.forEach(element=>{if(element.getBoundingClientRect().top < innerHeight)element.classList.add('reveal-in');else observer.observe(element);});
  root.classList.add('reveal-ready');
  reducedMotion.addEventListener('change',event=>{if(event.matches){observer.disconnect();root.classList.remove('reveal-ready');}});
}
function resetPortrait(){hero.style.setProperty('--pointer-x','0px');hero.style.setProperty('--pointer-y','0px');}
hero.addEventListener('pointermove',event=>{
  if(reducedMotion.matches||!desktop.matches||event.pointerType!=='mouse')return;
  const bounds=hero.getBoundingClientRect();
  hero.style.setProperty('--pointer-x',`${((event.clientX-bounds.left)/bounds.width-.5)*16}px`);
  hero.style.setProperty('--pointer-y',`${((event.clientY-bounds.top)/bounds.height-.5)*8}px`);
},{passive:true});
hero.addEventListener('pointerleave',resetPortrait);
reducedMotion.addEventListener('change',resetPortrait);
desktop.addEventListener('change',resetPortrait);
