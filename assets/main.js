// Hide header on scroll down, show on scroll up
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (!header) return;
  if (window.scrollY > lastScrollY && window.scrollY > 80) {
    header.classList.add('hide-on-scroll');
  } else {
    header.classList.remove('hide-on-scroll');
  }
  lastScrollY = window.scrollY;
});
// Close mobile menu when a link is clicked
if (mobileMenuBtn && mainNavMenu) {
  mainNavMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mainNavMenu.classList.contains('open')) {
        mainNavMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    });
  });
}

// Prevent background scroll when menu is open
const observer = new MutationObserver(() => {
  if (mainNavMenu.classList.contains('open')) {
    document.body.classList.add('no-scroll');
  } else {
    document.body.classList.remove('no-scroll');
  }
});
if (mainNavMenu) {
  observer.observe(mainNavMenu, { attributes: true, attributeFilter: ['class'] });
}
// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNavMenu = document.getElementById('main-nav-menu');
if (mobileMenuBtn && mainNavMenu) {
  mobileMenuBtn.addEventListener('click', function() {
    const isOpen = mainNavMenu.classList.toggle('open');
    this.setAttribute('aria-expanded', isOpen);
    // Animate hamburger to X
    this.classList.toggle('active', isOpen);
  });
}
// ZHDMI Website Main JS
// Smooth scroll for navigation

document.querySelectorAll('.main-nav a, .cta-buttons a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Newsletter form (dummy handler)
document.querySelector('.newsletter')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for subscribing!');
  this.reset();
});

// WhatsApp chat button floating animation
const whatsappBtn = document.querySelector('.whatsapp-chat');
if (whatsappBtn) {
  whatsappBtn.animate([
    { transform: 'translateY(0)' },
    { transform: 'translateY(-8px)' },
    { transform: 'translateY(0)' }
  ], {
    duration: 1800,
    iterations: Infinity
  });
}

// Gentle fade-in for sections
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});
