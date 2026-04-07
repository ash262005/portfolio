/* ─── OCEAN GRADIENT — app.js ──────────────────────────────── */

/* ── Navbar scroll effect ─────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

/* ── Hamburger menu ───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Active nav link on scroll ────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
const observerNav = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' });
sections.forEach(s => observerNav.observe(s));

/* ── Scroll reveal ────────────────────────────────────────── */
function addRevealClasses() {
  const targets = [
    // hero
    { sel: '#hero-badge',    delay: '' },
    { sel: '#hero-title',    delay: 'reveal-delay-1' },
    { sel: '#hero-subtitle', delay: 'reveal-delay-2' },
    { sel: '#hero-actions',  delay: 'reveal-delay-3' },
    { sel: '#hero-stats',    delay: 'reveal-delay-4' },
    { sel: '#hero-visual',   delay: 'reveal-delay-2' },
    // about
    { sel: '#about-img',  delay: '' },
    { sel: '#about-text', delay: 'reveal-delay-1' },
    // services
    { sel: '#svc-1', delay:'' },
    { sel: '#svc-2', delay:'reveal-delay-1' },
    { sel: '#svc-3', delay:'reveal-delay-2' },
    { sel: '#svc-4', delay:'' },
    { sel: '#svc-5', delay:'reveal-delay-1' },
    { sel: '#svc-6', delay:'reveal-delay-2' },
    // work
    { sel: '#filter-bar', delay:'' },
    { sel: '#proj-1', delay:'' },
    { sel: '#proj-2', delay:'reveal-delay-1' },
    { sel: '#proj-3', delay:'' },
    { sel: '#proj-4', delay:'reveal-delay-1' },
    // skills
    { sel: '#skills-design', delay:'' },
    { sel: '#skills-dev',    delay:'reveal-delay-1' },
    { sel: '#skills-tools',  delay:'reveal-delay-2' },
    // testimonials
    { sel: '#testi-1', delay:'' },
    { sel: '#testi-2', delay:'reveal-delay-1' },
    { sel: '#testi-3', delay:'reveal-delay-2' },
    // contact
    { sel: '#contact-text', delay:'' },
    { sel: '#contact-form', delay:'reveal-delay-1' },
  ];
  targets.forEach(({ sel, delay }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.classList.add('reveal');
    if (delay) el.classList.add(delay);
  });
}
addRevealClasses();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Skill bar animation ──────────────────────────────────── */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

/* ── Work filter ──────────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards  = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    workCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      if (match) {
        card.classList.remove('hidden');
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = '';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.96)';
        setTimeout(() => card.classList.add('hidden'), 300);
      }
    });
  });
});

/* ── Contact form ─────────────────────────────────────────── */
const form       = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn  = document.getElementById('form-submit');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('form-name').value.trim();
  const email   = document.getElementById('form-email').value.trim();
  const message = document.getElementById('form-message').value.trim();

  if (!name || !email || !message) {
    [!name && 'form-name', !email && 'form-email', !message && 'form-message']
      .filter(Boolean)
      .forEach(id => {
        const el = document.getElementById(id);
        el.style.borderColor = 'rgba(255, 80, 80, 0.6)';
        el.style.boxShadow   = '0 0 0 3px rgba(255,80,80,0.1)';
        el.addEventListener('input', () => {
          el.style.borderColor = '';
          el.style.boxShadow   = '';
        }, { once: true });
      });
    return;
  }

  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'Sending…';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').textContent = 'Send Message';
    form.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1400);
});

/* ── Smooth mouse parallax on orbs ───────────────────────── */
const orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  orbs.forEach((orb, i) => {
    const depth = (i + 1) * 10;
    orb.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
  });
}, { passive: true });

/* ── Cursor glow on service cards ─────────────────────────── */
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
  });
});

/* ── Back to top smooth ─────────────────────────────────────  */
document.getElementById('back-top')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Typing effect on hero title ─────────────────────────── */
function initTypingCursor() {
  const title = document.getElementById('hero-title');
  if (!title) return;
  const cursor = document.createElement('span');
  cursor.textContent = '_';
  cursor.style.cssText = `
    display: inline-block;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: blink 1.1s step-end infinite;
    margin-left: 2px;
    font-weight: 300;
  `;
  if (!document.getElementById('blink-style')) {
    const style = document.createElement('style');
    style.id = 'blink-style';
    style.textContent = `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
    document.head.appendChild(style);
  }
  title.appendChild(cursor);
}
initTypingCursor();

console.log('%c🌊 Ocean Gradient Portfolio', 'color:#4facfe;font-size:18px;font-weight:bold;');
console.log('%cDesigned & Built with ❤️ — Open to freelance & collaboration!', 'color:#00f2fe;font-size:12px;');
