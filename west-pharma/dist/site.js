'use strict';
// Set the approved sales mailbox here before public launch.
const inbox = '';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const listen = (id, fn) => $(id).addEventListener('click',fn);
const slides = [
 [$('kicker').textContent,'Pharmaceuticals','& clinical supplies.',$('intro').textContent,'Explore supplies','#supplies'],
 ['Distribution','From enquiry','to delivery.','Planning a delivery? Include your town, country and quantities so the team can check coverage.','Delivery areas','#distribution'],
 ['Procurement support','Your supply list,','one enquiry.','Bring your pharmaceutical and clinical requirements together in a single request for your facility.','How it works','#faq']
];
let current = 0;
function show(i) {
  current = (i+slides.length)%slides.length;
  const [k,t,u,p,a,link]=slides[current];
  [$('kicker'),document.querySelector('h1 span'),document.querySelector('h1 em'),$('intro'),$('more')].forEach((el,j)=>el.textContent=[k,t,u,p,a][j]);
  $('more').href=link;
  all('.scenes img').forEach((el,j)=>el.classList.toggle('shown',j===current));
  all('.bars button').forEach((el,j)=>el.setAttribute('aria-pressed',j===current));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('story').animate([{opacity:.5,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:350});
}
listen('prevSlide',()=>show(current-1));listen('nextSlide',()=>show(current+1));
all('.bars button').forEach((btn,i)=>btn.onclick=()=>show(i));
const hero=document.querySelector('.hero');
let touch;
hero.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
hero.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2)show(current+(dx<0?1:-1));
  touch=null;
},{passive:true});
const menu=open=>{$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)};
listen('menu',()=>menu(!$('nav').classList.contains('open')));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}});
const links=all('nav a');
function active(){
 let selected=links[0];
 links.forEach(a=>{if($(a.hash.slice(1)).getBoundingClientRect().top<=innerHeight*.3)selected=a});
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)selected=links.at(-1);
 links.forEach(a=>a===selected?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',active,{passive:true});active();
const dialog=$('dialog'),form=$('form');
function panel(id,title) {
 menu(false);
 for(const view of ['info','form','review'])$(view).hidden=view!==id;
 $('dt').textContent=title;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('dismiss').focus({preventScroll:true});
}
function quote(type){
 if(type)form.elements.category.value=type;
 panel('form','Supply enquiry');
}
all('[data-quote]').forEach(b=>b.onclick=()=>quote(b.dataset.quote));
listen('dismiss',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const categories=[
 ['Pharmaceuticals','medicine','List each product by name, strength, dosage form, pack size and quantity. Availability and any documentation requirements need confirmation before ordering.'],
 ['Clinical supplies','clinical','For items such as gloves, gauze and tubing, include the size, material, sterile or non-sterile requirement, pack size and quantity. These are examples for enquiries.'],
 ['Bulk enquiries','quality','Combine items for your facility in one request. Include units per pack, the number of packs, delivery sites and any procurement deadlines.']
];
all('[data-item]').forEach((b,i)=>b.onclick=()=>{
 const [title,img,copy]=categories[i];
 const photo=new Image();photo.src='assets/'+img+'.webp';photo.alt='';
 const text=document.createElement('p');text.textContent=copy;
 const go=document.createElement('button');go.className='btn dark';go.textContent='Request a quote';go.onclick=()=>quote(title);
 $('info').replaceChildren(photo,text,go);panel('info',title);
});
listen('privacy',()=>{
 const el=document.createElement('p');
 el.textContent='This preview builds your request on your device. The site does not store your enquiry on a server. Downloading saves a file locally. Opening your email app creates a draft that you can check before sending. Please use business contact information only and exclude all patient details.';
 $('info').replaceChildren(el);panel('info','Enquiry privacy');
});
form.elements.items.oninput=()=>form.elements.items.setCustomValidity('');
form.onsubmit=e=>{
 e.preventDefault();
 const f=Object.fromEntries(new FormData(form));
 if(!f.items.trim()){form.elements.items.setCustomValidity('Please add your items or question.');form.reportValidity();return}
 $('summary').textContent=['West Pharma — '+f.category,'','Organisation: '+f.org.trim(),'Email: '+f.email.trim(),'Delivery: '+f.place.trim(),'',f.items.trim()].join('\n');
 $('sendNote').textContent=inbox?'Review and send the draft in your email app. Nothing has been sent yet.':'Preview only. The sales address is pending confirmation. Download your request or add a recipient in your email app. Nothing has been sent.';
 panel('review','Review your enquiry');
};
listen('mail',()=>{location.href='mailto:'+inbox+'?subject='+encodeURIComponent('West Pharma | '+form.elements.category.value)+'&body='+encodeURIComponent($('summary').textContent)});
listen('download',()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('summary').textContent],{type:'text/plain;charset=utf-8'}));a.download='West-Pharma-Enquiry.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
});
listen('edit',()=>quote());
