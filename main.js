/* ═══════════════════════════════════════════════════
   Abdelrhman Mohamed Ali — Portfolio
   GSAP + ScrollTrigger + Lenis + SplitType + Swiper
═══════════════════════════════════════════════════ */

// ── Register plugins ─────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ── Lenis smooth scroll ─────────────────────────────
const lenis = new Lenis({
  duration: 1.1,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time));
gsap.ticker.lagSmoothing(0);

// ── Custom cursor ────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.08, ease: 'power2.out' });
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, [data-magnetic], .glass-card, .swiper-slide').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovering');
    follower.classList.add('hovering');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovering');
    follower.classList.remove('hovering');
  });
});

// ── Magnetic buttons ─────────────────────────────────
document.querySelectorAll('[data-magnetic]').forEach((btn) => {
  const strength = 0.35;
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: relX * strength, y: relY * strength, duration: 0.4, ease: 'power3.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
  });
});

// ── Navbar scroll state ──────────────────────────────
const navbar = document.getElementById('navbar');
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: (self) => {
    navbar.classList.toggle('scrolled', self.scroll() > 80);
  },
});

// ── Mobile menu ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// ── Loader ───────────────────────────────────────────
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderPercent = document.getElementById('loaderPercent');
const loaderOverlay = document.getElementById('loaderOverlay');

// Animate logo letters
gsap.to('.loader-logo-letter', {
  opacity: 1,
  y: 0,
  duration: 0.6,
  stagger: 0.15,
  ease: 'power3.out',
  delay: 0.2,
});

let progress = 0;
const loaderInterval = setInterval(() => {
  progress += Math.random() * 8 + 2;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loaderInterval);
    setTimeout(finishLoader, 400);
  }
  loaderBar.style.width = progress + '%';
  loaderPercent.textContent = Math.floor(progress) + '%';
}, 80);

function finishLoader() {
  gsap.to(loaderOverlay, {
    scaleY: 1,
    duration: 0.6,
    ease: 'power3.inOut',
    onComplete: () => {
      loader.style.display = 'none';
      lenis.start();
      initHeroAnimations();
    },
  });
}

lenis.stop();

// ── Hero animations ───────────────────────────────────
function initHeroAnimations() {
  const tl = gsap.timeline();

  tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
    .from('.hero-name .word', {
      y: '100%',
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power4.out',
    }, '-=0.3')
    .from('.hero-role', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-tagline', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-actions > *', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-stat', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.3')
    .from('.hero-stat-divider', { scaleY: 0, opacity: 0, duration: 0.4, stagger: 0.1 }, '-=0.4')
    .from('.photo-frame', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
    }, '-=1')
    .from('.photo-ring', { scale: 0, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.8')
    .from('.photo-glow', { opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
    .from('.float-badge', { x: (i) => (i % 2 === 0 ? -30 : 30), opacity: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
    .from('.scroll-indicator', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');

  // Mouse parallax on photo
  const photoWrap = document.getElementById('heroPhotoWrap');
  const photoFrame = document.getElementById('photoFrame');
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    gsap.to(photoFrame, {
      rotateY: dx * 6,
      rotateX: -dy * 6,
      duration: 0.8,
      ease: 'power2.out',
      transformPerspective: 800,
    });
    gsap.to(photoWrap, { x: dx * 12, y: dy * 12, duration: 0.8, ease: 'power2.out' });
  });

  // Typewriter
  startTypewriter();
}

// ── Typewriter ───────────────────────────────────────
function startTypewriter() {
  const el = document.getElementById('typewriter');
  const phrases = ['Full Stack PHP Developer', 'Web App Builder', 'UI/UX Enthusiast', 'Problem Solver'];
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (deleting) {
      charIdx--;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 300);
      } else {
        setTimeout(type, 40);
      }
    } else {
      charIdx++;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
      } else {
        setTimeout(type, 80);
      }
    }
  }
  type();
}

