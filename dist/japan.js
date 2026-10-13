const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reducedMotion && 'IntersectionObserver' in window){
 const panels=document.querySelectorAll('.section-heading,.story-copy,.steps article,.food-card');
 document.body.classList.add('js-reveals');
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:0.08});
 panels.forEach(panel=>{panel.classList.add('chapter-reveal');revealObserver.observe(panel)});
}
// Pointer effects are decorative and never intercept ordering controls.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const cover=document.querySelector('.japan-cover');
 const finePointer=matchMedia('(hover: hover) and (pointer: fine)').matches;
 if(finePointer){
  cover?.addEventListener('pointermove',event=>{const bounds=cover.getBoundingClientRect();cover.style.setProperty('--pointer-x',`${event.clientX-bounds.left}px`);cover.style.setProperty('--pointer-y',`${event.clientY-bounds.top}px`)},{passive:true});
  document.querySelectorAll('.food-card').forEach(card=>{card.addEventListener('pointermove',event=>{const r=card.getBoundingClientRect();card.style.setProperty('--tilt-x',`${((event.clientX-r.left)/r.width-.5)*9}deg`);card.style.setProperty('--tilt-y',`${(.5-(event.clientY-r.top)/r.height)*9}deg`);card.classList.add('pointer-tilt')},{passive:true});card.addEventListener('pointerleave',()=>card.classList.remove('pointer-tilt'))});
 }

}

const wordmark=document.querySelector('.giant-word');
if(wordmark){
 wordmark.setAttribute('aria-label','IRODORI');
 wordmark.replaceChildren(...[...'IRODORI'].map(letter=>{const span=document.createElement('span');span.className='play-letter';span.textContent=letter;span.setAttribute('aria-hidden','true');return span}));
}
document.addEventListener('click',event=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const target=event.target.closest('button,.play-letter');
 if(!target)return;
 target.classList.remove('manga-boop');
 void target.offsetWidth;
 target.classList.add('manga-boop');
 setTimeout(()=>target.classList.remove('manga-boop'),500);
});
const battlePanel=document.querySelector('.hero-copy');
const battleHeading=battlePanel?.querySelector('h1');
if(battlePanel && battleHeading && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 let battleFrame=0,battleX=0,battleY=0;
 battlePanel.addEventListener('pointermove',event=>{
  const rect=battlePanel.getBoundingClientRect();
  battleX=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
  battleY=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
  if(!battleFrame)battleFrame=requestAnimationFrame(()=>{
   battlePanel.style.setProperty('--battle-x',`${battleX*7}px`);
   battlePanel.style.setProperty('--battle-y',`${battleY*5}px`);
   battlePanel.style.setProperty('--battle-angle',`${battleX*2.5}deg`);
   battlePanel.style.setProperty('--burst-x',`${50+battleX*18}%`);
   battlePanel.style.setProperty('--burst-y',`${50+battleY*15}%`);
   battlePanel.classList.add('cursor-battle');battleFrame=0;
  });
 },{passive:true});
 battlePanel.addEventListener('pointerleave',()=>{
  if(battleFrame){cancelAnimationFrame(battleFrame);battleFrame=0}
  battlePanel.classList.remove('cursor-battle');
  battlePanel.style.setProperty('--battle-x','0px');battlePanel.style.setProperty('--battle-y','0px');battlePanel.style.setProperty('--battle-angle','0deg');
 });
}
// Use the wooden chopstick tips as the pointer, without capturing any clicks.
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
 const stickCursor=document.createElement('div');stickCursor.className='chopstick-cursor';stickCursor.setAttribute('aria-hidden','true');
 const stickImage=new Image();stickImage.src='assets/chopsticks-cursor.png';stickImage.alt='';stickCursor.append(stickImage);document.body.append(stickCursor);
 let stickReady=false;stickImage.addEventListener('load',()=>{stickReady=true});
 document.addEventListener('pointermove',event=>{
  const editing=event.target.closest('input,textarea,select,[contenteditable="true"]');
  document.body.classList.toggle('chopsticks-active',stickReady&&!editing);
  stickCursor.style.setProperty('--cursor-x',`${event.clientX}px`);stickCursor.style.setProperty('--cursor-y',`${event.clientY}px`);
  stickCursor.classList.toggle('is-link',!!event.target.closest('a,button,summary'));
 },{passive:true});
 document.addEventListener('pointerdown',()=>stickCursor.classList.add('is-pressed'),{passive:true});
 document.addEventListener('pointerup',()=>stickCursor.classList.remove('is-pressed'),{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>document.body.classList.remove('chopsticks-active'));
 window.addEventListener('blur',()=>document.body.classList.remove('chopsticks-active'));
}
// Account for the actual navigation height on desktop and mobile.
const coverHeader=document.querySelector('header');
if(coverHeader){const setCoverHeight=()=>document.documentElement.style.setProperty('--irodori-header-height',`${coverHeader.getBoundingClientRect().height}px`);setCoverHeight();new ResizeObserver(setCoverHeight).observe(coverHeader)}
// Accessible mobile navigation drawer.
const mobileMenuToggle=document.querySelector('.mobile-menu-toggle');
const mobileNavigation=document.querySelector('#mobile-navigation');
function closeMobileNavigation(){mobileNavigation.hidden=true;mobileMenuToggle.setAttribute('aria-expanded','false');mobileMenuToggle.setAttribute('aria-label','Open navigation')}
mobileMenuToggle?.addEventListener('click',()=>{const open=mobileNavigation.hidden;mobileNavigation.hidden=!open;mobileMenuToggle.setAttribute('aria-expanded',String(open));mobileMenuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
mobileNavigation?.addEventListener('click',event=>{if(event.target.closest('a'))closeMobileNavigation()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNavigation.hidden){closeMobileNavigation();mobileMenuToggle.focus()}});
matchMedia('(max-width:620px)').addEventListener('change',closeMobileNavigation);
const socialOrderDialog=document.querySelector('#social-order-dialog');
document.querySelector('#order-now')?.addEventListener('click',()=>{socialOrderDialog.showModal();const cursor=document.querySelector(".chopstick-cursor");if(cursor)socialOrderDialog.append(cursor)});
socialOrderDialog?.querySelector('.social-order-close').addEventListener('click',()=>socialOrderDialog.close());
socialOrderDialog?.addEventListener('click',event=>{if(event.target===socialOrderDialog){const bounds=socialOrderDialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)socialOrderDialog.close()}});

