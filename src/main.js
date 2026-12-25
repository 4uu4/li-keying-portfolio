import { projects } from './projects.js';
import { stageIllustration } from './illustrations.js';
import { setupDial } from './dial.js';
import { gsap, ScrollTrigger, isReduced, scrollToTarget, refreshLayout, observeAssets, opening, setupScrollEffects } from './motion.js';
import { mountPrototype } from './prototypes.js';

const $=s=>document.querySelector(s);
history.scrollRestoration='manual';
const portfolio=$('.portfolio-content'), casePage=$('.case-page');
const dial=$('#dial');
const count=projects.length;
let route=location.hash, mode='portfolio', caseIndex=-1, transitioning=false, progressTrigger;
const reducedDuration=n=>isReduced()?0:n;
const projectDial=setupDial(i=>openCase(i));
function select(i,options){projectDial.select(i,options);}
function measure(){projectDial.measure();}
const details=[
  {steps:['设置任务分类','通道配置分组','连接与校准状态'],check:'检查设置入口和状态反馈是否清晰。',rationale:'设置流程需要让任务入口、通道配置与当前设备状态建立清晰的对应关系。'},
  {steps:['输入使用情境','匹配评论标签','呈现需求覆盖度'],check:'检查筛选结果是否能解释需求匹配。',rationale:'同一条评价对不同使用者的参考价值可能不同。情境筛选让用户可以查看相关评论并调整选择。'},
  {steps:['梳理企业内容','组织导航层级','实现页面与跳转'],check:'检查访客能否找到目标产品。',rationale:'官网同时承担品牌介绍与产品信息展示。按访客的查找路径组织内容，可以让导航与页面对应。'},
  {steps:['识别场地条件','划分游玩场景','组织设施与动线'],check:'检查设施布局与游玩路径是否协调。',rationale:'游乐体验需要同时考虑场地条件、活动类型和游客移动路径。'},
  {steps:['识别冲动场景','设置回合任务','反馈选择与进度'],check:'检查任务和进度反馈是否容易理解。',rationale:'短回合任务为用户留出重新判断的时间，并保留选择下一步的空间。'},
  {steps:['识别独处需求','整理空间条件','筛选适合的空间'],check:'检查空间信息是否便于比较。',rationale:'独处需求会随学习、休息等场景变化。以空间条件和个人偏好组织筛选路径，可以帮助学生比较可选空间。'}
];
function renderCase(i){
  caseIndex=i;
  const p=projects[i],next=projects[(i+1)%count];
  const detailIndex={'01':0,'02':1,'03':2,'04':3,'05':4,'07':5}[p.id];
  const d=details[detailIndex]||{
    steps:['识别使用场景','梳理需求与机制','展示方案'],
    check:'检查方案是否回应使用需求。',
    rationale:p.pain
  };
  casePage.innerHTML=`<div class="case-toolbar">
    <button class="return-pill" type="button" data-return><span>← 返回项目目录</span><small>02 / 全部项目 · ESC</small></button>
    <div class="case-toolbar-info"><span>${p.cn}</span><span class="mono">${p.id} / ${String(count).padStart(2,'0')} · <b data-percent>0%</b></span></div>
    <div class="reading-track"><span></span></div><div class="entry-scan"></div></div>
    <div class="case-inner section-pad"><header class="case-heading"><p class="eyebrow mono">PROJECT ${p.id} / ${p.category}</p>
    <h1 tabindex="-1">${p.cn}</h1><p class="case-lede">${p.subtitle}</p><p class="project-tags">${p.tags.join(' · ')}</p></header>
    <figure class="case-cover"><img src="${p.detailImageUrl||p.imageUrl}" alt="${p.cn}项目展示"><figcaption class="mono">FIG. 01 / ${p.title}</figcaption></figure>
    <div class="case-sections">
    <section class="case-section"><p class="eyebrow mono">01 / CONTEXT</p><div><h2>项目背景</h2><p>${p.description}</p></div></section>
    <section class="case-section"><p class="eyebrow mono">02 / INSIGHT</p><div><h2>痛点洞察</h2><p>${p.pain}</p><p>${d.rationale}</p></div></section>
    <section class="case-section"><p class="eyebrow mono">03 / MECHANISM</p><div><h2>机制拆解</h2><p>${p.mechanism}</p>
    <ol class="case-flow">${d.steps.map((s,n)=>`<li><span class="mono">0${n+1}</span>${s}</li>`).join('')}</ol></div></section>
    <section class="case-section"><p class="eyebrow mono">04 / PROTOTYPE</p><div><h2>原型验证</h2><p>${p.prototype}</p><p class="prototype-note">${d.check}</p>
    ${['01','02','05'].includes(p.id)?'<div class="embedded-prototype"></div>':''}</div></section></div>
    <footer class="case-footer"><button type="button" class="text-button" data-return>← 返回项目目录</button>
    <button type="button" class="text-button" data-next="${(i+1)%count}">下一个项目：${next.cn} →</button></footer></div>`;
  const demo=casePage.querySelector('.embedded-prototype');if(demo)mountPrototype(demo,p.id);
  observeAssets(casePage);
  progressTrigger?.kill();
  const bar=casePage.querySelector('.reading-track span'),percent=casePage.querySelector('[data-percent]');
  progressTrigger=ScrollTrigger.create({trigger:casePage,start:'top top',end:'bottom bottom',
    onUpdate:self=>{gsap.set(bar,{scaleX:self.progress});percent.textContent=Math.round(self.progress*100)+'%';}});
}
const caseHash=i=>'#case/'+projects[i].id;
function indexFromHash(hash){return projects.findIndex(p=>hash==='#case/'+p.id);}
function showCase(i,{animate=true}={}){
  mode='case';caseIndex=i;
  portfolio.hidden=true;casePage.hidden=false;document.body.classList.add('case-open');
  renderCase(i);scrollToTarget(0,{immediate:true});
  const inner=casePage.querySelector('.case-inner'),scan=casePage.querySelector('.entry-scan');
  gsap.set(inner,{clearProps:'all'});
  if(animate&&!isReduced()){
    gsap.fromTo(inner,{opacity:0,y:28},{opacity:1,y:0,duration:.5,ease:'power3.out',clearProps:'transform'});
    gsap.fromTo(scan,{scaleX:0,opacity:1},{scaleX:1,opacity:0,duration:.38,ease:'power2.inOut'});
  }
  casePage.querySelector('h1').focus({preventScroll:true});
  refreshLayout();
}
function showPortfolio({target='#dial',index=projectDial.selected,animate=true}={}){
  progressTrigger?.kill();progressTrigger=undefined;
  mode='portfolio';caseIndex=-1;
  document.body.classList.remove('case-open');casePage.hidden=true;portfolio.hidden=false;
  gsap.set(portfolio,{clearProps:'opacity,transform'});
  select(index,{immediate:true});measure();refreshLayout();
  const el=$(target)||dial;
  scrollToTarget(el,{offset:-($('.site-header').offsetHeight+8),immediate:true});
  if(animate&&!isReduced())gsap.fromTo(portfolio,{opacity:0,y:12},{opacity:1,y:0,duration:.38,ease:'power2.out',clearProps:'transform'});
}
function openCase(i){
  if(transitioning)return;
  transitioning=true;
  history.replaceState({...history.state,project:projectDial.selected},'','#dial');
  history.pushState({caseFromDial:true,project:i},'',caseHash(i));route=location.hash;
  gsap.to(portfolio,{opacity:0,duration:reducedDuration(.18),onComplete:()=>{showCase(i);transitioning=false;}});
}
function returnToDial(){
  if(mode!=='case'||transitioning)return;
  const index=caseIndex;
  if(history.state?.caseFromDial){
    transitioning=true;
    gsap.to(casePage,{opacity:0,duration:reducedDuration(.18),onComplete:()=>{
      gsap.set(casePage,{clearProps:'opacity'});transitioning=false;history.back();
    }});
  } else {
    history.replaceState({project:index},'','#dial');route=location.hash;
    transitioning=true;
    gsap.to(casePage,{opacity:0,duration:reducedDuration(.18),onComplete:()=>{
      gsap.set(casePage,{clearProps:'opacity'});showPortfolio({index});transitioning=false;
    }});
  }
}
function navigateFromHistory(){
  const hash=location.hash, i=indexFromHash(hash);
  if(hash===route)return;
  route=hash;
  const previousCase=caseIndex;
  if(i>=0){showCase(i);return;}
  if(mode==='case'){
    const index=previousCase>=0?previousCase:(history.state?.project??projectDial.selected);
    // Let the browser finish its fragment navigation before restoring the dial.
    setTimeout(()=>showPortfolio({target:'#dial',index}),0);return;
  }
  const target=['#hero','#dial','#trajectory','#about'].includes(hash)?hash:'#hero';
  scrollToTarget($(target),{offset:-($('.site-header').offsetHeight+8),immediate:true});
}
document.addEventListener('click',e=>{
  const open=e.target.closest('[data-open-case]');
  if(open){openCase(projectDial.selected);return;}

  if(e.target.closest('[data-return]')){returnToDial();return;}
  const next=e.target.closest('[data-next]');
  if(next){
    if(transitioning)return;
    const i=Number(next.dataset.next);transitioning=true;
    history.replaceState({caseFromDial:!!history.state?.caseFromDial,project:i},'',caseHash(i));route=location.hash;
    gsap.to(casePage,{opacity:0,duration:reducedDuration(.18),onComplete:()=>{
      gsap.set(casePage,{clearProps:'opacity'});showCase(i);transitioning=false;
    }});return;
  }
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const hash=a.getAttribute('href');
  if(!['#hero','#dial','#trajectory','#about'].includes(hash))return;
  e.preventDefault();
  if(mode==='case'){returnToDial();return;}
  if(location.hash!==hash){history.pushState({project:projectDial.selected},'',hash);route=hash;}
  scrollToTarget($(hash),{offset:-($('.site-header').offsetHeight+8)});
  $('.chapter-nav').classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='case'){e.preventDefault();returnToDial();}});
