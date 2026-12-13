const WA = '918305986994'; // Gym WhatsApp / phone number
const header = document.querySelector('.site-header'),
  menu = document.querySelector('.menu-toggle'),
  nav = document.querySelector('.nav-links'),
  bar = document.querySelector('.progress'),
  topBtn = document.querySelector('.back-top');

function setMenu(open) {
  if (!nav || !menu) return;
  nav.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  menu.innerHTML = open ? '&times;' : '☰';
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false)
});
addEventListener('resize', () => {
  if (innerWidth > 1024 && nav?.classList.contains('open')) setMenu(false)
});
// mark current page in nav
const here = (location.pathname.split('/').pop() || 'index.html');
nav?.querySelectorAll('a:not(.nav-join)').forEach(a => {
  if (a.getAttribute('href') === here) {
    a.setAttribute('aria-current', 'page');
    a.style.color = 'var(--green)'
  }
});

function scrollUI() {
  let y = scrollY;
  header?.classList.toggle('scrolled', y > 30);
  topBtn?.classList.toggle('show', y > 450);
  if (bar) {
    let max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max ? y / max * 100 : 0) + '%'
  }
  let bg = document.querySelector('.hero-bg');
  if (bg && !matchMedia('(prefers-reduced-motion: reduce)').matches) bg.style.transform = `translateY(${y*.15}px) scale(1.04)`;
}
addEventListener('scroll', scrollUI, {
  passive: true
});
scrollUI();
topBtn?.addEventListener('click', () => scrollTo({
  top: 0,
  behavior: 'smooth'
}));
const observer = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('visible');
    observer.unobserve(e.target)
  }
}), {
  threshold: .12
});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const counters = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  let el = e.target,
    n = +el.dataset.count || 0,
    start = performance.now();

  function step(t) {
    let p = Math.min((t - start) / 1200, 1);
    el.textContent = Math.floor(n * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || '');
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step);
  counters.unobserve(el)
}), {
  threshold: .5
});
document.querySelectorAll('[data-count]').forEach(el => counters.observe(el));
document.querySelectorAll('[data-join]').forEach(b => b.addEventListener('click', () => {
  let msg = encodeURIComponent(`Hello SKY FIT GYM, I want to enquire about ${b.dataset.join}. Please share details.`);
  open(`https://wa.me/${WA}?text=${msg}`, '_blank', 'noopener')
}));
const box = document.querySelector('.lightbox'),
  boxImg = box?.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  let im = item.querySelector('img');
  if (!im || !box) return;
  boxImg.src = im.src;
  boxImg.alt = im.alt;
  box.classList.add('open');
  box.setAttribute('aria-hidden', 'false')
}));

function closeBox() {
  box?.classList.remove('open');
  box?.setAttribute('aria-hidden', 'true')
}
box?.querySelector('button')?.addEventListener('click', closeBox);
box?.addEventListener('click', e => {
  if (e.target === box) closeBox()
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeBox()
});
document.querySelector('#contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  let f = e.currentTarget;
  if (!f.reportValidity()) return;
  let d = new FormData(f),
    msg = encodeURIComponent(`Hello SKY FIT GYM!\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nMessage: ${d.get('message')}`);
  open(`https://wa.me/${WA}?text=${msg}`, '_blank', 'noopener')
});