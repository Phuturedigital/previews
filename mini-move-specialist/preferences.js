(()=>{
  let local=false;
  try { local=localStorage.getItem('deviceFonts')==='yes' } catch {}
  const font=document.createElement('link');
  font.rel='stylesheet';
  font.href='https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap';
  if(!local)document.head.append(font);
  document.addEventListener('DOMContentLoaded',()=>{
    const toggle=document.querySelector('#local-font');
    if(!toggle)return;
    toggle.checked=local;
    toggle.onchange=()=>{
      if(toggle.checked)font.remove();else document.head.append(font);
      const status=document.querySelector('#pref-status');
      try{
        localStorage.setItem('deviceFonts',toggle.checked?'yes':'no');
        status.textContent='Preference saved.';
      } catch {status.textContent='Preference applied for this page only.'}
    };
    document.querySelector('#rights').onsubmit=e=>{
      e.preventDefault();
      const data=new FormData(e.currentTarget);
      const body=Array.from(data,([k,v])=>k+': '+v).join('\n');
      location.href='mailto:lisa@minimovespecialist.co.za?subject='+encodeURIComponent('Privacy request - '+data.get('Request'))+'&body='+encodeURIComponent(body);
    };
  });
})();
