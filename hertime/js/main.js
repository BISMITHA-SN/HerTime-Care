/* ============================================================
   HerTime Care — Core / Shared JavaScript
   Handles: navbar, theme toggle, mobile menu, scroll reveal,
   back-to-top, toasts, loading screen, active nav highlight
   ============================================================ */

/* ---------- Theme (Dark / Light) ---------- */
const Theme = {
  KEY: 'hertime_theme',
  init() {
    const saved = localStorage.getItem(this.KEY) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', saved);
    this.updateIcon(saved);
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(this.KEY, next);
    this.updateIcon(next);
    Toast.show(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
  },
  updateIcon(theme) {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }
};

/* ---------- Toast Notifications ---------- */
const Toast = {
  container: null,
  init() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'info', duration = 3000) {
    if (!this.container) this.init();
    const icons = { success: '✅', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 250);
    }, duration);
  }
};

/* ---------- Mobile Navigation ---------- */
const MobileNav = {
  init() {
    const hamburger = document.querySelector('.hamburger');
    const navMobile = document.querySelector('.nav-mobile');
    if (!hamburger || !navMobile) return;
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMobile.contains(e.target)) {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
};

/* ---------- Navbar Scroll Shadow ---------- */
const NavbarScroll = {
  init() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }
};

/* ---------- Active Nav Link Highlight ---------- */
const ActiveNav = {
  init() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
};

/* ---------- Back To Top ---------- */
const BackToTop = {
  init() {
    let btn = document.getElementById('back-to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'back-to-top';
      btn.setAttribute('aria-label', 'Back to top');
      btn.innerHTML = '↑';
      document.body.appendChild(btn);
    }
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
};

/* ---------- Scroll Reveal Animations ---------- */
const ScrollReveal = {
  observer: null,
  init() {
    const targets = document.querySelectorAll('.reveal, .stagger');
    if (!targets.length) return;
    if (!this.observer) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    }
    targets.forEach(t => {
      if (!t.classList.contains('visible')) this.observer.observe(t);
    });
  }
};

/* ---------- Animated Counters ---------- */
const Counters = {
  init() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => observer.observe(c));
  },
  animate(el) {
    const target = parseFloat(el.dataset.counter);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const decimals = (el.dataset.counter.split('.')[1] || '').length;
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) + suffix : Math.floor(value) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = (decimals ? target.toFixed(decimals) : target) + suffix;
    }
    requestAnimationFrame(step);
  }
};

/* ---------- Loading Screen ---------- */
const LoadingScreen = {
  init() {
    const screen = document.getElementById('loading-screen');
    if (!screen) return;
    const hide = () => screen.classList.add('hidden');
    if (document.readyState === 'complete') {
      setTimeout(hide, 200);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 300));
    }
    setTimeout(hide, 1800); // failsafe
  }
};

/* ---------- FAQ Accordion ---------- */
const FAQ = {
  init() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const question = item.querySelector('.faq-question');
      if (!question) return;
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
  }
};

/* ---------- Init Everything ---------- */
document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  Toast.init();
  MobileNav.init();
  NavbarScroll.init();
  ActiveNav.init();
  BackToTop.init();
  ScrollReveal.init();
  Counters.init();
  LoadingScreen.init();
  FAQ.init();

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => Theme.toggle());
  });
});
