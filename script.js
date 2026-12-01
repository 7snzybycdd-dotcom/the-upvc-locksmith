const menu=document.querySelector('.menu');const nav=document.querySelector('.site-header nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
;(() => {
  const key = 'upvc-ad-measurement';
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch {}
  function loadAds() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    gtag('js',new Date());
    gtag('config','AW-18604730454');
    gtag('config','AW-18604730454/-fyQCOTPoMMdENbQtqdF',{'phone_conversion_number':'07470 236030'});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id=AW-18604730454';
    document.head.appendChild(tag);
  }
  const panel=document.createElement('section');
  panel.setAttribute('aria-label','Advertising cookie choices');
  panel.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#172331;color:white;padding:16px;box-shadow:0 -2px 12px #0004;font:16px system-ui;display:none';
  panel.innerHTML='<p style="margin:0 0 10px">Allow optional advertising cookies and call measurement to help us understand which adverts generate enquiries? <a href="privacy-policy.html" style="color:white;text-decoration:underline">Privacy policy</a></p>';
  const settings=document.createElement('button');
  settings.type='button';settings.textContent='Cookie settings';
  settings.style.cssText='padding:8px 12px;margin:8px;cursor:pointer';
  settings.onclick=()=>{panel.style.display='block';panel.querySelector('button').focus();};
  function choose(value){
    const previous=choice;choice=value;
    try{localStorage.setItem(key,value);}catch{}
    panel.style.display='none';
    if(value==='yes')loadAds();
    else if(previous==='yes' && loaded){
      gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
      location.reload();
    }
  }
  for(const [label,value] of [['Accept advertising measurement','yes'],['Reject optional cookies','no']]){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.style.cssText='background:white;color:#172331;border:1px solid white;border-radius:5px;padding:10px;margin:4px;cursor:pointer;font:inherit';
    b.onclick=()=>choose(value);panel.appendChild(b);
  }
  (document.querySelector('footer')||document.body).appendChild(settings);
  document.body.appendChild(panel);
  if(choice==='yes')loadAds();else if(choice!=='no')panel.style.display='block';
})();
