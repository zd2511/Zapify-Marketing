const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const serviceSelect = document.getElementById('serviceSelect');
document.querySelectorAll('[data-package]').forEach(button => {
  button.addEventListener('click', () => {
    const packageName = button.dataset.package;
    const option = Array.from(serviceSelect.options).find(item => item.textContent.startsWith(packageName + ' -'));
    if (option) serviceSelect.value = option.value;
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name') || '';
  const business = form.get('business') || 'Not provided';
  const email = form.get('email') || '';
  const service = form.get('service') || '';
  const message = form.get('message') || 'No additional details provided.';
  const body = [
    'Hello Zapify Marketing. I would like to enquire about social media marketing.',
    '',
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    `Package or service: ${service}`,
    '',
    `More about my needs: ${message}`
  ].join('\n');
  window.open(`https://wa.me/27743899657?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
});
