// ===========================
// Mobile navigation
// ===========================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

function openMenu() {
  navMenu.classList.add('show');
  navToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navMenu.classList.remove('show');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (navToggle) {
  navToggle.addEventListener('click', openMenu);
}

if (navClose) {
  navClose.addEventListener('click', closeMenu);
}

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const isOpen = navMenu.classList.contains('show');
  if (!isOpen) return;
  const clickedInsideMenu = navMenu.contains(e.target);
  const clickedToggle = navToggle.contains(e.target);
  if (!clickedInsideMenu && !clickedToggle) {
    closeMenu();
  }
});

// Close menu on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('show')) {
    closeMenu();
    navToggle.focus();
  }
});

// ===========================
// Header scroll state
// ===========================
const header = document.getElementById('header');

function handleHeaderScroll() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();

// ===========================
// Active nav link on scroll
// ===========================
const sections = document.querySelectorAll('section[id]');

function setActiveLink() {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);

    if (!link) return;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

// ===========================
// Reveal on scroll
// ===========================
const revealTargets = [
  '.about__card',
  '.about__detail',
  '.about__stat',
  '.skill-category',
  '.timeline__item',
  '.experience__card',
  '.experience__note',
  '.contact__info',
  '.contact__form-wrap'
];

const revealElements = document.querySelectorAll(revealTargets.join(', '));
revealElements.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ===========================
// Contact form (mailto)
// ===========================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form__status ${type}`;
}

function clearStatus() {
  formStatus.textContent = '';
  formStatus.className = 'form__status';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearStatus();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Update this address to your real email
    const recipient = 'your.email@example.com';

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Hi,\n\n${message}\n\n---\nName: ${name}\nEmail: ${email}`
    );

    const mailtoLink = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

    showStatus('Opening your email app...', 'success');
    window.location.href = mailtoLink;

    // Give the mail client a moment to open, then reset
    setTimeout(() => {
      contactForm.reset();
      showStatus('Your message is ready in your email app. You can also send me a message directly.', 'success');
    }, 600);
  });

  // Clear status when user edits after an error/success
  contactForm.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      if (formStatus.textContent) clearStatus();
    });
  });
}

// ===========================
// Footer year
// ===========================
const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
