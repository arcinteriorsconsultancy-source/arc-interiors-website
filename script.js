const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello ARC Interiors & Consultancy, I would like to enquire about a project.',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Project: ${data.get('project')}`,
    `Details: ${data.get('message') || 'Not provided'}`
  ].join('\n');
  window.open(`https://wa.me/918169476990?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
