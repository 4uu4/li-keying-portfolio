import { gsap, isReduced } from './motion.js';
import { projects } from './projects.js';

export function setupDial(openCase) {
  const $ = s => document.querySelector(s);
  const stage=$('.project-stage'), zone=$('.dial-wheel-zone'), layout=$('.dial-layout');
  const nodes=$('.dial-nodes'), picker=$('.dial-mobile-picker'), dial=$('#dial');
  zone.setAttribute('data-lenis-prevent','');
  const count=projects.length, wrap=n=>((n%count)+count)%count;
  const moods={'01':'#F5F7FA','04':'#F4F7F3','05':'#F2F2F5','07':'#F0F4F8'};
  const orbit=document.createElementNS('http://www.w3.org/2000/svg','svg');
  orbit.classList.add('orbit-overlay');
  orbit.setAttribute('aria-hidden','true');
  orbit.innerHTML='<path class="orbit-track"/><path class="orbit-connector"/><circle class="orbit-dot" r="5"/>';
  layout.append(orbit);
  let selected=0, value=0, target=0, velocity=0, frame=0, lastTime=0;
  let wheelDistance=0,lastWheel=0,drag=null,suppressClick=false;
  let box,zoneLeft=0;
  const items=Array.from({length:5},()=>{
    const b=document.createElement('button');
    b.type='button';b.className='dial-node';nodes.append(b);return b;
  });
  projects.forEach((p,i)=>{
    const b=document.createElement('button');
    b.type='button';b.className='mobile-project';
    b.innerHTML=`<img src="${p.sliceImageUrl}" alt=""><span>${p.id} · ${p.short}</span>`;
    b.addEventListener('click',()=>select(i));picker.append(b);
  });
  function render(animate) {
    const p=projects[selected];
    dial.style.setProperty('--mood',moods[p.id]||'#FAF9F5');
    stage.innerHTML=`<button type="button" class="stage-visual" aria-label="查看${p.cn}项目拆解"><img src="${p.imageUrl}" alt="${p.cn}项目图"></button>
      <div class="project-meta"><p class="eyebrow">PROJECT ${p.id} / SELECTED CASE</p>
      <h3>${p.cn}</h3><p class="project-subtitle">${p.subtitle}</p>
      <p class="project-tags">${p.tags.join(' · ')}</p>
      <div class="stage-controls"><div class="stage-actions">
      <button type="button" data-step="-1" aria-label="上一个项目">‹</button>
      <span class="mono">${String(selected+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}</span>
      <button type="button" data-step="1" aria-label="下一个项目">›</button></div>
      <button class="text-button" type="button" data-open-case>查看项目拆解 <span>→</span></button></div></div>`;
    picker.querySelectorAll('button').forEach((b,i)=>{
      b.classList.toggle('is-current',i===selected);b.setAttribute('aria-pressed',String(i===selected));
    });
    const image=stage.querySelector('img'),visual=stage.querySelector('.stage-visual');
    image.addEventListener('load',measure,{once:true});
    visual.addEventListener('click',()=>openCase(selected));
    if(animate&&!isReduced()){
      gsap.fromTo(visual,{scale:.94,y:14,opacity:.25},{scale:1,y:0,opacity:1,duration:.46,ease:'power2.out'});
      gsap.fromTo(stage.querySelector('.project-meta'),{y:10,opacity:.3},{y:0,opacity:1,duration:.4,ease:'power2.out'});
    }
    if(!isReduced()&&matchMedia('(pointer:fine)').matches){
      const rx=gsap.quickTo(image,'rotationX',{duration:.35,ease:'power2.out'});
      const ry=gsap.quickTo(image,'rotationY',{duration:.35,ease:'power2.out'});
      visual.addEventListener('pointermove',e=>{
        const r=visual.getBoundingClientRect();
        rx(-((e.clientY-r.top)/r.height-.5)*4);ry(((e.clientX-r.left)/r.width-.5)*5);
      });
      visual.addEventListener('pointerleave',()=>{rx(0);ry(0);});
    }
    requestAnimationFrame(measure);
  }
  function measure(){
    const r=layout.getBoundingClientRect();
    if(!r.width||!r.height)return;
    box=r;
    zoneLeft=zone.getBoundingClientRect().left-r.left;
    const w=r.width,h=r.height,mid=h/2,R=Math.min(420,zone.clientHeight*.54),cx=zoneLeft+zone.clientWidth-42;
    const points=Array.from({length:65},(_,n)=>{
      const angle=(2-n*4/64)*22*Math.PI/180;
      return `${n?'L':'M'} ${cx-R*Math.cos(angle)} ${mid-R*Math.sin(angle)}`;
    }).join(' ');
    orbit.querySelector('.orbit-track').setAttribute('d',points);
    const img=stage.querySelector('img'),ir=img?.getBoundingClientRect();
    if(ir){
      const ratio=img.naturalWidth&&img.naturalHeight?img.naturalWidth/img.naturalHeight:1;
      const dw=Math.min(ir.width,ir.height*ratio);
      const ex=ir.left+(ir.width+dw)/2-r.left,ey=ir.top+ir.height/2-r.top;
      const sx=cx-R-58;
      orbit.querySelector('.orbit-connector').setAttribute('d',`M ${sx} ${mid} C ${sx-(sx-ex)*.4} ${mid}, ${ex+(sx-ex)*.4} ${ey}, ${ex} ${ey}`);
      const dot=orbit.querySelector('.orbit-dot');
      dot.setAttribute('cx',ex);dot.setAttribute('cy',ey);
    }
    paint();
  }
  function paint(){
    if(!box)return;
    const h=box.height,R=Math.min(420,zone.clientHeight*.54),cx=zone.clientWidth-42,mid=box.height/2;
    const base=Math.round(value);
    items.forEach((b,k)=>{
      const start=base-2;
      const n=start+((k-start)%5+5)%5,rel=n-value,i=wrap(n),p=projects[i],d=Math.abs(rel);
      if(b.dataset.index!==String(i)){
        b.dataset.index=i;b.innerHTML=`<span class="dial-indicator" aria-hidden="true"></span><span class="node-art"><img src="${p.sliceImageUrl}" alt=""></span><span class="node-label"><b class="mono">${p.id}</b><span>${p.short}</span></span>`;
        b.setAttribute('aria-label',p.id+' '+p.short);
      }
      b.dataset.position=n;
      const angle=rel*22*Math.PI/180;
      gsap.set(b,{x:cx-R*Math.cos(angle),y:mid-R*Math.sin(angle),xPercent:-50,yPercent:-50,
        scale:1.12-d*.14,opacity:Math.max(.45,1-d*.22),zIndex:10-Math.round(d*2)});
      b.classList.toggle('is-current',i===selected);b.setAttribute('aria-pressed',String(i===selected));
    });
  }
  function grow(){
    if(isReduced())return;
    const path=orbit.querySelector('.orbit-connector'),len=path.getTotalLength();
    gsap.fromTo(path,{strokeDasharray:len,strokeDashoffset:len},{strokeDashoffset:0,duration:.38,ease:'power2.out'});
    gsap.fromTo(orbit.querySelector('.orbit-dot'),{opacity:0},{opacity:1,duration:.38});
  }
  function tick(time){
    const dt=Math.min(.032,(time-lastTime)/1000||.016);lastTime=time;
    velocity+=(120*(target-value)-20*velocity)*dt;value+=velocity*dt;paint();
    if(Math.abs(target-value)<.001&&Math.abs(velocity)<.01){
      value=target;velocity=0;frame=0;paint();grow();
    }else frame=requestAnimationFrame(tick);
  }
  function select(i,{absolute=false,immediate=false}={}){
    let next=i;
    if(!absolute){
      let d=i-wrap(Math.round(target));
      if(d>count/2)d-=count;if(d< -count/2)d+=count;
      next=Math.round(target)+d;
    }
    const changed=wrap(next)!==selected;
    selected=wrap(next);target=next;
    if(changed){
      const path=orbit.querySelector('.orbit-connector');
      if(!immediate&&!isReduced()){
        const len=path.getTotalLength();
        gsap.to(path,{strokeDasharray:len,strokeDashoffset:len,duration:.12,overwrite:true});
      }
      render(!immediate);
    }
    if(immediate||isReduced()){
      cancelAnimationFrame(frame);frame=0;velocity=0;value=next;paint();
      gsap.set(orbit.querySelector('.orbit-connector'),{clearProps:'strokeDasharray,strokeDashoffset'});
    }else if(!frame){lastTime=performance.now();frame=requestAnimationFrame(tick);}
  }
  function step(d){select(Math.round(target)+d,{absolute:true});}
  nodes.addEventListener('click',e=>{
    const b=e.target.closest('[data-position]');if(b)select(Number(b.dataset.position),{absolute:true});
  });
  zone.addEventListener('wheel',e=>{
    const delta=e.deltaY||e.deltaX;if(!delta)return;
    e.preventDefault();const now=performance.now();
    if(now-lastWheel>180)wheelDistance=0;
    lastWheel=now;wheelDistance+=delta;
    if(Math.abs(wheelDistance)>=55){step(Math.sign(wheelDistance));wheelDistance=0;}
  },{passive:false});
  zone.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    drag={y:e.clientY};suppressClick=false;
  });
  zone.addEventListener('pointermove',e=>{
    if(!drag)return;
    const dy=e.clientY-drag.y;
    if(Math.abs(dy)<32)return;
    suppressClick=true;zone.setPointerCapture(e.pointerId);step(dy<0?1:-1);drag.y=e.clientY;
  });
  ['pointerup','pointercancel','lostpointercapture','pointerleave'].forEach(type=>zone.addEventListener(type,()=>{drag=null;}));
  zone.addEventListener('click',e=>{
    if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}
  },true);
  zone.addEventListener('keydown',e=>{
    if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();step(e.key==='ArrowDown'?1:-1);}
  });
  stage.addEventListener('click',e=>{
    const b=e.target.closest('[data-step]');if(b)step(Number(b.dataset.step));
  });
  window.addEventListener('resize',measure);
  render(false);measure();
  return {select,measure,get selected(){return selected;}};
}
