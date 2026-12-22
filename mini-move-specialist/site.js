(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const burger=$('.burger'),nav=$('.nav-links');
if(burger&&nav){const close=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open navigation')};burger.addEventListener('click',()=>{const active=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(active));burger.setAttribute('aria-label',active?'Close navigation':'Open navigation')});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
const reviewSearch=$('#review-search'),reviewGrid=$('#reviews-grid');
if(reviewGrid){let filter='all';const run=()=>{const q=reviewSearch.value.toLowerCase().trim();let count=0;$$('.review-entry',reviewGrid).forEach(el=>{const show=(filter==='all'||el.dataset.page===filter)&&el.textContent.toLowerCase().includes(q);el.hidden=!show;if(show)count++});$('#review-count').textContent=count+' review '+(count===1?'summary':'summaries')};reviewSearch.addEventListener('input',run);$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;$$('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});run()}));run()}
const contact=$('#contact-form');
if(contact)contact.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(contact);const text='Hi Mini Move Specialist!\n\n'+[...f.entries()].map(([k,v])=>k+': '+v).join('\n');if(e.submitter?.value==='wa')location.href='https://wa.me/27644770647?text='+encodeURIComponent(text);else location.href='mailto:lisa@minimovespecialist.co.za?subject='+encodeURIComponent(f.get('Subject'))+'&body='+encodeURIComponent(text)});
const form=$('#quote-form');if(!form)return;
form.noValidate=true;
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Johannesburg'}).format(new Date());
$$('input[type=date]',form).forEach(d=>d.min=today);

let step=0,maxStep=0;
const panels=$$('[data-step]',form), tabs=$$('[data-jump]'),next=$('#next-step'),prev=$('#prev-step'),submit=$('#submit-quote');
const show=(n,focus=false)=>{step=n;panels.forEach((p,i)=>p.hidden=i!==n);tabs.forEach((t,i)=>{t.classList.toggle('current',i===n);t.setAttribute('aria-current',i===n?'step':'false');t.disabled=i>maxStep});prev.hidden=n===0;next.hidden=n===2;submit.hidden=n!==2;if(focus){panels[n].scrollIntoView({behavior:'instant',block:'start'});panels[n].querySelector('h2').setAttribute('tabindex','-1');panels[n].querySelector('h2').focus({preventScroll:true})}};
const valid=n=>{const bad=$$('input, select, textarea',panels[n]).find(el=>!el.disabled&&!el.checkValidity());if(!bad)return true;show(n);if(bad.matches('[data-group]')){const search=$('#inventory-search');search.value='';search.dispatchEvent(new Event('input'))}const group=bad.closest('details');if(group)group.open=true;bad.reportValidity();bad.focus();return false};
next.addEventListener('click',()=>{if(valid(step)){maxStep=Math.max(maxStep,step+1);show(step+1,true)}});prev.addEventListener('click',()=>show(step-1,true));tabs.forEach((t,i)=>t.addEventListener('click',()=>{if(i<=maxStep&&(i<=step||valid(step)))show(i,true)}));show(0);
$$('[data-toggle]').forEach(el=>{const sync=()=>{const label=$('[data-conditional="'+el.dataset.toggle+'"]'),input=label.querySelector('input');label.hidden=!el.checked;input.disabled=!el.checked;input.required=el.checked};el.addEventListener('change',sync);sync()});
const quantities=$$('input[data-group]',form),totals=$$('[data-total]',form),extra=$('#extra-items'),num=v=>Math.max(0,parseInt(v,10)||0);
function addSizeOption(row, qty) {
  const panel = document.createElement('div');
  panel.className = 'size-option';
  panel.innerHTML = '<label><input type="checkbox" class="oversize">Bulky or oversized</label><label hidden>Dimensions or handling notes (optional)<textarea rows="2" placeholder="e.g. 2.4 m long, legs removable"></textarea></label>';
  row.append(panel);
  const flag = $('.oversize',panel), note = $('textarea',panel);
  const context = qty.getAttribute('aria-label');
  flag.setAttribute('aria-label','Bulky or oversized, '+context);
  note.setAttribute('aria-label','Optional dimensions or handling notes, '+context);
  function update(){
    panel.hidden = !(num(qty.value)>0);
    flag.disabled = panel.hidden;
    note.disabled = panel.hidden || !flag.checked;
    note.parentElement.hidden = note.disabled;
  }
  qty.addEventListener('input',update);
  flag.addEventListener('change',update);
  update();
}
function sizeDetails(qty){
  const row = qty.closest('.inventory-item,.extra-row');
  if (!$('.oversize',row).checked) return '';
  const notes = $('textarea',row).value.trim();
  return ' (Bulky or oversized)' + (notes ? ' - '+notes : '');
}
quantities.forEach(qty => {
  const label = qty.closest('label');
  const row = document.createElement('div');
  row.className = 'inventory-item';
  row.dataset.name = label.dataset.name;
  label.className = 'qty-line';
  label.replaceWith(row);
  row.append(label);
  addSizeOption(row,qty);
});
function count(){let total=0;totals.forEach(t=>{const n=quantities.filter(x=>x.dataset.group===t.dataset.total).reduce((a,x)=>a+num(x.value),0);t.textContent=n+(n===1?' item':' items');total+=n});$$('.extra-qty',extra).forEach(x=>total+=num(x.value));$('#inventory-total').textContent=total+(total===1?' item selected':' items selected')}
form.addEventListener('input',count);
$('#inventory-search').addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();let found=false;const terms=['sofa','couch','settee'].includes(q)?['sofa','couch','settee']:[q];$$('.inventory-group',form).forEach(g=>{const items=$$('.inventory-item',g);if(!items.length)return;let matches=0;items.forEach(it=>{const match=!q||terms.some(word=>it.dataset.name.includes(word))||g.querySelector('summary').textContent.toLowerCase().includes(q);it.hidden=!match;matches+=match?1:0});g.hidden=matches===0;if(matches)found=true;if(q&&matches)g.open=true});$('#no-items').hidden=found});
$('#add-item').addEventListener('click',()=>{const row=document.createElement('div');row.className='extra-row';row.innerHTML='<input type="text" class="extra-name" placeholder="Item name" aria-label="Other item name" required><input type="number" class="extra-qty" aria-label="Other item quantity" placeholder="Qty" min="1" max="999" step="1" required><button type="button">Remove</button>';row.querySelector('button').addEventListener('click',()=>{row.remove();count()});addSizeOption(row,$('.extra-qty',row));extra.append(row);row.querySelector('input').focus()});
const result=$('#quote-result'), summary=$('#quote-summary'),status=$('#quote-status');
function build(){const f=new FormData(form), lines=['MINI MOVE SPECIALIST – QUOTE ENQUIRY',''];const add=(key,val)=>{if(val)lines.push(key+': '+val)};['Name','Surname','Email','Cellphone','Phone','Moving date','Alternate date'].forEach(k=>add(k,f.get(k)));['from','to'].forEach(pre=>{lines.push('',pre==='from'?'MOVING FROM':'MOVING TO');[['property','Property type'],['complex','Complex / apartment'],['address','Address'],['unit','Unit / apartment'],['floor','Floor'],['distance','Distance to door']].forEach(([k,t])=>add(t,f.get(pre+'-'+k)));['hoist',pre==='from'?'dismantle':'assemble'].forEach(k=>{add(k==='hoist'?'Hoisting required':k==='assemble'?'Assembly required':'Dismantling required',f.has(pre+'-'+k)?'Yes':'No');add('Details',f.get(pre+'-'+k+'-details'))})});lines.push('','INVENTORY');totals.forEach(t=>{const chosen=quantities.filter(x=>x.dataset.group===t.dataset.total&&num(x.value)>0);if(chosen.length){lines.push(t.closest('summary').childNodes[0].textContent.trim());chosen.forEach(x=>lines.push('  '+num(x.value)+' × '+x.dataset.item+sizeDetails(x)))}});const other=$$('.extra-row',extra);if(other.length){lines.push('Other items');other.forEach(r=>lines.push('  '+num($('.extra-qty',r).value)+' × '+$('.extra-name',r).value.trim()+sizeDetails($('.extra-qty',r))))}add('Additional information',f.get('Additional information'));lines.push('','Customer confirms the inventory is complete and has read the moving terms.','Please contact me to confirm availability and a quotation.');return lines.join('\n')}
form.addEventListener('submit',e=>{e.preventDefault();for(let i=0;i<3;i++)if(!valid(i))return;summary.value=build();form.hidden=true;result.hidden=false;result.scrollIntoView({block:'start',behavior:'instant'});status.textContent='Nothing has been submitted yet.'});
$('#edit-quote').addEventListener('click',()=>{result.hidden=true;form.hidden=false;show(2,true)});
function save(){
 try {window.downloadInventory(summary.value);status.textContent='Inventory PDF prepared.';return true}
 catch {status.textContent='Could not create the PDF. Please refresh or copy your summary before sending.';return false}
}
$('#download-inventory').addEventListener('click',save);
function send(channel){const full=summary.value;const url=channel==='wa'?'https://wa.me/27644770647?text='+encodeURIComponent(full):'mailto:lisa@minimovespecialist.co.za?subject='+encodeURIComponent('Moving quote enquiry')+'&body='+encodeURIComponent(full);if(url.length>1800){if(!save())return;status.textContent='Your inventory is long, so a PDF was downloaded. Attach it in WhatsApp or email before sending.';const short='Hi Mini Move Specialist! I would like a moving quote. I have prepared my detailed moving inventory PDF and will attach it to this message. Please let me know availability and next steps.';location.href=channel==='wa'?'https://wa.me/27644770647?text='+encodeURIComponent(short):'mailto:lisa@minimovespecialist.co.za?subject=Moving%20quote%20enquiry&body='+encodeURIComponent(short)}else location.href=url}
$('#send-whatsapp').addEventListener('click',()=>send('wa'));$('#send-email').addEventListener('click',()=>send('email'));
count();
form.resumeStep=n=>{
  let allowed=0;
  while(allowed<n&&allowed<2&&!$$('input,select,textarea',panels[allowed]).some(x=>!x.disabled&&!x.validity.valid))allowed++;
  maxStep=allowed;show(allowed);
};
})();
(()=>{
const route=document.querySelector('#route'),q=document.querySelector('#quote-form');
if(!route)return;
const dialog=document.querySelector('dialog');let v;
route.onsubmit=e=>{e.preventDefault();v=Object.fromEntries(new FormData(route));document.querySelector('#trip').textContent=v.from+' → '+v.to;document.querySelector('#quick').href='https://wa.me/27644770647?text='+encodeURIComponent('Hi Mini Move Specialist! Could I get a quote for a move from '+v.from+' to '+v.to+'?');dialog.showModal()};
document.querySelector('#close').onclick=()=>dialog.close();
document.querySelector('#long').onclick=()=>{try{sessionStorage.setItem('suburbs',JSON.stringify(v))}catch{}};
document.querySelectorAll('[data-photo]').forEach(el=>el.ontoggle=()=>{if(el.open)document.querySelector('#process-photo').src=el.dataset.photo});
let i=0;const reviews=['Great communication from Lisa throughout the whole process.','Very efficient and professional service. Would recommend any day.','Amazing service!! Top marks for an awesome team'];
document.querySelectorAll('.feedback button').forEach((el,n)=>el.onclick=()=>{i=(i+(n?1:2))%3;document.querySelector('blockquote').textContent='“'+reviews[i]+'”'});
})();
(()=>{
const route=document.querySelector('#route'), form=document.querySelector('#quote-form');
if(!route&&!form)return;
const key='miniMove.draft.1',life=30*86400000;
let draft=null,trip=null;
try{
  draft=JSON.parse(localStorage.getItem(key));
  if(draft&&(!(draft.until>Date.now())||!draft.fields)){localStorage.removeItem(key);draft=null}
}catch{}
const area=document.createElement('div');area.className='memory';
area.innerHTML='<label><input type="checkbox"> Save my details and inventory on this device for 30 days</label><span role="status"></span><button type="button" hidden>Clear saved details</button>';
const check=area.querySelector('input'),status=area.querySelector('span'),clear=area.querySelector('button');
function remove(){
  try{localStorage.removeItem(key);draft=null;check.checked=false;clear.hidden=true;status.textContent='Saved copy cleared.';return true}
  catch{status.textContent='Unable to clear. Check your browser settings.';return false}
}
if(route){
  const from=route.elements.from,to=route.elements.to;
  const swap=document.createElement('button');swap.id='swap-route';swap.type='button';swap.setAttribute('aria-label','Swap pickup and destination');
  swap.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l-4-4M20 16H4l4 4"/></svg>';
  route.append(swap);swap.onclick=()=>{[from.value,to.value]=[to.value,from.value]};
  if(draft){
    from.value=draft.fields['from-address']||'';to.value=draft.fields['to-address']||'';
    area.querySelector('label').remove();clear.hidden=false;
    const link=document.createElement('a');link.href='quote.html';link.textContent='Resume saved inventory';area.prepend(link);
    route.after(area);clear.onclick=()=>{if(remove()){link.remove();from.value=to.value=''}};
  }
  return;
}
try{trip=JSON.parse(sessionStorage.getItem('suburbs'));sessionStorage.removeItem('suburbs')}catch{}
const result=document.querySelector('#quote-result');
form.prepend(area);
const named=[...form.querySelectorAll('[name]')].filter(x=>x.name!=='Confirmed');
const rows=()=>[...form.querySelectorAll('.inventory-item,.extra-row')];
const id=row=>row.querySelector('[data-group]')?.getAttribute('aria-label');
let saving=false;
function saveDraft(){
  if(!saving)return;
  const fields=Object.fromEntries(named.map(x=>[x.name,x.type==='checkbox'?x.checked:x.value]));
  const items=rows().filter(row=>!id(row)||row.querySelector('input[type=number]').value).map(row=>({
    key:id(row),name:row.querySelector('.extra-name')?.value,qty:row.querySelector('input[type=number]').value,
    bulky:row.querySelector('.oversize').checked,note:row.querySelector('textarea').value
  }));
  const step=Number(form.querySelector('[data-step]:not([hidden])').dataset.step);
  try{
    localStorage.setItem(key,JSON.stringify({fields,items,step,until:Date.now()+life}));
    clear.hidden=false;status.textContent='Saved on this device.';
  }catch{status.textContent='Saving unavailable. You can still complete your quote.';check.checked=saving=false}
}
check.onchange=()=>{saving=check.checked;if(saving)saveDraft();else remove()};
clear.onclick=()=>{saving=false;remove()};
if(draft){
  const changed=trip&&['from','to'].some(k=>trip[k]!==draft.fields[k+'-address']);
  if(changed&&!confirm('Use this new route with your saved contact details and inventory? Cancel to keep your saved draft separate and start a blank quote.')){
    clear.hidden=false;status.textContent='Previous draft kept. Saving this quote will replace it.';
  }else{
    for(const x of named){
      if(!Object.hasOwn(draft.fields,x.name)||changed&&/^(from|to)-/.test(x.name))continue;
      if(x.type==='checkbox'){x.checked=draft.fields[x.name];x.dispatchEvent(new Event('change'))}
      else x.value=draft.fields[x.name];
    }
    const map=new Map(rows().map(row=>[id(row),row]));
    for(const item of draft.items){
      let row=map.get(item.key);
      if(!item.key){document.querySelector('#add-item').click();row=form.querySelector('.extra-row:last-child');row.querySelector('.extra-name').value=item.name}
      if(!row)continue;
      const qty=row.querySelector('input[type=number]'),flag=row.querySelector('.oversize');
      qty.value=item.qty;qty.dispatchEvent(new Event('input'));flag.checked=item.bulky;flag.dispatchEvent(new Event('change'));
      row.querySelector('textarea').value=item.note;
    }
    form.dispatchEvent(new Event('input'));
    form.resumeStep(changed?1:draft.step);
    saving=check.checked=true;clear.hidden=false;status.textContent='Saved inventory restored. Please review your details.';
  }
}
if(trip){for(const k of ['from','to'])form.elements[k+'-address'].value=trip[k];saveDraft()}
form.addEventListener('input',e=>{if(!area.contains(e.target))saveDraft()});
form.addEventListener('click',e=>{if(e.target.closest('button')&&!area.contains(e.target))saveDraft()});
document.querySelectorAll('[data-jump]').forEach(t=>t.addEventListener('click',saveDraft));
form.addEventListener('submit',()=>{if(!result.hidden){saveDraft();result.prepend(area)}});
document.querySelector('#edit-quote').addEventListener('click',()=>form.prepend(area));
})();
