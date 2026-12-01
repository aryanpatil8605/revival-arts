/* PROJECTS PAGE JS */

// FILTER
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.gal-item').forEach(item => {
      if(filter === 'all' || item.dataset.cat === filter){ item.classList.remove('hidden'); }
      else{ item.classList.add('hidden'); }
    });
  });
});

// LIGHTBOX
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbInfo = document.getElementById('lbInfo');
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('.gal-img');
    const h3 = item.querySelector('.gal-overlay h3');
    const span = item.querySelector('.gal-overlay span');
    if(img && lightbox){
      lbImg.style.backgroundImage = img.style.backgroundImage;
      lbInfo.innerHTML = `<h3>${h3?.textContent||''}</h3><span>${span?.textContent||''}</span>`;
      lightbox.classList.add('open');
    }
  });
});
document.getElementById('lbClose')?.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox?.addEventListener('click', e => { if(e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') lightbox?.classList.remove('open'); });
