(() => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const form = document.getElementById('contactForm');
  if(form){form.addEventListener('submit', event => {
    event.preventDefault();
    if(!form.reportValidity()) return;
    const name = form.elements.namedItem('name').value.trim();
    const email = form.elements.namedItem('email').value.trim();
    const idea = form.elements.namedItem('idea').value.trim();
    if(!name || !email || !idea) return;
    const subject = `Raja Builds enquiry from ${name}`;
    const body = `Hi Raja,\n\n${idea}\n\nName: ${name}\nEmail: ${email}\n\nThank you!`;
    window.location.href = `mailto:rajasatyavardhana.thippareddy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });}
})();

/* Accessible service enquiry shortcuts */
document.querySelectorAll('[data-service]').forEach(function(card){
 card.addEventListener('click',function(){
   var textarea=document.getElementById('idea');
   if(!textarea)return;
   textarea.value=card.getAttribute('data-service');
   document.getElementById('contact').scrollIntoView({behavior:'smooth',block:'start'});
   setTimeout(function(){textarea.focus({preventScroll:true})},250);
 });
});

/* Discoverable business pages while preserving the existing homepage design */
(() => {
  const footer = document.querySelector('footer');
  if (!footer) return;
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Raja Builds information');
  nav.style.cssText = 'display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:center;margin:1.25rem 0;font-size:.9rem;';
  [
    ['Services', '/services/'],
    ['About Raja', '/about/'],
    ['Contact', '/#contact']
  ].forEach(([label, href]) => {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = href;
    link.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px;';
    nav.appendChild(link);
  });
  footer.appendChild(nav);
})();
