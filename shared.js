/* ===== REVIVAL ARTS — SHARED JS ===== */

// NAV SCROLL
const nav = document.getElementById('nav');
if(nav) window.addEventListener('scroll', () => nav.classList.toggle('solid', window.scrollY > 60));

// HAMBURGER
const ham = document.getElementById('ham');
const mobMenu = document.getElementById('mobMenu');
const mobX = document.getElementById('mobX');
if(ham) ham.addEventListener('click', () => mobMenu.classList.add('open'));
if(mobX) mobX.addEventListener('click', () => mobMenu.classList.remove('open'));
function closeMob(){ if(mobMenu) mobMenu.classList.remove('open'); }
window.closeMob = closeMob;

// FOOTER INJECT
const footerHTML = `
<div class="foot-inner">
  <div class="foot-brand">
    <div class="fb-logo">Revival<em>Arts</em></div>
    <p>Premium Interior Design &amp; Turnkey Contracting<br>Kharghar, Navi Mumbai — Since 2008</p>
    <div class="foot-socials">
      <a href="https://www.instagram.com/revivalartsid" target="_blank">IG</a>
      <a href="https://www.facebook.com" target="_blank">FB</a>
      <a href="https://www.magicbricks.com/home-interior/revival-arts-interior-designers-interior-designers-in-sector-27-kharghar-navi-mumbai-idbpdp-1111" target="_blank">MB</a>
      <a href="https://wa.me/919322846602" target="_blank">WA</a>
    </div>
  </div>
  <div class="foot-col">
    <h4>Services</h4>
    <a href="services.html#residential">Residential Interiors</a>
    <a href="services.html#office">Office Interiors</a>
    <a href="services.html#boutique">Boutique Design</a>
    <a href="services.html#clinic">Clinic Interiors</a>
    <a href="services.html">Turnkey Contracting</a>
    <a href="services.html">Modular Kitchens</a>
  </div>
  <div class="foot-col">
    <h4>Company</h4>
    <a href="index.html">Home</a>
    <a href="about.html">About Us</a>
    <a href="projects.html">Our Projects</a>
    <a href="contact.html">Contact Us</a>
    <a href="https://revivalartsinteriordesigners.com" target="_blank">Official Website</a>
  </div>
  <div class="foot-col">
    <h4>Contact</h4>
    <p>B1602, Yashaskaram CHS<br>Sector 27, Plot 39, Kharghar<br>Navi Mumbai 410210</p>
    <a href="tel:+919322846602">+91 93228 46602 (Tushar)</a>
    <a href="tel:+919820839238">+91 98208 39238 (Priyanka)</a>
    <a href="https://wa.me/919322846602" target="_blank" style="color:#25D366">💬 WhatsApp</a>
  </div>
</div>
<div class="foot-bottom">
  <p>© 2026 Revival Arts Interior Designers. All rights reserved. Kharghar, Navi Mumbai.</p>
  <p class="foot-quote">"Simplicity is the ultimate form of sophistication" — Leonardo da Vinci</p>
</div>`;
const footerEl = document.getElementById('footer');
if(footerEl) footerEl.innerHTML = footerHTML;

// SCROLL REVEAL
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if(e.isIntersecting){ setTimeout(() => e.target.classList.add('in'), i * 70); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.sr').forEach(el => revealObs.observe(el));

// FAQ
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const ans = item.querySelector('.faq-ans');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(fi => { fi.classList.remove('open'); fi.querySelector('.faq-ans').style.maxHeight = '0'; });
    if(!isOpen){ item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
  });
});

// STAT COUNTER
function runCounters(selector){
  document.querySelectorAll(selector).forEach(el => {
    const target = parseInt(el.dataset.count);
    if(isNaN(target)) return;
    let start = 0; const dur = 1600; const step = target / (dur / 16);
    const t = setInterval(() => { start = Math.min(start + step, target); el.textContent = Math.floor(start); if(start >= target) clearInterval(t); }, 16);
  });
}
const statObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ runCounters('.istat-n, .sb-num'); statObs.disconnect(); } });
}, { threshold: 0.5 });
const statEl = document.querySelector('.intro-stats, .stats-banner');
if(statEl) statObs.observe(statEl);

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});
