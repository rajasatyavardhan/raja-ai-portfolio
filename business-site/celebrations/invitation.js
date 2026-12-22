(() => {
 const cover=document.getElementById('cover'),open=document.getElementById('open-invite'),story=document.getElementById('story');
 const reveal=()=>{cover.classList.add('open');open.setAttribute('aria-expanded','true');open.textContent='Explore the story ↓';};
 open.addEventListener('click',()=>{if(cover.classList.contains('open')){story.focus({preventScroll:true});story.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}else reveal();});
 document.getElementById('skip-invite').addEventListener('click',reveal);
 const wish=document.getElementById('blessing'),status=document.getElementById('rsvp-result');
 document.getElementById('seal-blessing').addEventListener('click',()=>{if(!wish.value.trim()){status.textContent='Write a little wish first.';wish.focus();return;} status.textContent='Your blessing is sealed in this preview. No information was sent or saved.';wish.value='';});
})();
