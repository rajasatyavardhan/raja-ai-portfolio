(() => {
 const door = document.querySelector('.door-panel'), replay = document.querySelector('.door-replay');
 if (door && replay && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const play = () => { door.classList.remove('play'); void door.offsetWidth; door.classList.add('play'); };
  play(); replay.addEventListener('click',play);
 }
 document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
