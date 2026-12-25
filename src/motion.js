import Lenis from '../vendor/lenis.js';
import { gsap } from '../vendor/gsap.js';
import { ScrollTrigger } from '../vendor/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);
export { gsap, ScrollTrigger };

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(min-width: 901px) and (pointer: fine)');
let lenis;
function configureScroll(){
  lenis?.destroy();lenis=undefined;
  if(desktop.matches&&!reduced.matches){
    lenis=new Lenis({autoRaf:false,lerp:.085,smoothWheel:true,anchors:false});
  }
}
configureScroll();
desktop.addEventListener('change',configureScroll);
reduced.addEventListener('change',configureScroll);
gsap.ticker.add(time=>{
  if(lenis){lenis.raf(time*1000);ScrollTrigger.update();}
});

export function isReduced(){return reduced.matches;}
export function scrollToTarget(target,{offset=0,immediate=false}={}){
  if(lenis){
    lenis.resize();
    lenis.scrollTo(target,{offset,immediate:immediate||reduced.matches,force:true,duration:1});
  } else {
    const top=typeof target==='number'?target:target.getBoundingClientRect().top+window.scrollY;
    window.scrollTo({top:top+offset,behavior:immediate||reduced.matches?'instant':'smooth'});
  }
}

let refreshFrame;
export function refreshLayout(){
  cancelAnimationFrame(refreshFrame);
  refreshFrame=requestAnimationFrame(()=>{lenis?.resize();ScrollTrigger.refresh();});
}
export function observeAssets(root=document){
  const images=[...root.querySelectorAll('img')];
  images.forEach(img=>{
    if(!img.complete){img.addEventListener('load',refreshLayout,{once:true});img.addEventListener('error',refreshLayout,{once:true});}
  });
  Promise.resolve(document.fonts?.ready).then(refreshLayout);
  refreshLayout();
}
document.fonts?.addEventListener('loadingdone',refreshLayout);

export function opening(){
  if(reduced.matches)return;
  const timeline=gsap.timeline({defaults:{ease:'power3.out'}});
  timeline.fromTo('.hero-blue',{scaleY:0},{scaleY:1,duration:.5,ease:'power3.inOut',clearProps:'transform'})
    .fromTo('.lk-title-slot',{opacity:0},{opacity:1,duration:.55},.22)
    .fromTo('.hero-meta, .hero-footer, .lk-badge-slot',{opacity:0},{opacity:1,duration:.35},.68);
}

export function setupScrollEffects(){
  const canvas=document.querySelector('.trajectory-canvas');
  const svg=canvas.querySelector('.trajectory-svg');
  const path=svg.querySelector('.trajectory-active');
  svg.querySelector('.trajectory-ghost')?.remove();
  const mask=svg.querySelector('mask');
  mask.innerHTML='<defs><filter id="copy-feather" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="10"/></filter></defs><rect width="1000" height="1600" fill="white"/><g class="trajectory-mask-zones" fill="#2e2e2e" filter="url(#copy-feather)"></g>';
  const zones=mask.querySelector('g');
  function updateMask(){
    const bounds=canvas.getBoundingClientRect();
    if(!bounds.width||!bounds.height)return;
    zones.innerHTML='';
    canvas.querySelectorAll('.stage-copy').forEach(copy=>{
      const r=copy.getBoundingClientRect();
      const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
      for(const [key,value] of Object.entries({
        x:(r.left-bounds.left)/bounds.width*1000-8,
        y:(r.top-bounds.top)/bounds.height*1600-4,
        width:r.width/bounds.width*1000+16,height:r.height/bounds.height*1600+8
      }))rect.setAttribute(key,value);
      zones.append(rect);
    });
  }
  const observer=new ResizeObserver(updateMask);
  observer.observe(canvas);
  document.fonts?.ready.then(updateMask);
  updateMask();
  const length=path.getTotalLength();
  gsap.set(path,{strokeDasharray:length,strokeDashoffset:isReduced()?0:length});
  if(!isReduced())gsap.to(path,{strokeDashoffset:0,ease:'none',
    scrollTrigger:{trigger:canvas,start:'top 80%',end:'bottom 65%',scrub:.6}});
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    gsap.utils.toArray('.trajectory-stage').forEach(el=>{
      gsap.fromTo(el.querySelector('.stage-copy'),{y:22,opacity:.35},{
        y:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 88%',end:'top 55%',scrub:true}
      });
      gsap.fromTo(el.querySelector('.stage-porthole'),{opacity:.3},{opacity:1,ease:'none',
        scrollTrigger:{trigger:el,start:'top 88%',end:'top 55%',scrub:true}});
      gsap.fromTo(el.querySelector('.stage-porthole'),{y:20},{y:-20,ease:'none',
        scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.8}});
    });
  });
}

