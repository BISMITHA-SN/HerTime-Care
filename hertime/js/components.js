/* ============================================================
   HerTime Care — Shared Components (Navbar + Footer)
   ============================================================ */

const NAV_LINKS = [
  { href: 'index.html',          label: 'Home',        icon: '🏠' },
  { href: 'period-tracker.html', label: 'Period',      icon: '🩸' },
  { href: 'nutrition.html',      label: 'Nutrition',   icon: '🥗' },
  { href: 'exercise.html',       label: 'Exercise',    icon: '🧘' },
  { href: 'hydration.html',      label: 'Hydration',   icon: '💧' },
  { href: 'mood.html',           label: 'Mood',        icon: '😊' },
  { href: 'selfcare.html',       label: 'Self-Care',   icon: '🌸' },
  { href: 'music.html',          label: 'Relax',       icon: '🎵' },
  { href: 'emergency.html',      label: 'Emergency',   icon: '🚑' },
];

function renderNavbar() {
  const desktopLinks = NAV_LINKS.map(l =>
    `<li><a href="${l.href}">${l.label}</a></li>`
  ).join('');

  const mobileLinks = NAV_LINKS.map(l =>
    `<a href="${l.href}"><span>${l.icon}</span> ${l.label}</a>`
  ).join('');

  return `
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <a href="index.html" class="nav-brand">
      <span class="brand-icon">🌸</span>
      <span>HerTime Care</span>
    </a>
    <ul class="nav-links">${desktopLinks}</ul>
    <div class="nav-actions">
      <button class="theme-toggle" aria-label="Toggle dark mode">🌙</button>
      <button class="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="nav-mobile" role="navigation" aria-label="Mobile navigation">${mobileLinks}</div>
  `;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>🌸 HerTime Care</h3>
        <p>A modern, all-in-one wellness companion for tracking your cycle, nutrition, fitness, and mental health — built with care, designed for you.</p>
      </div>
      <div class="footer-col">
        <h4>Wellness Tools</h4>
        <ul>
          <li><a href="period-tracker.html">Period Tracker</a></li>
          <li><a href="hydration.html">Hydration Tracker</a></li>
          <li><a href="mood.html">Mood Tracker</a></li>
          <li><a href="exercise.html">Exercise Library</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Resources</h4>
        <ul>
          <li><a href="nutrition.html">Nutrition Guide</a></li>
          <li><a href="selfcare.html">Self-Care Tips</a></li>
          <li><a href="music.html">Relaxation Music</a></li>
        
        </ul>
      </div>
      <div class="footer-col">
        <h4>Support</h4>
        <ul>
          <li><a href="emergency.html">Emergency Help</a></li>
          
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 HerTime Care. All rights reserved.</p>
      <p>Made with 💗 for women's wellness</p>
    </div>
    <p class="footer-disclaimer">Disclaimer: HerTime Care provides general wellness information for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.</p>
  </footer>
  `;
}

function mountLayout() {
  const navPlaceholder = document.getElementById('navbar-root');
  const footerPlaceholder = document.getElementById('footer-root');
  if (navPlaceholder) navPlaceholder.innerHTML = renderNavbar();
  if (footerPlaceholder) footerPlaceholder.innerHTML = renderFooter();
}

document.addEventListener('DOMContentLoaded', () => {
  mountLayout();
  if (typeof ActiveNav !== 'undefined') ActiveNav.init();
  if (typeof MobileNav !== 'undefined') MobileNav.init();
  if (typeof NavbarScroll !== 'undefined') NavbarScroll.init();
  if (typeof Theme !== 'undefined') {
    Theme.init();
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => Theme.toggle());
    });
  }
});
