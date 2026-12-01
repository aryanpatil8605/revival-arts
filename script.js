/* =============================================
   REVIVAL ARTS — Premium Interior Design JS
   ============================================= */

// ── LOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = 'visible';
  }, 2400);
});
document.body.style.overflow = 'hidden';

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .service-card, .project-card, .room-tab').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    follower.style.borderColor = 'rgba(201,168,76,0.3)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.borderColor = 'rgba(201,168,76,0.6)';
  });
});

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}

// ── HERO ROOM SLIDESHOW ──
const rooms = document.querySelectorAll('.hero-room');
const roomNames = ['Living Room', 'Office Space', 'Residential Design'];
const roomLabel = document.getElementById('roomLabel');
let currentRoom = 0;

function nextRoom() {
  rooms[currentRoom].classList.remove('active');
  currentRoom = (currentRoom + 1) % rooms.length;
  rooms[currentRoom].classList.add('active');
  if (roomLabel) roomLabel.textContent = roomNames[currentRoom];
}
rooms[0].classList.add('active');
setInterval(nextRoom, 5000);

// ── PARTICLES ──
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.bottom = '-10px';
    p.style.setProperty('--dur', (6 + Math.random() * 8) + 's');
    p.style.setProperty('--delay', (Math.random() * 8) + 's');
    p.style.setProperty('--drift', ((Math.random() - 0.5) * 100) + 'px');
    container.appendChild(p);
  }
}
createParticles();

// ── ROOM TABS ──
const tabs = document.querySelectorAll('.room-tab');
const panels = document.querySelectorAll('.room-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById('room-' + tab.dataset.room);
    if (target) target.classList.add('active');
  });
});

// ── TESTIMONIALS SLIDER ──
let testiIndex = 0;
const testiCards = document.querySelectorAll('.testi-card');
const testiTrack = document.getElementById('testiTrack');
const totalTesti = testiCards.length;
let cardsPerView = 3;

function getCardsPerView() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function buildDots() {
  cardsPerView = getCardsPerView();
  const dotsContainer = document.getElementById('testiDots');
  if (!dotsContainer) return;
  const totalSlides = Math.ceil(totalTesti / cardsPerView);
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(totalTesti / cardsPerView);
  testiIndex = Math.max(0, Math.min(index, totalSlides - 1));
  const cardWidth = testiCards[0] ? testiCards[0].offsetWidth + 20 : 0;
  testiTrack.style.transform = `translateX(-${testiIndex * cardsPerView * cardWidth}px)`;
  document.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === testiIndex));
}

function testiNext() {
  cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(totalTesti / cardsPerView);
  goToSlide((testiIndex + 1) % totalSlides);
}
function testiPrev() {
  cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(totalTesti / cardsPerView);
  goToSlide((testiIndex - 1 + totalSlides) % totalSlides);
}

buildDots();
window.addEventListener('resize', () => { buildDots(); goToSlide(0); });
setInterval(testiNext, 5000);

// ── FAQ ──
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-a').style.maxHeight = '0';
    });
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ── CONTACT FORM ──
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const name = document.getElementById('fname').value;
  const phone = document.getElementById('fphone').value;
  if (!name || !phone) { alert('Please fill in your name and phone number.'); return; }
  form.style.display = 'none';
  success.classList.add('show');
}

// ── SCROLL REVEAL ──
function addRevealClasses() {
  const targets = document.querySelectorAll(
    '.about-grid, .service-card, .project-card, .process-step, .price-card, .faq-item, .contact-item, .why-point, .about-stats .stat'
  );
  targets.forEach(el => el.classList.add('reveal'));
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

function setupReveal() {
  addRevealClasses();
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ── PARALLAX HERO ──
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
});

// ── NUMBER COUNTER ANIMATION ──
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.textContent);
    if (isNaN(target)) return;
    const sup = el.querySelector('sup');
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const counter = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start);
      if (sup) el.appendChild(sup);
      if (start >= target) clearInterval(counter);
    }, 16);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);

// ── SMOOTH NAV LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  setupReveal();
});

// Make closeMobile and form functions globally accessible
window.closeMobile = closeMobile;
window.submitForm = submitForm;
window.testiNext = testiNext;
window.testiPrev = testiPrev;
