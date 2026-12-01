/* HOME PAGE JS */

// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    const l = document.getElementById('loader');
    if(l) l.classList.add('hide');
  }, 2200);
});

// HERO REEL
const slides = document.querySelectorAll('.reel-slide');
const hsiFill = document.getElementById('hsiFill');
const slideIdx = document.getElementById('slideIdx');
let si = 0;
if(slides.length){
  slides[0].classList.add('active');
  if(hsiFill){ hsiFill.style.transition='none'; hsiFill.style.width='0'; setTimeout(()=>{ hsiFill.style.transition='width 5s linear'; hsiFill.style.width='100%'; },50); }
  setInterval(() => {
    slides[si].classList.remove('active');
    si = (si + 1) % slides.length;
    slides[si].classList.add('active');
    if(slideIdx) slideIdx.textContent = String(si+1).padStart(2,'0');
    if(hsiFill){ hsiFill.style.transition='none'; hsiFill.style.width='0'; setTimeout(()=>{ hsiFill.style.transition='width 5s linear'; hsiFill.style.width='100%'; },50); }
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

// TESTIMONIALS SLIDER
(function(){
  const slides = document.querySelectorAll('.tslide');
  const dotsWrap = document.getElementById('tslDots');
  const prevBtn = document.getElementById('tslPrev');
  const nextBtn = document.getElementById('tslNext');
  if(!slides.length) return;

  let current = 0;
  let autoTimer;

  // Build dots
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'tsl-dot' + (i===0?' active':'');
    d.setAttribute('aria-label', 'Go to slide '+(i+1));
    d.addEventListener('click', () => goTo(i));
    if(dotsWrap) dotsWrap.appendChild(d);
  });

  function goTo(n){
    slides[current].classList.remove('active');
    document.querySelectorAll('.tsl-dot')[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    document.querySelectorAll('.tsl-dot')[current]?.classList.add('active');
    resetAuto();
  }

  function resetAuto(){
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current+1), 6000);
  }

  if(prevBtn) prevBtn.addEventListener('click', () => goTo(current-1));
  if(nextBtn) nextBtn.addEventListener('click', () => goTo(current+1));

  // Touch swipe support
  let touchStartX = 0;
  const slider = document.getElementById('tslider');
  if(slider){
    slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, {passive:true});
    slider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if(Math.abs(diff) > 50) goTo(diff > 0 ? current+1 : current-1);
    });
  }

  resetAuto();
})();
