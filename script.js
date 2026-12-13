// Configuración de WhatsApp: reemplaza con el número real (código de país + número, sin '+' ni espacios)
const WHATSAPP_NUMBER = '584241698143'; // Número de WhatsApp de Alessandra Fontana (+58 424-1698143)
const DEFAULT_WA_MESSAGE =
  'Hola Ale, vengo de tu web y me gustaría información para agendar una consulta';

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initNavbarScroll();
  initMobileMenu();
  initFaqAccordion();
  initScrollReveal();
  initPhotoFallback();
  initCurrentYear();
});

function initWhatsAppLinks() {
  const links = document.querySelectorAll('.js-whatsapp');
  links.forEach((link) => {
    const customMsg = link.dataset.msg;
    const message = customMsg ? customMsg : DEFAULT_WA_MESSAGE;
    const encoded = encodeURIComponent(message);
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  });
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const toggleShadow = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  toggleShadow();
  window.addEventListener('scroll', toggleShadow, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  if (!toggleBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    mobileMenu.classList.toggle('hidden', !isOpen);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  if (!triggers.length) return;

  const closeItem = (trigger) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    trigger.setAttribute('aria-expanded', 'false');
    if (panel) {
      panel.classList.remove('is-open');
      panel.setAttribute('hidden', '');
    }
  };

  const openItem = (trigger) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    trigger.setAttribute('aria-expanded', 'true');
    if (panel) {
      panel.removeAttribute('hidden');
      // Forzar reflow para activar la transición CSS tras quitar [hidden]
      void panel.offsetHeight;
      panel.classList.add('is-open');
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      triggers.forEach((other) => {
        if (other !== trigger) closeItem(other);
      });
      if (isExpanded) {
        closeItem(trigger);
      } else {
        openItem(trigger);
      }
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initPhotoFallback() {
  const photo = document.getElementById('hero-photo');
  if (!photo) return;

  const hideIfBroken = () => {
    photo.classList.add('hidden');
  };

  photo.addEventListener('error', hideIfBroken);
  if (photo.complete && photo.naturalWidth === 0) {
    hideIfBroken();
  }
}

function initCurrentYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
