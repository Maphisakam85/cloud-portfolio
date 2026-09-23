// ========================
// Sentinel screenshot tabs
// ========================
function switchTab(tabEl, filename) {
  document.querySelectorAll('.preview-tab').forEach(t => t.classList.remove('active'));
  tabEl.classList.add('active');

  const img = document.getElementById('sentinel-img');
  const frame = img.closest('.sentinel-img-frame');

  img.style.opacity = '0';
  setTimeout(() => {
    img.src = 'assets/' + filename;
    frame.classList.remove('empty');
    img.style.opacity = '1';
  }, 200);
}


// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ========================
// Navbar: scroll state
// ========================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ========================
// Scroll reveal
// ========================
const revealEls = document.querySelectorAll(
  '.project-card, .cert-card, .about-grid, .contact-inner, .skills-tags'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in grids
      const delay = entry.target.closest('.projects-grid, .certs-grid')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ========================
// Section label counter animation
// ========================
document.querySelectorAll('.section-label').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateX(-10px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  const labelObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0)';
      labelObserver.unobserve(entry.target);
    }
  }, { threshold: 0.5 });

  labelObserver.observe(el);
});
