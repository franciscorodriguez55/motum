// Customer Success: pestañas Implementación / Crecimiento continuo.
// Sin JavaScript no hay pestañas y los dos bloques se leen uno tras otro.
const caja = document.querySelector('[data-cs-tabs]');

if (caja) {
  const lista = caja.querySelector('[role="tablist"]');
  const tabs = Array.from(lista.querySelectorAll('[role="tab"]'));

  const elegir = (tab, enfocar) => {
    tabs.forEach((t) => {
      const activa = t === tab;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(activa));
      t.tabIndex = activa ? 0 : -1;
      panel.hidden = !activa;
    });
    if (enfocar) tab.focus();
  };

  tabs.forEach((t, i) => {
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', t.id);
    t.addEventListener('click', () => elegir(t));
    t.addEventListener('keydown', (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!paso) return;
      e.preventDefault();
      elegir(tabs[(i + paso + tabs.length) % tabs.length], true);
    });
  });

  lista.hidden = false;
  elegir(tabs[0]);
}