// ── Hero canvas particles ────────────────────────────
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.size = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(96, 165, 250, ${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 60; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  // Connect lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(96, 165, 250, ${0.08 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Hero photo scroll-fade (the requested effect) ────
// As you scroll up past the hero, the photo fades / dissolves out
const heroPhoto = document.getElementById('heroPhoto');
const heroSection = document.getElementById('hero');
const photoFrameEl = document.getElementById('photoFrame');

ScrollTrigger.create({
  trigger: heroSection,
  start: 'top top',
  end: 'bottom top',
  scrub: 1,
  onUpdate: (self) => {
    const p = self.progress;
    // Photo fades + scales + blurs as you scroll down (away from hero)
    gsap.set(heroPhoto, {
      opacity: 1 - p * 1.2,
      scale: 1 + p * 0.15,
      filter: `blur(${p * 8}px)`,
    });
    gsap.set(photoFrameEl, {
      y: p * -60,
      rotate: p * 3,
    });
    // Float badges fade faster
    document.querySelectorAll('.float-badge').forEach((b) => {
      gsap.set(b, { opacity: 1 - p * 1.5 });
    });
  },
});

// ── SplitText reveals for section titles ─────────────
document.querySelectorAll('.split-text').forEach((el) => {
  const split = new SplitType(el, { types: 'chars' });
  gsap.from(split.chars, {
    y: '100%',
    opacity: 0,
    duration: 0.8,
    stagger: 0.02,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    },
  });
});

// ── About section reveals ────────────────────────────
gsap.from('.about-desc', {
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.about', start: 'top 70%' },
});

gsap.from('.highlight-item', {
  x: -30,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.about-highlights', start: 'top 85%' },
});

gsap.from('.about-card', {
  y: 40,
  opacity: 0,
  duration: 0.7,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.about-cards-col', start: 'top 85%' },
});

// ── Skills section ───────────────────────────────────
gsap.from('.orbit-system', {
  scale: 0.6,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.skills', start: 'top 70%' },
});

gsap.from('.skill-card', {
  y: 30,
  opacity: 0,
  duration: 0.5,
  stagger: 0.05,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.skills-grid', start: 'top 85%' },
});

// Animate skill bars
document.querySelectorAll('.skill-bar').forEach((bar) => {
  const pct = bar.getAttribute('data-pct');
  ScrollTrigger.create({
    trigger: bar,
    start: 'top 90%',
    onEnter: () => {
      bar.style.width = pct + '%';
    },
  });
});

// ── Stats counters ───────────────────────────────────
document.querySelectorAll('.stat-item').forEach((item) => {
  const target = parseInt(item.getAttribute('data-count'));
  const suffix = item.getAttribute('data-suffix') || '';
  const numEl = item.querySelector('.count-num');
  const circle = item.querySelector('.progress');
  const circlePct = circle ? parseInt(circle.getAttribute('data-pct')) : 0;

  ScrollTrigger.create({
    trigger: item,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      // Count up
      let current = 0;
      const step = target / 60;
      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(counter);
        }
        numEl.textContent = Math.floor(current);
      }, 25);

      // Circle progress
      if (circle) {
        const offset = 251 - (251 * circlePct) / 100;
        circle.style.strokeDashoffset = offset;
      }
    },
  });
});

// ── Projects Swiper ──────────────────────────────────
const projectsSwiper = new Swiper('#projectsSwiper', {
  slidesPerView: 1,
  spaceBetween: 32,
  loop: true,
  grabCursor: true,
  speed: 800,
  parallax: true,
  autoplay: { delay: 5000, disableOnInteraction: false },
  pagination: { el: '#projectsPagination', clickable: true },
  navigation: { nextEl: '.project-next', prevEl: '.project-prev' },
  breakpoints: {
    1024: { slidesPerView: 1.5, spaceBetween: 40 },
  },
});

// ── 3D Tilt effect ───────────────────────────────────
document.querySelectorAll('[data-tilt]').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// ── MIXO mockups reveal ──────────────────────────────
document.querySelectorAll('.mockup-item').forEach((item) => {
  const dir = item.getAttribute('data-reveal');
  const from = { opacity: 0, duration: 1, ease: 'power3.out' };
  if (dir === 'left') from.x = -60;
  else if (dir === 'right') from.x = 60;
  else from.y = 60;

  gsap.from(item, {
    ...from,
    scrollTrigger: { trigger: item, start: 'top 85%' },
  });
});

// MIXO feature cards
gsap.from('.mixo-feature-card', {
  y: 40,
  opacity: 0,
  duration: 0.6,
  stagger: 0.05,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.mixo-features', start: 'top 80%' },
});

// ── Timeline ────────────────────────────────────────
document.querySelectorAll('.timeline-item').forEach((item) => {
  const side = item.getAttribute('data-side');
  gsap.from(item.querySelector('.timeline-content'), {
    x: side === 'left' ? -50 : 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: { trigger: item, start: 'top 85%' },
  });
  gsap.from(item.querySelector('.timeline-dot'), {
    scale: 0,
    duration: 0.5,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: item, start: 'top 85%' },
  });
});

// ── Services ─────────────────────────────────────────
gsap.from('.service-card', {
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.08,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.services-grid', start: 'top 80%' },
});

// ── Testimonials Swiper ──────────────────────────────
const testiSwiper = new Swiper('#testimonialsSwiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  autoplay: { delay: 5000, disableOnInteraction: false },
  pagination: { el: '.testi-pagination', clickable: true },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

gsap.from('.testi-card', {
  y: 40,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.testimonials', start: 'top 80%' },
});

// ── Contact ──────────────────────────────────────────
gsap.from('.contact-item', {
  x: -30,
  opacity: 0,
  duration: 0.5,
  stagger: 0.08,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.contact-card', start: 'top 85%' },
});

gsap.from('.form-group', {
  y: 20,
  opacity: 0,
  duration: 0.5,
  stagger: 0.08,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.contact-form', start: 'top 85%' },
});

// ── Contact form ─────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.classList.add('visible');
  contactForm.reset();
  setTimeout(() => formSuccess.classList.remove('visible'), 4000);
});

// ── Footer ───────────────────────────────────────────
gsap.from('.footer-top > *', {
  y: 30,
  opacity: 0,
  duration: 0.6,
  stagger: 0.15,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.footer', start: 'top 90%' },
});

// ── Section labels ───────────────────────────────────
document.querySelectorAll('.section-label').forEach((label) => {
  gsap.from(label, {
    x: -20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: { trigger: label, start: 'top 85%' },
  });
});

// ── Refresh ScrollTrigger after load ─────────────────
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
