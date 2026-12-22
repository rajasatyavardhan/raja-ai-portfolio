(() => {
 const cover=document.getElementById('cover'),open=document.getElementById('open-invite'),story=document.getElementById('story');
 const reveal=()=>{cover.classList.add('open');open.setAttribute('aria-expanded','true');open.textContent='View celebration details ↓';};
 open.addEventListener('click',()=>{if(cover.classList.contains('open')){story.focus({preventScroll:true});story.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}else reveal();});
 document.getElementById('skip-invite').addEventListener('click',reveal);
 document.querySelectorAll('[data-rsvp]').forEach(btn=>{btn.setAttribute('aria-pressed','false');btn.addEventListener('click',()=>{document.querySelectorAll('[data-rsvp]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.getElementById('rsvp-result').textContent=btn.dataset.rsvp==='yes'?'Thank you! Your sample response is accepted. Nothing was sent.':'Your warm wishes are appreciated. Nothing was sent.';});});
})();
