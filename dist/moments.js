(() => {
 const root=document.querySelector('.moments'); if(!root)return;
 const slides=[...root.querySelectorAll('.moment-slide')];
 const count=root.querySelector('.moments-count'); const pause=root.querySelector('[data-moment="pause"]');
 let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
 function paint(){slides.forEach((slide,i)=>{slide.classList.toggle('is-current',i===index);slide.classList.toggle('is-prev',i===(index-1+slides.length)%slides.length);slide.classList.toggle('is-next',i===(index+1)%slides.length);slide.setAttribute('aria-hidden',String(i!==index));});count.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}
 function schedule(){clearTimeout(timer);if(!paused&&!document.hidden)timer=setTimeout(()=>{index=(index+1)%slides.length;paint();schedule();},6200);}
 root.querySelectorAll('[data-moment]').forEach(button=>button.addEventListener('click',()=>{const action=button.dataset.moment;if(action==='pause')paused=!paused;else index=(index+(action==='next'?1:-1)+slides.length)%slides.length;paint();schedule();}));
 document.addEventListener('visibilitychange',schedule);paint();schedule();
})();
