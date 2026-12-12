/* ============================
   APEX MOTORS — SCRIPT.JS
   Animations & Interactions
   ============================ */

'use strict';

// ===== LOADER =====
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const text = document.getElementById('loaderText');
  const steps = ['Initializing...', 'Loading assets...', 'Starting engines...', 'Welcome to APEX.'];
  let progress = 0;
  let stepIdx = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';

    const s = Math.floor((progress / 100) * steps.length);
    if (s < steps.length && s !== stepIdx) {
      stepIdx = s;
      text.textContent = steps[stepIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        triggerHeroAnimations();
      }, 500);
    }
  }, 80);

  document.body.style.overflow = 'hidden';
})();



// ===== NAVBAR SCROLL =====
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ===== PARTICLE CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.gold = Math.random() > 0.6;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.gold ? '#c9a227' : '#4a6080';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 100) * 0.12;
          ctx.strokeStyle = '#c9a227';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animFrame = requestAnimationFrame(animate);
  }
  animate();
})();

// ===== HERO 3D MOUSE PARALLAX =====
(function initHeroParallax() {
  const img = document.getElementById('heroCarImg');
  let lastX = 0, lastY = 0;

  document.addEventListener('mousemove', e => {
    const rx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ry = (e.clientY / window.innerHeight - 0.5) * 2;
    lastX += (rx - lastX) * 0.07;
    lastY += (ry - lastY) * 0.07;
    if (img) {
      img.style.transform = `translateY(${lastY * -12}px) rotateY(${lastX * 8}deg) rotateX(${lastY * -3}deg)`;
    }
  });
})();

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// ===== HERO ANIMATIONS TRIGGER =====
function triggerHeroAnimations() {
  const counters = document.querySelectorAll('.stat-num');
  setTimeout(() => {
    counters.forEach(el => animateCounter(el));
  }, 1800);
}

// ===== ADD REVEAL CLASSES TO ELEMENTS (must run before observer) =====
(function addRevealClasses() {
  const selectors = [
    '.section-header',
    '.car-card',
    '.gallery-item',
    '.spec-box',
    '.specs-img-wrap',
    '.specs-details',
    '.contact-form',
    '.footer-brand',
    '.footer-col',
    '.specs-tabs',
    '.testi-dots',
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.dataset.delay = (i % 4) * 100;
      }
    });
  });
})();

// ===== SCROLL REVEAL =====
(function initScrollReveal() {
  // Observe everything: .reveal (just assigned above) + always-hidden items
  const reveals = document.querySelectorAll('.reveal, .feature-item, .contact-info-item');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay) || 0;
        setTimeout(() => el.classList.add('visible'), delay);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = (i % 5) * 80;
    io.observe(el);
  });
})();

// ===== CARDS 3D TILT =====
(function initCardTilt() {
  const cards = document.querySelectorAll('.car-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      // Only tilt when not flipped
      if (!card.querySelector('.car-card-inner').style.transform) {
        card.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateZ(10px)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
})();

// ===== GALLERY 3D HOVER =====
(function initGallery3D() {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      item.style.transform = `perspective(600px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
    });
  });
})();

// ===== SPEC TABS =====
(function initSpecTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.specs-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel' + target.charAt(0).toUpperCase() + target.slice(1));
      if (panel) {
        panel.classList.add('active');
        // Animate bars
        setTimeout(() => {
          panel.querySelectorAll('.spec-bar-fill').forEach(bar => {
            bar.classList.remove('animated');
            void bar.offsetWidth; // reflow
            bar.classList.add('animated');
          });
        }, 50);
      }
    });
  });

  // Initial bar animation
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.spec-bar-fill').forEach(bar => {
          setTimeout(() => bar.classList.add('animated'), 200);
        });
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.specs-panel').forEach(p => io.observe(p));
})();

// ===== TESTIMONIAL CAROUSEL =====
(function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testi-dot');
  let current = 0;
  let timer;

  function showSlide(idx) {
    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    cards[idx].classList.add('active');
    dots[idx].classList.add('active');
    current = idx;
  }

  function nextSlide() {
    showSlide((current + 1) % cards.length);
  }

  function startTimer() {
    timer = setInterval(nextSlide, 5000);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      showSlide(parseInt(dot.dataset.idx));
      startTimer();
    });
  });

  startTimer();
})();

// ===== CONTACT FORM =====
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<span>Sending...</span>';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<span>✓ Request Sent!</span>';
      btn.style.background = 'linear-gradient(135deg, #2a9d8f, #40c9b5)';
      btn.style.opacity = '1';

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    }, 1500);
  });
})();

// ===== NAVBAR BURGER =====
(function initBurger() {
  const burger = document.getElementById('navBurger');
  const navLinks = document.querySelector('.nav-links');
  if (!burger || !navLinks) return;

  burger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(8,11,17,0.97)';
    navLinks.style.padding = '1.5rem 2rem';
    navLinks.style.borderTop = '1px solid rgba(201,162,39,0.15)';
    navLinks.style.backdropFilter = 'blur(20px)';
  });
})();

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});



// ===== SCROLL-LINKED PARALLAX =====
(function initScrollParallax() {
  const heroImg = document.querySelector('.hero-image-container');
  const ticker = document.querySelector('.ticker-wrap');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (heroImg) {
      heroImg.style.transform = `translateY(calc(-50% + ${sy * 0.35}px))`;
    }
  }, { passive: true });
})();
