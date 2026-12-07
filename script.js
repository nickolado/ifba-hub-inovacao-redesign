'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const a11yStatus = document.getElementById('a11y-status');

  function announceA11y(message) {
    if (!a11yStatus) return;
    a11yStatus.textContent = '';
    window.setTimeout(() => {
      a11yStatus.textContent = message;
    }, 30);
  }

  /* ========================================================================
     1. Alto Contraste com estado programático (P-14 — WCAG 4.1.2)
     ======================================================================== */
  const contrastToggle = document.getElementById('contrast-toggle');

  function applyContrast(enabled, notify = false) {
    document.body.classList.toggle('high-contrast', enabled);
    if (contrastToggle) {
      contrastToggle.setAttribute('aria-pressed', String(enabled));
    }
    if (notify) {
      announceA11y(enabled ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.');
    }
  }

  try {
    applyContrast(localStorage.getItem('ifba-high-contrast') === 'true', false);
  } catch {
    applyContrast(false, false);
  }

  if (contrastToggle) {
    contrastToggle.addEventListener('click', () => {
      const nextState = !document.body.classList.contains('high-contrast');
      applyContrast(nextState, true);
      try {
        localStorage.setItem('ifba-high-contrast', String(nextState));
      } catch {
        /* Armazenamento opcional */
      }
    });
  }

  /* ========================================================================
     2. Controle de Tamanho da Fonte (apoio para baixa visão — Persona Lúcia)
     ======================================================================== */
  const FONT_STEPS = [0.9, 1, 1.12, 1.25];
  let fontIndex = 1;

  function applyFontScale(index, notify = false) {
    fontIndex = Math.max(0, Math.min(FONT_STEPS.length - 1, index));
    const scale = FONT_STEPS[fontIndex];
    document.documentElement.style.setProperty('--font-scale', String(scale));
    if (notify) {
      const percent = Math.round(scale * 100);
      announceA11y(`Tamanho do texto ajustado para ${percent}%.`);
    }
    try {
      localStorage.setItem('ifba-font-index', String(fontIndex));
    } catch {
      /* Armazenamento opcional */
    }
  }

  try {
    const savedIndex = Number(localStorage.getItem('ifba-font-index'));
    if (Number.isInteger(savedIndex) && savedIndex >= 0 && savedIndex < FONT_STEPS.length) {
      applyFontScale(savedIndex, false);
    }
  } catch {
    /* Padrão */
  }

  const fontDecrease = document.getElementById('font-decrease');
  const fontReset = document.getElementById('font-reset');
  const fontIncrease = document.getElementById('font-increase');

  if (fontDecrease) fontDecrease.addEventListener('click', () => applyFontScale(fontIndex - 1, true));
  if (fontReset) fontReset.addEventListener('click', () => applyFontScale(1, true));
  if (fontIncrease) fontIncrease.addEventListener('click', () => applyFontScale(fontIndex + 1, true));

  /* ========================================================================
     3. Menu Móvel Operável por Teclado e Escape (P-01)
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('navegacao-principal');
  const mobileMedia = window.matchMedia('(max-width: 820px)');

  function setMenuOpen(open) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    primaryNav.classList.toggle('is-open', open);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });

    primaryNav.addEventListener('click', (event) => {
      if (mobileMedia.matches && event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMedia.matches && primaryNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    mobileMedia.addEventListener('change', (event) => {
      if (!event.matches) {
        setMenuOpen(false);
      }
    });
  }

  /* ========================================================================
     4. Grupos de Filtros Acessíveis (Serviços, Cursos, Bloco Editorial)
     ======================================================================== */
  function setupFilterGroup({ groupName, gridId, liveId, itemLabel }) {
    const bar = document.querySelector(`[data-filter-group="${groupName}"]`);
    const grid = document.getElementById(gridId);
    const live = document.getElementById(liveId);
    if (!bar || !grid) return;

    const buttons = [...bar.querySelectorAll('button[data-filter]')];
    const items = [...grid.children];

    function applyFilter(filterValue, buttonText, announce = false) {
      let visibleCount = 0;
      items.forEach((item) => {
        const tags = (item.dataset.tags || '').split(/\s+/);
        const match = filterValue === 'todos' || tags.includes(filterValue);
        item.hidden = !match;
        if (match) visibleCount += 1;
      });

      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterValue));
      });

      if (announce && live) {
        live.textContent = `Filtro "${buttonText}": exibindo ${visibleCount} ${itemLabel}.`;
      }
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        applyFilter(button.dataset.filter, button.textContent.trim(), true);
      });

      button.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = buttons.length - 1;
        if (nextIndex !== null) {
          event.preventDefault();
          buttons[nextIndex].focus();
        }
      });
    });

    const initialBtn = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') || buttons[0];
    if (initialBtn) {
      applyFilter(initialBtn.dataset.filter, initialBtn.textContent.trim(), false);
    }
  }

  setupFilterGroup({
    groupName: 'services',
    gridId: 'services-grid',
    liveId: 'services-live',
    itemLabel: 'serviços',
  });

  setupFilterGroup({
    groupName: 'courses',
    gridId: 'courses-grid',
    liveId: 'courses-live',
    itemLabel: 'modalidades de curso',
  });

  setupFilterGroup({
    groupName: 'editorial',
    gridId: 'editorial-grid',
    liveId: 'editorial-live',
    itemLabel: 'publicações',
  });

  /* ========================================================================
     5. Carrossel Acessível WAI-ARIA APG com Pausa Persistente (P-13, T4)
     ======================================================================== */
  const carousel = document.getElementById('avisos-carrossel');
  const slides = carousel ? [...carousel.querySelectorAll('.carousel-slide')] : [];
  const tabsContainer = document.getElementById('carousel-tabs');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const pauseBtn = document.getElementById('carousel-pause');
  const carouselLive = document.getElementById('carousel-live');

  if (carousel && slides.length && tabsContainer) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentIndex = 0;
    let userPaused = prefersReducedMotion;
    let pointerOrFocusPaused = false;
    let timerId = null;

    const tabButtons = slides.map((slide, index) => {
      const title = slide.dataset.slideTitle || `Aviso ${index + 1}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-tab-btn';
      btn.textContent = `${index + 1}. ${title}`;
      btn.setAttribute('aria-label', `${index + 1}. ${title} (aviso ${index + 1} de ${slides.length})`);
      btn.addEventListener('click', () => {
        showSlide(index, true);
      });
      btn.addEventListener('keydown', (event) => {
        let target = null;
        if (event.key === 'ArrowRight') target = (index + 1) % slides.length;
        if (event.key === 'ArrowLeft') target = (index - 1 + slides.length) % slides.length;
        if (event.key === 'Home') target = 0;
        if (event.key === 'End') target = slides.length - 1;
        if (target !== null) {
          event.preventDefault();
          showSlide(target, true);
          tabButtons[target].focus();
        }
      });
      tabsContainer.append(btn);
      return btn;
    });

    function showSlide(index, announce = false) {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.hidden = i !== currentIndex;
      });
      tabButtons.forEach((btn, i) => {
        btn.setAttribute('aria-current', String(i === currentIndex));
      });
      if (announce && carouselLive) {
        const title = slides[currentIndex].dataset.slideTitle || `Aviso ${currentIndex + 1}`;
        carouselLive.textContent = `Exibindo aviso ${currentIndex + 1} de ${slides.length}: ${title}.`;
      }
    }

    function updatePauseButton() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
      pauseBtn.textContent = userPaused ? 'Retomar rotação' : 'Pausar rotação';
    }

    function stopAutoplay() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function syncAutoplay() {
      stopAutoplay();
      if (!userPaused && !pointerOrFocusPaused) {
        timerId = window.setInterval(() => {
          showSlide(currentIndex + 1, false);
        }, 7000);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => showSlide(currentIndex - 1, true));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => showSlide(currentIndex + 1, true));
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        userPaused = !userPaused;
        updatePauseButton();
        syncAutoplay();
        if (carouselLive) {
          carouselLive.textContent = userPaused
            ? 'Rotação automática do carrossel pausada.'
            : 'Rotação automática do carrossel retomada.';
        }
      });
    }

    carousel.addEventListener('mouseenter', () => {
      pointerOrFocusPaused = true;
      syncAutoplay();
    });
    carousel.addEventListener('mouseleave', () => {
      pointerOrFocusPaused = false;
      syncAutoplay();
    });
    carousel.addEventListener('focusin', () => {
      pointerOrFocusPaused = true;
      syncAutoplay();
    });
    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        pointerOrFocusPaused = false;
        syncAutoplay();
      }
    });

    showSlide(0, false);
    updatePauseButton();
    syncAutoplay();
  }

  /* ========================================================================
     6. Busca de Campi por Cidade e Território de Identidade (P-08, Storyboard 2)
     ======================================================================== */
  const campusSearch = document.getElementById('campus-search');
  const campusTerritory = document.getElementById('campus-territory');
  const campusList = document.getElementById('campus-list');
  const campusCount = document.getElementById('campus-count');
  const campusEmpty = document.getElementById('campus-empty');

  function normalizeText(value) {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  if (campusSearch && campusTerritory && campusList) {
    const campusItems = [...campusList.querySelectorAll('.campus-item')];
    const totalCampi = campusItems.length;

    function filterCampi() {
      const query = normalizeText(campusSearch.value);
      const selectedTerritory = campusTerritory.value;
      let visible = 0;

      campusItems.forEach((item) => {
        const nameData = normalizeText(item.dataset.name || item.textContent);
        const territoryData = item.dataset.territory || '';
        const matchesQuery = !query || nameData.includes(query);
        const matchesTerritory = selectedTerritory === 'todos' || territoryData === selectedTerritory;
        const show = matchesQuery && matchesTerritory;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (campusEmpty) {
        campusEmpty.hidden = visible > 0;
      }

      if (campusCount) {
        const suffix = query ? ` para "${campusSearch.value.trim()}"` : '';
        campusCount.textContent =
          visible === 1
            ? `Exibindo 1 unidade (de ${totalCampi} unidades do IFBA)${suffix}.`
            : `Exibindo ${visible} de ${totalCampi} unidades do IFBA${suffix}.`;
      }
    }

    campusSearch.addEventListener('input', filterCampi);
    campusTerritory.addEventListener('change', filterCampi);
    filterCampi();
  }

  /* ========================================================================
     7. Carregamento Progressivo do Widget Oficial VLibras (P-15)
     Injetado via DOM para manter o HTML estático 100% válido no W3C Validator
     ======================================================================== */
  function initVLibras() {
    if (document.querySelector('[vw]')) return;

    const wrapper = document.createElement('div');
    wrapper.setAttribute('vw', '');
    wrapper.className = 'enabled';

    const accessButton = document.createElement('div');
    accessButton.setAttribute('vw-access-button', '');
    accessButton.className = 'active';

    const pluginWrapper = document.createElement('div');
    pluginWrapper.setAttribute('vw-plugin-wrapper', '');

    const topWrapper = document.createElement('div');
    topWrapper.className = 'vw-plugin-top-wrapper';
    pluginWrapper.append(topWrapper);

    wrapper.append(accessButton, pluginWrapper);
    document.body.append(wrapper);

    const script = document.createElement('script');
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    script.onload = () => {
      if (window.VLibras && typeof window.VLibras.Widget === 'function') {
        new window.VLibras.Widget('https://vlibras.gov.br/app');
      }
    };
    document.body.append(script);
  }

  initVLibras();
});
