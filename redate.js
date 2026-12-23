// Changer la date d'une vidéo YouTube déjà programmée, ou la passer en privé (testé le 23/12). Page studio.youtube.com/video/<ID>/edit.
// Copier ce fichier dans baron-call-media, puis dans la page : eval(await (await fetch(URL)).text()); redate('5 janv. 2027','18:00')  ou  prive()
// Résultat dans window.K. NAVIGATEUR CACHÉ : la page n'avance que si on prend une petite capture toutes les 4 à 6 s (browser_batch).
window.K={etat:'debut'};
window.W=ms=>new Promise(r=>setTimeout(r,ms));
window.vr=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>5&&r.height>5&&getComputedStyle(e).visibility!=='hidden'};
window.att=async f=>{const s=Date.now();while(Date.now()-s<60000){try{const x=f();if(x)return x}catch(e){}await W(250)}throw 'attente '+f};
window.ouvre=async()=>{const v=await att(()=>document.querySelector('ytcp-video-metadata-visibility'));K.titre=(await att(()=>document.querySelector('#title-textarea #textbox')?.innerText.trim())).slice(0,60);
 (v.querySelector('#select-button,ytcp-icon-button,#visibility-text')).click();const p=await att(()=>[...document.querySelectorAll('ytcp-video-visibility-edit-popup')].find(x=>vr(x.querySelector('#save-button'))));await W(700);return p};
window.enregistre=async p=>{const ok=await att(()=>{const b=p.querySelector('#save-button');return b.getAttribute('aria-disabled')!=='true'&&!b.hasAttribute('disabled')&&b});ok.click();await W(1500);
 const s=await att(()=>{const b=document.querySelector('ytcp-button#save');return b&&b.getAttribute('aria-disabled')!=='true'&&!b.hasAttribute('disabled')&&b});s.click();await W(1500);
 await att(()=>{const b=document.querySelector('ytcp-button#save');return b.getAttribute('aria-disabled')==='true'||b.hasAttribute('disabled')});K.etat='enregistré'};
window.redate=async(d,h)=>{try{const p=await ouvre();K.avant=p.querySelector('#datepicker-trigger').innerText.trim();const t=p.querySelector('#datepicker-trigger');
 (t.querySelector('ytcp-dropdown-trigger,[role=button]')||t).click();const i=await att(()=>[...document.querySelectorAll('ytcp-date-picker input')].find(vr));await W(500);i.focus();i.select();document.execCommand('insertText',false,d);await W(400);
 for(const e of ['keydown','keypress','keyup'])i.dispatchEvent(new KeyboardEvent(e,{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,composed:true}));await W(1500);
 const ti=p.querySelector('#time-of-day-container input, ytcp-datetime-picker input');if(ti.value!==h){ti.focus();ti.click();await W(1000);(await att(()=>[...document.querySelectorAll('tp-yt-paper-item')].find(x=>x.innerText.trim()===h))).click();await W(1000)}
 K.date=t.innerText.trim();K.heure=ti.value;if(K.date!==d||K.heure!==h){K.etat='STOP date ou heure';return}await enregistre(p)}catch(e){K.etat='STOP '+e}};
window.prive=async()=>{try{const p=await ouvre();(p.querySelector('#first-container-expand-button')||{click(){}}).click();await W(1200);const r=await att(()=>[...p.querySelectorAll('tp-yt-paper-radio-button[name="PRIVATE"]')].find(vr));r.click();await W(1000);
 if(r.getAttribute('aria-checked')!=='true'){K.etat='STOP privé non coché';return}await enregistre(p);K.date='privée'}catch(e){K.etat='STOP '+e}};
