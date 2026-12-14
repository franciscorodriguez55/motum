import { createIcons, icons } from 'lucide';
import initAniaWidget from './ania-widget.js';
import { resolverRespuestaAnia } from '../data/ania-preguntas.js';

export function refreshIcons() {
  createIcons({ icons });
}

window.refreshIcons = refreshIcons;

window.goWithReturn = function (targetUrl, currentLabel) {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const separator = targetUrl.includes('?') ? '&' : '?';
  window.location.href = `${targetUrl}${separator}volver=${encodeURIComponent(currentFile)}&desde=${encodeURIComponent(currentLabel)}`;
};

document.addEventListener('DOMContentLoaded', () => {
  const rawPath = window.location.pathname.split('/').pop();
  const currentPage = (!rawPath || rawPath === '') ? 'index.html' : rawPath;
  const normalizedNavPage = currentPage === 'articulo.html' ? 'blog.html' : currentPage;

  // Marcar enlace activo (en index.html ninguno queda activo salvo el logo)
  document.querySelectorAll('[data-nav-page]').forEach((link) => {
    const target = link.getAttribute('data-nav-page');
    if (normalizedNavPage !== 'index.html' && target === normalizedNavPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Grupo del menú activo según la página actual
  document.querySelectorAll('[data-nav-group]').forEach((group) => {
    const pages = group.getAttribute('data-nav-group').split(' ');
    group.classList.toggle('is-current', pages.includes(currentPage));
  });

  // Destino del enlace "Saltar al contenido"
  const mainEl = document.querySelector('main');
  if (mainEl && !document.getElementById('contenido')) mainEl.id = 'contenido';

  // Año dinámico en el footer
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const headerEl = document.getElementById('global-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const scrim = document.getElementById('nav-scrim');
  const groups = Array.from(document.querySelectorAll('.nav-group'));
  const desktopMQ = window.matchMedia('(min-width: 1181px)');

  // Sombra del header al hacer scroll
  if (headerEl) {
    const onScroll = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const setGroup = (group, open) => {
    const trigger = group.querySelector('.nav-trigger');
    if (!trigger) return;
    group.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  const syncScrim = () => {
    if (!scrim) return;
    const anyOpen = groups.some((g) => g.classList.contains('open'));
    scrim.classList.toggle('visible', desktopMQ.matches && anyOpen);
  };

  const closeAllGroups = (except) => {
    groups.forEach((g) => { if (g !== except) setGroup(g, false); });
    syncScrim();
  };

  const openGroup = (group) => {
    closeAllGroups(group);
    setGroup(group, true);
    syncScrim();
  };

  // Mega menú: hover con retardo en escritorio, clic en todos los tamaños
  groups.forEach((group) => {
    const trigger = group.querySelector('.nav-trigger');
    if (!trigger) return;
    let hoverTimer;

    trigger.addEventListener('click', () => {
      const isOpen = group.classList.contains('open');
      if (isOpen) {
        setGroup(group, false);
        closeAllGroups();
      } else {
        openGroup(group);
      }
    });

    group.addEventListener('mouseenter', () => {
      if (!desktopMQ.matches) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => openGroup(group), 90);
    });
    group.addEventListener('mouseleave', () => {
      if (!desktopMQ.matches) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => { setGroup(group, false); syncScrim(); }, 160);
    });
  });

  // Cerrar con Escape o clic fuera
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openOne = groups.find((g) => g.classList.contains('open'));
    if (openOne) {
      setGroup(openOne, false);
      closeAllGroups();
      openOne.querySelector('.nav-trigger')?.focus();
    } else if (navDrawer?.classList.contains('open')) {
      toggleDrawer(false);
      menuBtn?.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (desktopMQ.matches && !e.target.closest('.nav-group')) closeAllGroups();
  });
  scrim?.addEventListener('click', () => closeAllGroups());

  // Menú móvil (cajón)
  function toggleDrawer(force) {
    if (!navDrawer || !menuBtn) return;
    const isOpen = typeof force === 'boolean' ? force : !navDrawer.classList.contains('open');
    navDrawer.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('nav-locked', isOpen);
    if (!isOpen) closeAllGroups();
  }
  menuBtn?.addEventListener('click', () => toggleDrawer());

  // Al pasar a escritorio, limpiar estado del cajón
  desktopMQ.addEventListener('change', () => {
    toggleDrawer(false);
    closeAllGroups();
    scrim?.classList.remove('visible');
  });

  // Cerrar menús al seguir un enlace a la misma página (anclas)
  navDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      toggleDrawer(false);
      closeAllGroups();
    });
  });

  // Espaciado inferior del footer en Home para el dock 3D flotante
  const footerEl = document.getElementById('global-footer');
  if (footerEl && currentPage === 'index.html') {
    footerEl.style.paddingBottom = '5.75rem';
  }

  // Barra contextual de retorno (?volver= & ?desde=)
  const params = new URLSearchParams(window.location.search);
  const returnUrl = params.get('volver');
  const fromLabel = params.get('desde');

  if (returnUrl) {
    const returnBar = document.getElementById('context-return-bar');
    if (returnBar) {
      document.getElementById('return-context-label').textContent = `Navegaste aquí desde: ${fromLabel || 'la página anterior'}`;
      document.getElementById('return-btn-text').textContent = `Regresar a ${fromLabel || 'donde estaba'}`;
      document.getElementById('return-btn-link').href = returnUrl;
      returnBar.classList.add('visible');
    }
  }

  // Inicializa el widget de ANIA con respuestas locales de prueba
  initAniaWidget({
    greeting:
      'Hola, soy ANIA de Motum. Pruébame con preguntas como: "¿Dónde está la unidad XF5230?", "¿Hay robos en Celaya?" o "Show me units without position."',
    onSendMessage: (text, api) => resolverRespuestaAnia(text, api)
  });

  refreshIcons();
});