socialOrderDialog?.addEventListener('close',()=>{const cursor=socialOrderDialog.querySelector('.chopstick-cursor');if(cursor)document.body.append(cursor)});
document.querySelector('.mobile-chat-fab')?.addEventListener('click',()=>document.querySelector('#order-now')?.click());

// Keep the mobile chat shortcut off the opening homepage.
(() => {
 const home=document.querySelector('#home');
 const shortcut=document.querySelector('.mobile-chat-fab');
 if(!home||!shortcut)return;
 const observer=new IntersectionObserver(entries=>{
   const openingVisible=entries[0].isIntersecting;
   shortcut.classList.toggle('on-homepage',openingVisible);
 },{threshold:0});
 shortcut.classList.add('on-homepage');
 observer.observe(home);
})();

// All general contact actions use the channel chooser.
document.addEventListener('click',event=>{
 const action=event.target.closest('[data-order-options]');
 if(!action)return;
 event.preventDefault();
 document.querySelector('#order-now')?.click();
});

// Keep the custom pointer in the browser's top layer for every modal.
(() => {
 const cursor=document.querySelector('.chopstick-cursor');
 if(!cursor)return;
 const syncCursor=()=>{
  const dialogs=[...document.querySelectorAll('dialog[open]')];
  const host=dialogs.at(-1)||document.body;
  if(cursor.parentElement!==host)host.append(cursor);
 };
 const observer=new MutationObserver(syncCursor);
 document.querySelectorAll('dialog').forEach(dialog=>{
  observer.observe(dialog,{attributes:true,attributeFilter:['open']});
  dialog.addEventListener('close',syncCursor);
 });
 document.addEventListener('pointermove',syncCursor,{passive:true});
 syncCursor();
})();
// A light sakura drift, hidden over the opening cover.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const layer=document.createElement('div');layer.className='sakura-layer cover-visible';layer.setAttribute('aria-hidden','true');
 const count=matchMedia('(max-width:620px)').matches?14:28;
 for(let i=0;i<count;i++){
  const petal=document.createElement('span');petal.className='sakura-petal';
  petal.style.cssText=`--petal-left:${(i*37.7)%100}%;--petal-size:${8+(i%5)*2}px;--petal-duration:${16+(i%7)*2}s;--petal-delay:${-i*2.7}s;--petal-drift:${(i%2?1:-1)*(35+(i%4)*22)}px;`;
  layer.append(petal);
 }
 document.body.append(layer);
 const story=document.querySelector('#story');
 const updateStart=()=>{
  if(!story)return;
  layer.classList.toggle('cover-visible',story.getBoundingClientRect().top>=window.innerHeight*.5);
 };
 document.addEventListener('scroll',updateStart,{passive:true});
 window.addEventListener('resize',updateStart,{passive:true});
 updateStart();
 const update=()=>layer.classList.toggle('motion-off',reduced.matches||document.hidden);
 reduced.addEventListener('change',update);document.addEventListener('visibilitychange',update);update();
})();
// Desktop shortcut back to the opening cover.
(() => {
 const button=document.createElement('button');button.type='button';button.className='back-to-top';button.setAttribute('aria-label','Back to top');button.innerHTML='<span aria-hidden="true">↑</span>';
 document.body.append(button);
 const update=()=>button.classList.toggle('is-visible',window.scrollY>window.innerHeight*.5);
 document.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});
 button.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});history.replaceState(null,'',location.pathname+location.search+'#home');});update();
})();
