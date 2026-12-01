/* HOME PAGE JS */

// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    const l = document.getElementById('loader');
    if(l){ l.style.opacity = '0'; l.style.visibility = 'hidden'; }
  }, 2000);
});

// HERO REEL
const slides = document.querySelectorAll('.reel-slide');
const hsiFill = document.getElementById('hsiFill');
const slideIdx = document.getElementById('slideIdx');
let si = 0;
if(slides.length){
  slides[0].classList.add('active');
  if(hsiFill) hsiFill.style.width = '100%';
  setInterval(() => {
    slides[si].classList.remove('active');
    si = (si + 1) % slides.length;
    slides[si].classList.add('active');
    if(slideIdx) slideIdx.textContent = String(si+1).padStart(2,'0');
    if(hsiFill){ hsiFill.style.width = '0'; setTimeout(() => hsiFill.style.width = '100%', 50); }
  }, 5000);
}

// DRAG SCROLL PROJECT MARQUEE
const pm = document.getElementById('projMarquee');
if(pm){
  let isDown = false, startX, scrollLeft;
  pm.addEventListener('mousedown', e => { isDown = true; pm.style.cursor = 'grabbing'; startX = e.pageX - pm.offsetLeft; scrollLeft = pm.scrollLeft; });
  pm.addEventListener('mouseleave', () => { isDown = false; pm.style.cursor = 'grab'; });
  pm.addEventListener('mouseup', () => { isDown = false; pm.style.cursor = 'grab'; });
  pm.addEventListener('mousemove', e => { if(!isDown) return; e.preventDefault(); const x = e.pageX - pm.offsetLeft; pm.scrollLeft = scrollLeft - (x - startX) * 1.5; });
}
