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

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name') || '';
  const business = form.get('business') || 'Not provided';
  const email = form.get('email') || '';
  const service = form.get('service') || '';
  const message = form.get('message') || 'No additional details provided.';
  const body = [
    'Hello Zapify Marketing! I would like to enquire about a custom marketing quote.',
    '',
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    `Interested in: ${service}`,
    '',
    `A little more about my needs: ${message}`
  ].join('\n');
  window.open(`https://wa.me/27743899657?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
});
