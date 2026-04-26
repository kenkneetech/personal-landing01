// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.timeline-item, .project-card, .interest-item, .section-lead, .section-heading, .section-label'
).forEach(el => { el.classList.add('reveal'); observer.observe(el); });

// Nav background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(14,17,23,.95)'
    : 'rgba(14,17,23,.7)';
});

// Mobile toggle (shows/hides links inline)
document.querySelector('.nav-toggle').addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  const cta   = document.querySelector('.nav-cta');
  const open  = links.style.display === 'flex';
  links.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:72px;left:0;right:0;background:#0e1117;padding:24px 5%;gap:20px;border-bottom:1px solid #1f2d45;';
  cta.style.display   = open ? '' : 'inline-flex';
  if (!open) { cta.style.cssText = 'display:inline-flex;margin:0 5% 20px;'; }
});
