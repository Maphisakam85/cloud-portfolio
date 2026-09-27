// Native anchor navigation preserves URLs and browser history.
const navbar = document.querySelector('.navbar');
const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

const image = document.getElementById('sentinel-img');
const frame = image.closest('.sentinel-img-frame');
image.addEventListener('error', () => frame.classList.add('empty'));
image.addEventListener('load', () => frame.classList.remove('empty'));
if (image.complete && !image.naturalWidth) frame.classList.add('empty');
document.querySelectorAll('.preview-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.preview-tab').forEach(other => {
      const selected = other === button;
      other.classList.toggle('active', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    frame.classList.remove('empty');
    image.alt = 'Sentinel ' + button.textContent.trim() + ' dashboard screenshot';
    image.src = 'assets/' + button.dataset.image;
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('.project-card, .cert-card, .about-grid, .contact-inner').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
