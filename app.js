const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Close the mobile menu with Escape and hand focus back to the toggle.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !siteNav.classList.contains('open')) return;
  siteNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.focus();
});

// Underline the nav link for whichever section is currently being read.
if ('IntersectionObserver' in window) {
  const links = new Map();
  siteNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) links.set(section, link);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      siteNav.querySelectorAll('a.active').forEach((a) => a.classList.remove('active'));
      links.get(entry.target).classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  links.forEach((_, section) => observer.observe(section));
}

// Skill flowcharts: show one at a time. Without JS all of them stay visible.
const flows = document.querySelector('.flows');
if (flows) {
  const tabs = flows.querySelector('.flow-tabs');
  const show = (name) => {
    flows.querySelectorAll('.flow').forEach((f) => f.classList.toggle('active', f.dataset.flow === name));
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flow === name)));
  };
  tabs.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) show(button.dataset.flow);
  });
  tabs.hidden = false;
  flows.classList.add('tabbed');
  show('morning');
}

// Fade content in as it scrolls into view. Skipped for visitors who ask for reduced motion.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = document.querySelectorAll(
    'main .split > div > *, main .split > :not(div), main .band > .wrap > h2, main .row, main .small-list li, ' +
    'main .skills-title, main .skills-title ~ p, main .flows, .site-footer .wrap > *'
  );
  const reveal = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      entry.target.style.setProperty('--delay', `${Math.min(i, 6) * 80}ms`);
      entry.target.classList.add('shown');
      reveal.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -40px 0px' });

  items.forEach((item) => {
    item.classList.add('reveal');
    reveal.observe(item);
  });
}
