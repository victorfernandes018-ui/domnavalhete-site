// script.js — comportamentos simples: menu, smooth scroll e lightbox

// menu toggle (mobile)
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
}

// smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile menu if open
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('open');
      }
    }
  });
});

// simple lightbox for gallery images
document.querySelectorAll('.gallery-item img').forEach(img => {
  img.addEventListener('click', (e) => {
    const src = e.currentTarget.getAttribute('src');
    const alt = e.currentTarget.getAttribute('alt') || '';
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0,0,0,0.88)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '9999';
    overlay.innerHTML = `
      <div style="max-width:90vw; max-height:90vh;">
        <img src="${src}" alt="${alt}" style="max-width:100%; max-height:100%; display:block; border-radius:6px; box-shadow:0 30px 80px rgba(0,0,0,0.7)">
      </div>
    `;
    overlay.addEventListener('click', () => document.body.removeChild(overlay));
    document.body.appendChild(overlay);
  });
});
