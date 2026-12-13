// Configuración de WhatsApp: reemplaza con el número real (código de país + número, sin '+' ni espacios)
const WHATSAPP_NUMBER = '584241698143'; // Número de WhatsApp de Alessandra Fontana (+58 424-1698143)
const DEFAULT_WA_MESSAGE =
  'Hola Ale, vengo de tu web y me gustaría información para agendar una consulta';

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initNavbarScroll();
  initMobileMenu();
  initInBodyExplorer();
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

function initInBodyExplorer() {
  const stage = document.getElementById('inbody-stage');
  const panelContent = document.getElementById('inbody-panel-content');
  const stepLabelEl = document.getElementById('inbody-step-label');
  const titleEl = document.getElementById('inbody-panel-title');
  const descEl = document.getElementById('inbody-panel-desc');
  const metricsEl = document.getElementById('inbody-panel-metrics');
  const highlightEl = document.getElementById('inbody-panel-highlight');
  const nextBtn = document.getElementById('inbody-next-btn');

  if (!stage || !panelContent || !stepLabelEl || !titleEl || !descEl || !metricsEl || !highlightEl || !nextBtn) {
    return;
  }

  const INBODY_STEPS = [
    {
      step: 1,
      label: 'Paso 1 de 4 · Pantalla Superior',
      title: 'Lectura Clínica en 45 Segundos',
      description:
        'Mediante bioimpedancia multifrecuencia directa y sin fórmulas estimadas por edad o sexo, el equipo realiza una lectura no invasiva en solo 45 segundos. La Lic. Alessandra Fontana es pionera en Venezuela en integrar esta precisión clínica real dentro de cada consulta presencial.',
      metrics: [
        { name: 'Precisión clínica directa', status: 'Sin estimaciones', pct: 98, tone: 'salvia' },
        { name: 'Tiempo de medición', status: '45 segundos', pct: 82, tone: 'terracota' },
        { name: 'Reporte en consulta', status: '100% personalizado', pct: 94, tone: 'salvia' },
      ],
      highlight:
        '<strong>Diferenciador clínico:</strong> ves resultados reales de composición corporal desde el primer día, sin depender del número aislado de una balanza común.',
    },
    {
      step: 2,
      label: 'Paso 2 de 4 · Electrodos Manuales',
      title: 'Bioimpedancia Tetrapolar en Tren Superior',
      description:
        'Los mangos laterales con electrodos táctiles en pulgares y palmas envían microcorrientes imperceptibles para medir de forma independiente la masa muscular esquelética y el tejido graso de brazo derecho, brazo izquierdo y tronco.',
      metrics: [
        { name: 'Brazo derecho', status: 'Masa muscular equilibrada', pct: 82, tone: 'salvia' },
        { name: 'Brazo izquierdo', status: 'Simetría superior', pct: 80, tone: 'salvia' },
        { name: 'Tronco', status: 'Referencia metabólica', pct: 76, tone: 'terracota' },
      ],
      highlight:
        '<strong>Precisión segmentada:</strong> detecta desequilibrios entre ambos lados del cuerpo y protege tu tejido muscular durante cualquier proceso nutricional.',
    },
    {
      step: 3,
      label: 'Paso 3 de 4 · Plataforma Podal',
      title: 'Análisis Segmentado de Tren Inferior',
      description:
        'Los cuatro electrodos podales en talones y antepiés miden con exactitud la masa muscular esquelética de cada pierna, permitiendo evaluar simetría, fuerza funcional y tu progreso real al entrenar o transformar hábitos.',
      metrics: [
        { name: 'Pierna derecha', status: 'Masa muscular esquelética', pct: 85, tone: 'salvia' },
        { name: 'Pierna izquierda', status: 'Simetría óptima', pct: 84, tone: 'salvia' },
        { name: 'Progreso funcional', status: 'Seguimiento real', pct: 90, tone: 'terracota' },
      ],
      highlight:
        '<strong>Más allá del peso total:</strong> comprueba si estás ganando músculo de calidad y perdiendo grasa aunque la balanza tradicional no se mueva.',
    },
    {
      step: 4,
      label: 'Paso 4 de 4 · Escáner Central',
      title: 'Grasa Visceral y Balance Hídrico',
      description:
        'El análisis central cuantifica el nivel de grasa visceral y diferencia el agua intracelular de la extracelular. Esta lectura es clave en el enfoque de salud gastrointestinal de Mi Nutri y Yo para distinguir inflamación o retención real de líquidos.',
      metrics: [
        { name: 'Grasa visceral', status: 'Rango saludable', pct: 32, tone: 'terracota' },
        { name: 'Agua intracelular', status: 'Hidratación celular', pct: 66, tone: 'salvia' },
        { name: 'Balance hídrico (ECW)', status: 'Sin retención', pct: 38, tone: 'salvia' },
      ],
      highlight:
        '<strong>Conexión digestiva:</strong> nos ayuda a diferenciar hinchazón abdominal o retención inflamatoria de cambios reales en grasa corporal.',
    },
  ];

  const triggers = document.querySelectorAll('[data-inbody-step]');
  const dots = document.querySelectorAll('[data-inbody-dot]');
  let currentStep = 1;
  let transitionTimer = null;

  const renderMetrics = (metrics) =>
    metrics
      .map((item) => {
        const isTerracota = item.tone === 'terracota';
        const statusClass = isTerracota ? 'text-terracota' : 'text-salvia';
        const trackClass = isTerracota ? 'bg-terracota-light' : 'bg-salvia-50';
        const fillClass = isTerracota ? 'bg-terracota' : 'bg-salvia';
        return `
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-sm">
              <span class="font-semibold text-carbon">${item.name}</span>
              <span class="text-xs font-semibold ${statusClass}">${item.status}</span>
            </div>
            <div class="h-2.5 rounded-full ${trackClass} overflow-hidden">
              <div class="inbody-metric-bar h-full rounded-full ${fillClass}" style="width: ${item.pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');

  const updateControls = (stepNum) => {
    stage.setAttribute('data-active-step', String(stepNum));
    triggers.forEach((btn) => {
      const isSelected = Number(btn.getAttribute('data-inbody-step')) === stepNum;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    dots.forEach((dot) => {
      const isSelected = Number(dot.getAttribute('data-inbody-dot')) === stepNum;
      dot.classList.toggle('w-5', isSelected);
      dot.classList.toggle('bg-terracota', isSelected);
      dot.classList.toggle('w-1.5', !isSelected);
      dot.classList.toggle('bg-salvia/20', !isSelected);
    });
  };

  const applyStepContent = (data) => {
    stepLabelEl.textContent = data.label;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    metricsEl.innerHTML = renderMetrics(data.metrics);
    highlightEl.innerHTML = data.highlight;
  };

  const setStep = (stepNum, animate = true) => {
    const data = INBODY_STEPS.find((item) => item.step === stepNum);
    if (!data) return;

    currentStep = stepNum;
    updateControls(stepNum);

    if (!animate) {
      applyStepContent(data);
      return;
    }

    if (transitionTimer) clearTimeout(transitionTimer);
    panelContent.classList.add('is-transitioning');
    transitionTimer = setTimeout(() => {
      applyStepContent(data);
      void panelContent.offsetHeight;
      panelContent.classList.remove('is-transitioning');
    }, 150);
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetStep = Number(btn.getAttribute('data-inbody-step'));
      if (targetStep && targetStep !== currentStep) {
        setStep(targetStep, true);
      }
    });
  });

  nextBtn.addEventListener('click', () => {
    const nextStep = (currentStep % INBODY_STEPS.length) + 1;
    setStep(nextStep, true);
  });

  setStep(1, false);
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