window.addEventListener('popstate',navigateFromHistory);
window.addEventListener('hashchange',navigateFromHistory);
window.addEventListener('resize',()=>{measure();refreshLayout();});
document.querySelectorAll('[data-stage-art]').forEach((el,i)=>{
  el.innerHTML=stageIllustration(el.dataset.stageArt)+`<svg class="porthole-type" viewBox="0 0 220 220" aria-hidden="true"><defs><path id="porthole-circle-${i}" d="M110 110m-103 0a103 103 0 1 1 206 0a103 103 0 1 1 -206 0"/></defs><text><textPath href="#porthole-circle-${i}">PEOPLE · SPACE · SYSTEMS · EXPERIENCE · </textPath></text></svg>`;
});
const links=[...document.querySelectorAll('.nav-link')];
const nav=$('.chapter-nav');
const indicator=document.createElement('span');
indicator.className='nav-indicator';indicator.setAttribute('aria-hidden','true');nav.prepend(indicator);
function moveIndicator(animate=true){
  const active=nav.querySelector('.is-active');if(!active||!active.offsetWidth)return;
  const x=active.offsetLeft,y=active.offsetTop;
  gsap.to(indicator,{x,y,width:active.offsetWidth,height:active.offsetHeight,duration:animate&&!isReduced()?.4:0,ease:'power3.out',overwrite:true});
}
links.forEach(a=>{
  const el=$(a.hash);
  ScrollTrigger.create({trigger:el,start:'top 35%',end:'bottom 35%',onToggle:self=>{
    if(self.isActive){links.forEach(link=>link.classList.toggle('is-active',link===a));moveIndicator();}
  }});
});
window.addEventListener('resize',()=>moveIndicator(false));
document.fonts?.ready.then(()=>moveIndicator(false));
moveIndicator(false);
const menu=$('.menu-toggle');
menu.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-expanded',String(!open));$('.chapter-nav').classList.toggle('menu-open',!open);
  if(!open)moveIndicator(false);
});
measure();setupScrollEffects();
const initialCase=indexFromHash(location.hash);
if(initialCase>=0)showCase(initialCase,{animate:false});
else {
  opening();
  const initialTarget=['#dial','#trajectory','#about'].includes(location.hash)?$(location.hash):null;
  if(initialTarget)scrollToTarget(initialTarget,{offset:-($('.site-header').offsetHeight+8),immediate:true});
}
observeAssets();

