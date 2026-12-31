
(() => {
 const dialog=document.querySelector('#contact-dialog'), form=document.querySelector('#enquiry-form');
 const response=document.querySelector('.demo-response'), heading=document.querySelector('#dialog-title');
 const cfg=window.HOLICON_CONTACT||{}, direct=document.querySelector('#direct-contact'), draft=document.querySelector('#email-draft'), summaryText=document.querySelector('#summary-text'), summaryMessage=document.querySelector('#summary-message'), copyMessage=document.querySelector('#copy-message');let isFault=false;
 const intro=document.querySelector('#dialog-intro'), field=document.querySelector('#photos-field');
 const detailsText=document.querySelector('#details-text'), send=document.querySelector('#send-button'), service=document.querySelector('#service-select');
 const mobileMenu=document.querySelector('.menu');
 let lastTrigger=null;
 const open=(opener)=>{
   const fault=opener.dataset.dialog==='fault';isFault=fault;lastTrigger=opener;
   heading.textContent=fault?'Report a problem':'Get in touch';
   intro.textContent=fault?'Let us know about your system and what isn’t working as expected.':'Tell us a little about what you’re looking for.';
   detailsText.textContent=fault?'Describe the problem, including any fault code':'How can we help?';
   send.textContent=fault?'Prepare fault report':'Prepare enquiry';
   field.hidden=!fault; field.style.display=fault?'grid':'none';
   service.value=fault?'Existing installation':(opener.dataset.service||'Not sure / general enquiry');
   response.classList.remove('show');copyMessage.textContent='';summaryText.value='';
   direct.replaceChildren();const inbox=fault?(cfg.faultEmail||cfg.enquiryEmail):cfg.enquiryEmail;
   const links=[[inbox,inbox?'mailto:'+inbox:null],[cfg.phoneLabel,cfg.phone?'tel:'+cfg.phone:null],[cfg.whatsappLabel,cfg.whatsappUrl]];
   links.forEach(([label,url])=>{if(label&&url){const a=document.createElement('a');a.href=url;a.textContent=label;direct.appendChild(a)}});direct.hidden=!direct.children.length;
   if(mobileMenu)mobileMenu.open=false;
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 };
 document.querySelectorAll('[data-dialog]').forEach(btn=>btn.addEventListener('click',ev=>{ev.preventDefault();open(btn)}));
 document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{form.reset();response.classList.remove('show');if(lastTrigger && lastTrigger.offsetParent!==null)lastTrigger.focus()});
 form.addEventListener('submit',ev=>{
    ev.preventDefault();const f=new FormData(form), inbox=isFault?(cfg.faultEmail||cfg.enquiryEmail):cfg.enquiryEmail;
    const subject=isFault?'Holicon Climate – system fault report':'Holicon Climate – new enquiry';
    const lines=[subject,'Name: '+String(f.get('name')||'').trim(),'Postcode: '+String(f.get('postcode')||'Not provided').trim(),'Contact: '+String(f.get('reply')||'').trim(),'Service: '+String(f.get('service')||''),'Details: '+String(f.get('details')||'').trim()];
    const summary=lines.join('\n');summaryText.value=summary;copyMessage.textContent='';
    draft.hidden=!inbox;
    if(inbox){draft.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(summary);summaryMessage.textContent='Open the email draft, attach any relevant photos, and send it to us. Your information has not been sent yet.';}
    else{draft.removeAttribute('href');summaryMessage.textContent='Your report has not been sent. The website contact inbox is not configured yet. Copy these details for your records or to share with our team.';}
    response.classList.add('show');summaryText.focus({preventScroll:true});response.scrollIntoView({block:'nearest'});
 });
 document.querySelector('#copy-summary').addEventListener('click',async()=>{
    try{if(navigator.clipboard && window.isSecureContext)await navigator.clipboard.writeText(summaryText.value);else{summaryText.focus();summaryText.select();if(!document.execCommand('copy'))throw new Error('copy unavailable')}copyMessage.textContent='Details copied. Nothing has been sent.';}
    catch(e){summaryText.focus();summaryText.select();copyMessage.textContent='Select and copy the details manually.';}
 });
 const q=new URLSearchParams(location.search).get('enquiry');if(q==='fault'||q==='contact'){const link=document.querySelector('[data-dialog="'+q+'"]');if(link)open(link);}
 if(mobileMenu)mobileMenu.querySelectorAll('a:not([data-dialog])').forEach(a=>a.addEventListener('click',()=>mobileMenu.open=false));
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:0.08});
   const elements=document.querySelectorAll('.reveal');
   elements.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in-view');else observer.observe(el)});
   document.documentElement.classList.add('js-motion');
 }
})();
