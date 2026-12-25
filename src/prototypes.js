const needs = ['日常通勤','大容量装电脑','防泼水','百元高性价比'];
const phrases = ['上下班背着轻便，通勤比较方便。','电脑和充电器可以一起放进去。','小雨时表面水珠容易擦掉。','百元以内，日常使用很划算。'];
const reviews = Array.from({length:100},(_,i)=>{
  const mask=[83,68,42,91].reduce((bits,limit,n)=>bits | (((i*37+n*29+(i%7)*17)%100)<limit ? 1<<n : 0),0)||1;
  const tags=needs.map((_,n)=>n).filter(n=>mask & (1<<n));
  return {id:i+1,tags,text:tags.map(n=>phrases[n]).join('')};
});

export function mountPrototype(root,id) {
  if(id==='02') mountShopping(root);
  if(id==='01') mountChannels(root);
  if(id==='05') mountIntervention(root);
}

function mountShopping(root) {
  root.innerHTML=`<h3>购物评论筛选</h3><p>Semir 背包 · ¥76.96 · 100 条模拟评论</p>
    <div class="prototype-chips">${needs.map((n,i)=>`<button type="button" data-need="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
    <p class="prototype-score" aria-live="polite">个人需求匹配度 <strong>—</strong></p>
    <p class="prototype-note">匹配度为所选需求在模拟评论中的覆盖率均值。</p>
    <div class="review-list" aria-live="polite"></div><button type="button" class="text-button" data-more>查看更多评论 ↓</button>`;
  const selected=new Set(); let limit=4;
  function update(){
    const chosen=[...selected], matches=reviews.filter(r=>!chosen.length||chosen.some(n=>r.tags.includes(n)));
    const score=chosen.length?Math.round(chosen.reduce((sum,n)=>sum+reviews.filter(r=>r.tags.includes(n)).length,0)/chosen.length):null;
    root.querySelector('.prototype-score strong').textContent=score===null?'—':score+'%';
    root.querySelector('.review-list').innerHTML=matches.slice(0,limit).map(r=>`<article><small class="mono">#${String(r.id).padStart(3,'0')}</small><p>${r.text}</p></article>`).join('');
    root.querySelector('[data-more]').hidden=limit>=matches.length;
  }
  root.querySelectorAll('[data-need]').forEach(b=>b.addEventListener('click',()=>{
    const n=Number(b.dataset.need);
    if(selected.has(n)) selected.delete(n); else selected.add(n);
    b.setAttribute('aria-pressed',String(selected.has(n)));limit=4;update();
  }));
  root.querySelector('[data-more]').addEventListener('click',()=>{limit+=4;update();});update();
}

function mountChannels(root) {
  root.innerHTML=`<h3>链路与通道状态</h3><p>虚拟界面演示，数值仅用于说明状态反馈。</p>
    <div class="prototype-chips"><button type="button" data-link="0" aria-pressed="true">主控链路</button><button type="button" data-link="1" aria-pressed="false">热备链路</button></div>
    <div class="channels">${Array.from({length:4},(_,i)=>`<label><span class="mono">CH${i+1}</span><input type="range" min="-100" max="100" value="0" aria-label="CH${i+1} 虚拟摇杆"><output>0</output></label>`).join('')}</div>
    <p class="prototype-score" aria-live="polite"><strong data-latency>18 ms</strong> <span data-status>● 校准就绪</span></p>
    <button type="button" class="text-button" data-reset>重置通道 ↺</button>`;
  let link=0;const sliders=[...root.querySelectorAll('input')];
  function update(){
    const values=sliders.map(s=>Number(s.value));
    sliders.forEach(s=>s.nextElementSibling.textContent=s.value);
    root.querySelector('[data-latency]').textContent=(link?32:18)+Math.round(values.reduce((a,v)=>a+Math.abs(v),0)/40)+' ms';
    const ready=values.every(v=>Math.abs(v)<=20), status=root.querySelector('[data-status]');
    status.textContent=ready?'● 校准就绪':'● 等待摇杆回中';status.classList.toggle('pending',!ready);
  }
  root.querySelectorAll('[data-link]').forEach(b=>b.addEventListener('click',()=>{
    link=Number(b.dataset.link);root.querySelectorAll('[data-link]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update();
  }));
  sliders.forEach(s=>s.addEventListener('input',update));
  root.querySelector('[data-reset]').addEventListener('click',()=>{sliders.forEach(s=>s.value='0');update();});
}

function mountIntervention(root) {
  const tasks=[['先暂停一下','深呼吸一次，给自己几秒钟。'],['辨认当前需求','想想自己现在是否需要用餐。'],['选择下一步','可以先休息，也可以决定继续用餐。']];
  let round=-1;
  function render(){
    root.innerHTML=`<h3>冲动干预演示</h3><p>模拟深夜打开外卖的三回合任务。</p>
      <div class="demo-progress"><span style="transform:scaleX(${Math.max(0,round)/3})"></span></div>
      <p class="mono">${round<0?'准备开始':round===3?'任务完成':'回合 '+(round+1)+' / 3'}</p>
      <div class="task-content"><h4>${round<0?'深夜打开外卖':round===3?'暂停任务已完成':tasks[round][0]}</h4>
      <p>${round>=0&&round<3?tasks[round][1]:''}</p></div>
      <button type="button" class="text-button" data-next>${round<0?'开始演示':round===3?'重新演示':'完成本回合'} →</button>`;
    root.querySelector('[data-next]').addEventListener('click',()=>{round=round===3?-1:round+1;render();root.querySelector('[data-next]').focus({preventScroll:true});});
  }
  render();
}

