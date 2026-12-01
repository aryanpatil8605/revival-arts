/* =============================================
   REVIVAL ARTS v2 — JavaScript
   ============================================= */

// ── PRELOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('gone');
    document.body.style.overflow = '';
    initGSAP();
  }, 2600);
});
document.body.style.overflow = 'hidden';

// ── CURSOR ──
const cur = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
const curTxt = document.getElementById('cursorText');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
  if (curTxt) { curTxt.style.left = mx + 'px'; curTxt.style.top = (my - 24) + 'px'; }
});

(function loop() {
  tx += (mx - tx) * .12; ty += (my - ty) * .12;
  trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a,button,.srv-card,.proj-item,.price-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cur.style.background = 'transparent';
    cur.style.border = '1px solid var(--gold)';
    trail.style.transform = 'translate(-50%,-50%) scale(.5)';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(1)';
    cur.style.background = 'var(--gold)';
    cur.style.border = 'none';
    trail.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

// ── NAVBAR ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 60);
});

// ── MOBILE MENU ──
const toggle = document.getElementById('navToggle');
const mob = document.getElementById('mobNav');
const mobClose = document.getElementById('mobClose');
toggle.addEventListener('click', () => mob.classList.add('open'));
mobClose.addEventListener('click', () => mob.classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => mob.classList.remove('open')));

// ── HERO SLIDESHOW ──
const slides = document.querySelectorAll('.hslide');
const slideNames = document.querySelectorAll('.sn');
const slideNum = document.getElementById('slideNum');
const scFill = document.getElementById('scFill');
let si = 0;

function goSlide(n) {
  slides[si].classList.remove('active');
  slideNames[si].classList.remove('active');
  si = n;
  slides[si].classList.add('active');
  slideNames[si].classList.add('active');
  if (slideNum) slideNum.textContent = String(si + 1).padStart(2, '0');
  if (scFill) { scFill.style.width = '0'; setTimeout(() => scFill.style.width = '100%', 50); }
}

slides[0].classList.add('active');
if (scFill) scFill.style.width = '100%';
setInterval(() => goSlide((si + 1) % slides.length), 5000);

// ── GSAP SCROLL ANIMATIONS ──
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Reveal text sections
  document.querySelectorAll('.reveal-text').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleClass: 'in' }
      }
    );
  });

  // Reveal images in collage
  document.querySelectorAll('.reveal-img').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, scale: .92 },
      { opacity: 1, scale: 1, duration: 1.1, delay: i * 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleClass: 'in' }
      }
    );
  });

  // Service cards stagger
  gsap.fromTo('.srv-card',
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: .8, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: '.srv-grid', start: 'top 80%' }
    }
  );

  // Process steps
  gsap.fromTo('.proc-step',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: .7, stagger: .15, ease: 'power3.out',
      scrollTrigger: { trigger: '.proc-steps', start: 'top 80%' }
    }
  );

  // Pricing cards
  gsap.fromTo('.price-card',
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: .8, stagger: .12, ease: 'power3.out',
      scrollTrigger: { trigger: '.price-grid', start: 'top 80%' }
    }
  );

  // Stats counter
  ScrollTrigger.create({
    trigger: '.stats-row',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      document.querySelectorAll('.sn-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        const dec = el.nextElementSibling?.classList.contains('sn-dec');
        let start = 0;
        const duration = 1600;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start = Math.min(start + step, target);
          el.textContent = Math.floor(start);
          if (start >= target) clearInterval(timer);
        }, 16);
      });
    }
  });

  // Parallax quote bg
  gsap.to('.pq-bg', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax-quote',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // Contact section
  gsap.fromTo('.cl-item',
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: .7, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: '.cl-details', start: 'top 85%' }
    }
  );
}

// Fallback reveal for browsers without GSAP loaded
const ioObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.classList.add('in');
        if (e.target.classList.contains('reveal-text') || e.target.classList.contains('reveal-img')) {
          e.target.classList.add('in');
        }
      }, i * 60);
      ioObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.sr, .reveal-text, .reveal-img').forEach(el => ioObserver.observe(el));

// ── DRAG SCROLL PROJECTS ──
const ps = document.getElementById('projScroll');
if (ps) {
  let isDown = false, startX, scrollLeft;
  ps.addEventListener('mousedown', e => { isDown = true; ps.style.cursor = 'grabbing'; startX = e.pageX - ps.offsetLeft; scrollLeft = ps.scrollLeft; });
  ps.addEventListener('mouseleave', () => { isDown = false; ps.style.cursor = 'grab'; });
  ps.addEventListener('mouseup', () => { isDown = false; ps.style.cursor = 'grab'; });
  ps.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); const x = e.pageX - ps.offsetLeft; ps.scrollLeft = scrollLeft - (x - startX) * 1.5; });
}

// ── TESTIMONIALS ──
const tsCards = document.querySelectorAll('.testi-card');
const tsSlider = document.getElementById('testiSlider');
const tsDots = document.getElementById('testiDots');
let tsIdx = 0;

function buildTsDots() {
  if (!tsDots) return;
  tsDots.innerHTML = '';
  tsCards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'td' + (i === 0 ? ' on' : '');
    d.onclick = () => goTs(i);
    tsDots.appendChild(d);
  });
}

function goTs(n) {
  tsCards[tsIdx]?.classList.remove('active');
  document.querySelectorAll('.td')[tsIdx]?.classList.remove('on');
  tsIdx = (n + tsCards.length) % tsCards.length;
  tsCards[tsIdx]?.classList.add('active');
  document.querySelectorAll('.td')[tsIdx]?.classList.add('on');
  const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;
  const cardW = tsCards[0] ? tsCards[0].offsetWidth + 20 : 0;
  if (tsSlider) tsSlider.style.transform = `translateX(-${Math.floor(tsIdx / perView) * perView * cardW}px)`;
}

function nextTesti() { goTs(tsIdx + 1); }
function prevTesti() { goTs(tsIdx - 1); }
window.nextTesti = nextTesti;
window.prevTesti = prevTesti;

buildTsDots();
setInterval(() => goTs(tsIdx + 1), 5500);

// ── FAQ ──
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const ans = item.querySelector('.faq-ans');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(fi => {
      fi.classList.remove('open');
      fi.querySelector('.faq-ans').style.maxHeight = '0';
    });
    if (!isOpen) {
      item.classList.add('open');
      ans.style.maxHeight = ans.scrollHeight + 'px';
    }
  });
});

// ── CONTACT FORM ──
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('cName')?.value;
  const phone = document.getElementById('cPhone')?.value;
  if (!name || !phone) { alert('Please fill your name and phone number.'); return; }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formOk').classList.add('show');
}
window.handleSubmit = handleSubmit;

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
