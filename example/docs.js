// CJ UI Kit — Documentation interactions

// Copy code buttons
document.querySelectorAll('pre').forEach((block) => {
  const button = document.createElement('button');
  button.className = 'copy-button';
  button.textContent = 'Copy code';

  block.parentElement.insertBefore(button, block);

  button.addEventListener('click', async () => {
    const code = block.innerText;

    try {
      await navigator.clipboard.writeText(code);
      button.textContent = 'Copied!';
    } catch (error) {
      button.textContent = 'Copy unavailable';
    }

    setTimeout(() => {
      button.textContent = 'Copy code';
    }, 1800);
  });
});

// Navigation
const navLinks = [
  ...document.querySelectorAll('.sidebar nav .nav-link')
];

const sections = navLinks
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute('href'))
  }))
  .filter((item) => item.section);

function setActiveLink(activeLink) {
  if (!activeLink) return;

  navLinks.forEach((link) => {
    const active = link === activeLink;

    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// Navigation tracking
let pendingLink = null;
let scrollEndTimer = null;
let scrollScheduled = false;

function updateActiveSection() {
  const activationPoint = window.innerHeight * 0.32;
  let current = sections[0];

  sections.forEach((item) => {
    if (
      item.section.getBoundingClientRect().top <= activationPoint
    ) {
      current = item;
    }
  });

  if (current) setActiveLink(current.link);
}

function finishNavigation() {
  clearTimeout(scrollEndTimer);

  if (pendingLink) {
    setActiveLink(pendingLink);
    pendingLink = null;
  } else {
    updateActiveSection();
  }
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    pendingLink = link;
    setActiveLink(link);
    clearTimeout(scrollEndTimer);

    // Fallback if no scroll event occurs.
    scrollEndTimer = setTimeout(finishNavigation, 500);
  });
});

window.addEventListener('scroll', () => {
  if (pendingLink) {
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(finishNavigation, 250);
    return;
  }

  if (scrollScheduled) return;

  scrollScheduled = true;

  requestAnimationFrame(() => {
    updateActiveSection();
    scrollScheduled = false;
  });
}, { passive: true });

window.addEventListener('scrollend', finishNavigation);
window.addEventListener('resize', updateActiveSection);

// Restore navigation state on page load
const initialLink = navLinks.find(
  (link) => link.getAttribute('href') === location.hash
);

if (initialLink) {
  setActiveLink(initialLink);
} else {
  updateActiveSection();
}


/* CJ desktop sidebar toggle */
(() => {
  const appShell = document.querySelector('.app-shell');
  const sidebar = document.querySelector('#cj-documentation-sidebar');
  const toggle = document.querySelector('#cj-sidebar-toggle');
  const desktopQuery = window.matchMedia('(min-width: 851px)');

  if (!appShell || !sidebar || !toggle) return;

  toggle.addEventListener('click', () => {
    if (!desktopQuery.matches) return;

    const isCollapsed = appShell.classList.toggle('sidebar-collapsed');
    toggle.setAttribute('aria-expanded', String(!isCollapsed));
    toggle.setAttribute(
      'aria-label',
      isCollapsed ? 'Open documentation sidebar' : 'Close documentation sidebar'
    );
    toggle.setAttribute(
      'title',
      isCollapsed ? 'Open sidebar' : 'Close sidebar'
    );
  });
})();


/* CJ MOBILE NAVIGATION */
(() => {
  const sidebar = document.querySelector('#cj-documentation-sidebar');
  const toggle = document.querySelector('#cj-mobile-menu-toggle');
  const nav = document.querySelector('#cj-mobile-navigation');
  const mobileQuery = window.matchMedia('(max-width: 600px)');

  if (!sidebar || !toggle || !nav) return;

  function setMenuOpen(open) {
    sidebar.classList.toggle('mobile-nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    toggle.setAttribute(
      'title',
      open ? 'Close navigation' : 'Open navigation'
    );
    toggle.querySelector('span').textContent = open ? '×' : '☰';
  }

  toggle.addEventListener('click', () => {
    if (!mobileQuery.matches) return;
    setMenuOpen(!sidebar.classList.contains('mobile-nav-open'));
  });

  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  mobileQuery.addEventListener('change', () => setMenuOpen(false));
})();
