import { createIcons, icons } from 'lucide';
import './ania-widget.js';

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

  // Encabezado inteligente: compacto al bajar en escritorio (> 1240px), completo al subir (sin afectar móvil)
  const headerEl = document.getElementById('global-header');
  if (headerEl) {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateHeaderState = () => {
      const currentY = window.scrollY;
      const isDesktop = window.innerWidth > 1240;

      headerEl.classList.toggle('is-scrolled', currentY > 20);

      if (!isDesktop) {
        headerEl.classList.remove('is-compact');
        lastScrollY = currentY;
        ticking = false;
        return;
      }

      const delta = currentY - lastScrollY;

      if (currentY <= 60) {
        headerEl.classList.remove('is-compact');
      } else if (delta > 8 && currentY > 110) {
        headerEl.classList.add('is-compact');
      } else if (delta < -8) {
        headerEl.classList.remove('is-compact');
      }

      lastScrollY = currentY;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', updateHeaderState, { passive: true });
    updateHeaderState();
  }

  // Menú móvil
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navDrawer = document.getElementById('nav-drawer');
  if (menuBtn && navDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuBtn.innerHTML = isOpen
        ? '<i data-lucide="x" style="width:22px; height:22px;"></i>'
        : '<i data-lucide="menu" style="width:22px; height:22px;"></i>';
      refreshIcons();
    });
  }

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

  refreshIcons();
});