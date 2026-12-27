(() => {
'use strict';
const C=window.DISVICAL, $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const fmt=n=>Number(n).toLocaleString('en-US');
$$('[data-social]').forEach(a=>a.href=C.socials[a.dataset.social]);
$('#year').textContent=new Date().getFullYear();
$('#priority-price').textContent=fmt(C.priority);
$$('[data-rate]').forEach(n=>n.textContent=fmt(C.rates[n.dataset.rate]));
const dialog=$('#request-dialog');
function showRequest(title,message){$('#dialog-title').textContent=title;$('#request-text').value=message;$('#dialog-status').textContent='';dialog.showModal();}
async function copyText(value){try{await navigator.clipboard.writeText(value);return true}catch(e){const t=document.createElement('textarea');t.value=value;(dialog.open?dialog:document.body).append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok}}
$('#dialog-copy').addEventListener('click',async()=>{$('#dialog-status').textContent=await copyText($('#request-text').value)?'Request copied. Paste it into Discord.':'Copy unavailable. Select and copy the text above.'});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
for(const s of C.services){
 const card=el('article','service-card '+s.theme+(s.unavailable?' unavailable':''));card.dataset.type=s.type;
 const art=el('div','card-art');const sym=el('span','card-symbol',s.symbol);sym.setAttribute('aria-hidden','true');art.append(el('span','card-status',s.status),sym);
 const content=el('div','card-content');content.append(el('h3','',s.name));
 const prices=el('div','prices');for(const [label,price] of s.prices){const row=el('div','price-row');row.append(el('span','',label),el('b','',price));prices.append(row)}content.append(prices,el('p','card-description',s.description));
 const button=el('button','button card-btn',s.unavailable?'Coming soon':'Request snipe');button.type='button';button.disabled=!!s.unavailable;
 button.addEventListener('click',()=>showRequest(s.name,'Hello Disvical! I would like to request '+s.name+'.\nHeavenlys / setup: [your details]\nPlease confirm the price and availability.'));
 content.append(button);card.append(art,content);$('#service-grid').append(card);
}
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});$$('#service-grid .service-card').forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.type!==b.dataset.filter})}));
$('#priority-request').addEventListener('click',()=>showRequest('Priority sniping','Hello Disvical! I would like to request priority sniping ('+fmt(C.priority)+' Robux).\nTarget: [your target]\nPlease confirm availability.'));
function duration(){const n=Number($('#hours').value);return Number.isFinite(n)?Math.max(1,Math.min(999,Math.floor(n))):1}
function calc(){const h=duration(), mode=$('#mode').value, cost=C.rates[mode]*h;$('#total').textContent=fmt(cost);return {h,mode,cost}}
function order(){const {h,mode,cost}=calc();return 'Hello Disvical! I would like to request biome auto-sniping.\nService: '+(mode==='fishing'?'Fishing in the biome':'Without fishing')+'\nDuration: '+h+' hour(s)\nEstimated total: '+fmt(cost)+' Robux\nBiome: [your biome]\nPlease confirm availability.'}
$('#plus').addEventListener('click',()=>{$('#hours').value=Math.min(999,duration()+1);calc()});
$('#minus').addEventListener('click',()=>{$('#hours').value=Math.max(1,duration()-1);calc()});
$('#hours').addEventListener('input',calc);$('#hours').addEventListener('change',()=>{$('#hours').value=duration();calc()});$('#mode').addEventListener('change',calc);calc();
$('#copy').addEventListener('click',async()=>{const value=order();if(await copyText(value))$('#calc-status').textContent='Order copied.';else showRequest('Auto-sniping order',value)});
$('#calc').addEventListener('submit',e=>{e.preventDefault();const value=order(); showRequest('Auto-sniping order',value);copyText(value).then(ok=>{$('#dialog-status').textContent=ok?'Order copied. Open Discord to send it.':'Select and copy the order above.'})});
for(const [question,answer] of C.faq){const d=el('details');d.append(el('summary','',question),el('p','',answer));$('#faq-list').append(d)}
if(C.stats.length){$('#stats').hidden=false;C.stats.forEach(s=>{const c=el('article','service-card card-content');c.append(el('strong','stat-value',s.value),el('p','',s.label));$('#stats-grid').append(c)})}
if(C.showcase.length){$('#showcase').hidden=false;C.showcase.forEach(s=>{const c=el('article','service-card');if(s.image){const img=el('img','showcase-image');img.src=s.image;img.alt=s.title;img.loading='lazy';c.append(img)}const box=el('div','card-content');box.append(el('h3','',s.title),el('p','card-description',[s.category,s.date,s.description].filter(Boolean).join(' · ')));if(s.url){const a=el('a','button ghost','View snipe');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';box.append(a)}c.append(box);$('#showcase-grid').append(c)})}
const menu=$('.menu-toggle'),nav=$('#navlinks');
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰'}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const a=nav.querySelector('a[href="#'+e.target.id+'"]');if(a){nav.querySelectorAll('a').forEach(a=>a.classList.remove('current'));a.classList.add('current')}}}),{rootMargin:'-20% 0px -50% 0px'});['services','priority','auto-sniping','faq'].forEach(id=>observer.observe(document.getElementById(id)));const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');reveal.unobserve(e.target)}}),{threshold:.08});if(!reduced.matches)$$('.section-head,.service-card,.priority-panel,.auto-layout,.steps').forEach(e=>reveal.observe(e))}
const canvas=$('#stars'),ctx=canvas.getContext('2d');let w,h,stars=[],raf=0;
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(220,Math.floor(w*h/5200))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.35+.25,p:Math.random()*6.28,s:.3+Math.random()*.8}));draw(0)}
function draw(t){ctx.clearRect(0,0,w,h);for(const s of stars){ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle='rgba(206,206,255,'+(.18+.48*(.5+.5*Math.sin(t*.0007*s.s+s.p)))+')';ctx.fill()}}
function loop(t){draw(t);raf=requestAnimationFrame(loop)}
if(ctx){resize();window.addEventListener('resize',resize,{passive:true});function animate(){cancelAnimationFrame(raf);if(!reduced.matches&&!document.hidden)raf=requestAnimationFrame(loop);else draw(0)}document.addEventListener('visibilitychange',animate);reduced.addEventListener?.('change',animate);animate()}
})();
