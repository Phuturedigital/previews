(()=>{
  const panel=document.querySelector('.google-panel');
  if(!panel)return;
  const make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el};
  function link(el,url){
    if(!url)return;
    try{const u=new URL(url);if(u.protocol==='https:'){el.href=u.href;el.rel='noopener noreferrer';el.target='_blank'}}catch{}
  }
  async function show(){
    try{
      const r=await fetch('/api/reviews');
      if(!r.ok)return;
      const data=await r.json();
      if(!data.reviews?.length)return;
      link(panel.querySelector('.write-google'),data.googleMapsLinks?.writeAReviewUri);
      link(panel.querySelector('.read-google'),data.googleMapsLinks?.reviewsUri);
      const feed=panel.querySelector('.google-feed');
      const title=make('h3','Google Maps');
      feed.append(title);
      if(data.rating&&data.userRatingCount)feed.append(make('p',data.rating+' out of 5 · '+data.userRatingCount+' reviews'));
      const list=make('div','');list.className='google-list';
      for(const review of data.reviews){
        const a=review.authorAttribution;
        if(!a?.displayName||!review.text?.text)continue;
        const card=make('article',''),author=make('a',a.displayName);
        link(author,a.uri);card.append(author,make('p',review.rating+'/5 · '+review.relativePublishTimeDescription),make('p',review.text.text));
        if(review.googleMapsUri){const source=make('a','View on Google Maps');link(source,review.googleMapsUri);card.append(source)}
        list.append(card);
      }
      feed.append(list);
      for(const src of data.attributions||[]){const a=make('a',src.provider);link(a,src.providerUri);feed.append(a)}
      feed.hidden=false;
    }catch{}
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();show()}},{rootMargin:'150px'});
    observer.observe(panel);
  }else show();
})();
