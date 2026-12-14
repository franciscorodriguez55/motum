// Bienvenida: identifica si el visitante ya es cliente o es nuevo.
// - Nuevo     → lo lleva a Nosotros para conocer la historia.
// - Existente → se queda en el inicio, con accesos rápidos (plataforma, Academy, soporte).
// Los datos se guardan solo en este navegador (localStorage).
// PENDIENTE: enviar el registro al CRM (en guardarPerfil) y enlazar el aviso de privacidad.

const KEY = 'motum-visitante';
const KEY_OMITIDO = 'motum-bienvenida-omitida';
const DIAS_PARA_VOLVER_A_PREGUNTAR = 30;

export const ESTADOS = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero',
  'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla',
  'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas',
  'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas', 'Fuera de México'
];

export function leerPerfil() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (p && (p.tipo === 'nuevo' || p.tipo === 'cliente') && p.nombre) return p;
  } catch { /* sin datos */ }
  return null;
}

function guardarPerfil(perfil) {
  try { localStorage.setItem(KEY, JSON.stringify(perfil)); localStorage.removeItem(KEY_OMITIDO); } catch { /* sin almacenamiento */ }
  // Punto de integración con el CRM / analítica
  window.dispatchEvent(new CustomEvent('motum:visitante', { detail: perfil }));
}

function omitidoReciente() {
  try {
    const t = Number(localStorage.getItem(KEY_OMITIDO) || 0);
    return t && Date.now() - t < DIAS_PARA_VOLVER_A_PREGUNTAR * 864e5;
  } catch { return false; }
}

const primerNombre = (n) => n.trim().split(/\s+/)[0];

let dialog, lastFocus;

function construir() {
  dialog = document.createElement('div');
  dialog.className = 'welcome-layer';
  dialog.innerHTML = `
    <div class="welcome-scrim"></div>
    <div class="welcome welcome--ania" role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-desc">
      <button type="button" class="welcome__skip" data-welcome-skip>Ahora no</button>
      <div class="welcome__brand">
        <span class="ania-orb" aria-hidden="true"></span>
        <img class="welcome__ania-logo" src="imagenes/logo-ania.png" alt="Ania" width="84" height="42" />
      </div>
      <h2 id="welcome-title" class="welcome__title">Hola, soy Ania</h2>
      <p id="welcome-desc" class="welcome__desc">La asistente virtual de Motum. Cuéntame un poco de ti para mostrarte lo que más te sirve.</p>
      <form class="welcome__form" novalidate>
        <fieldset class="welcome__choice">
          <legend class="visually-hidden">¿Ya eres cliente Motum?</legend>
          <label class="welcome__option">
            <input type="radio" name="tipo" value="cliente" required />
            <span class="welcome__option-box"><i data-lucide="badge-check"></i><strong>Ya soy cliente</strong><small>Ir a mi plataforma y recursos</small></span>
          </label>
          <label class="welcome__option">
            <input type="radio" name="tipo" value="nuevo" />
            <span class="welcome__option-box"><i data-lucide="compass"></i><strong>Quiero conocer Motum</strong><small>Conocer quiénes somos</small></span>
          </label>
        </fieldset>
        <div class="welcome__fields">
          <label class="welcome__field">
            <span>Nombre</span>
            <input name="nombre" type="text" autocomplete="name" maxlength="60" required />
          </label>
          <label class="welcome__field">
            <span>Empresa</span>
            <input name="empresa" type="text" autocomplete="organization" maxlength="80" required />
          </label>
          <label class="welcome__field welcome__field--full">
            <span>Estado</span>
            <select name="estado" required>
              <option value="">Selecciona tu estado</option>
              ${ESTADOS.map(e => `<option>${e}</option>`).join('')}
            </select>
          </label>
        </div>
        <p class="welcome__error" role="alert" hidden></p>
        <button type="submit" class="welcome__submit">Continuar <i data-lucide="arrow-right"></i></button>
        <!-- PENDIENTE: enlazar el aviso de privacidad -->
        <p class="welcome__legal">Usamos estos datos solo para personalizar tu visita.</p>
      </form>
    </div>`;
  document.body.appendChild(dialog);
  if (window.refreshIcons) window.refreshIcons();

  const form = dialog.querySelector('form');
  const error = dialog.querySelector('.welcome__error');
  const submit = dialog.querySelector('.welcome__submit');

  form.addEventListener('input', () => { error.hidden = true; });
  form.addEventListener('change', (e) => {
    error.hidden = true;
    if (e.target.name !== 'tipo') return;
    submit.firstChild.textContent = e.target.value === 'nuevo' ? 'Conocer Motum ' : 'Continuar ';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const perfil = {
      tipo: data.get('tipo'),
      nombre: String(data.get('nombre') || '').trim(),
      empresa: String(data.get('empresa') || '').trim(),
      estado: String(data.get('estado') || ''),
      fecha: new Date().toISOString()
    };
    const falta = !perfil.tipo ? 'Elige si ya eres cliente o quieres conocer Motum.'
      : !perfil.nombre ? 'Escribe tu nombre.'
      : !perfil.empresa ? 'Escribe el nombre de tu empresa.'
      : !ESTADOS.includes(perfil.estado) ? 'Selecciona tu estado.' : '';
    if (falta) {
      error.textContent = falta;
      error.hidden = false;
      const campo = !perfil.tipo ? form.querySelector('[name="tipo"]')
        : form.querySelector(`[name="${!perfil.nombre ? 'nombre' : !perfil.empresa ? 'empresa' : 'estado'}"]`);
      campo && campo.focus();
      return;
    }
    guardarPerfil(perfil);
    cerrar();
    if (perfil.tipo === 'nuevo') {
      window.location.href = 'nosotros.html?bienvenida=1';
    } else {
      document.querySelector('.client-bar')?.remove();
      mostrarBarraCliente(perfil, true);
    }
  });

  dialog.querySelector('[data-welcome-skip]').addEventListener('click', () => {
    try { localStorage.setItem(KEY_OMITIDO, String(Date.now())); } catch { /* */ }
    cerrar();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { dialog.querySelector('[data-welcome-skip]').click(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.from(dialog.querySelectorAll('button, input, select')).filter(el => !el.disabled && el.offsetParent !== null);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
}

export function abrirBienvenida() {
  if (!dialog) construir();
  const p = leerPerfil();
  const form = dialog.querySelector('form');
  if (p) {
    form.nombre.value = p.nombre; form.empresa.value = p.empresa; form.estado.value = p.estado;
    const r = form.querySelector(`[name="tipo"][value="${p.tipo}"]`); if (r) r.checked = true;
  }
  lastFocus = document.activeElement;
  dialog.classList.add('is-open');
  document.body.classList.add('welcome-locked');
  setTimeout(() => dialog.querySelector('.welcome__option input').focus(), 50);
}

function cerrar() {
  if (!dialog) return;
  dialog.classList.remove('is-open');
  document.body.classList.remove('welcome-locked');
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// Barra para clientes existentes en el inicio: accesos directos
function mostrarBarraCliente(p, recienRegistrado = false) {
  const hero = document.querySelector('.hp-hero');
  if (!hero || document.querySelector('.client-bar')) return;
  const bar = document.createElement('div');
  bar.className = 'client-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Accesos para clientes');
  bar.innerHTML = `
    <p class="client-bar__hi">${recienRegistrado ? 'Gracias' : 'Hola de nuevo'}, <strong></strong> <span class="client-bar__co"></span></p>
    <nav class="client-bar__links" aria-label="Accesos rápidos">
      <a href="https://telematics.tecnomotum.com/" target="_blank" rel="noopener noreferrer"><i data-lucide="log-in"></i>Iniciar sesión</a>
      <a href="https://academy.tecnomotum.com/" target="_blank" rel="noopener noreferrer"><i data-lucide="graduation-cap"></i>Academy</a>
      <a href="soporte.html"><i data-lucide="headset"></i>Soporte</a>
      <button type="button" data-welcome-open class="client-bar__edit">No soy yo</button>
    </nav>`;
  bar.querySelector('strong').textContent = primerNombre(p.nombre);
  bar.querySelector('.client-bar__co').textContent = `· ${p.empresa}`;
  hero.insertAdjacentElement('beforebegin', bar);
  if (window.refreshIcons) window.refreshIcons();
}

// Franja de bienvenida en Nosotros para visitantes nuevos
function mostrarBienvenidaNosotros(p) {
  const main = document.querySelector('main');
  if (!main || document.querySelector('.welcome-strip')) return;
  const strip = document.createElement('section');
  strip.className = 'welcome-strip';
  strip.setAttribute('aria-label', 'Bienvenida');
  strip.innerHTML = `
    <span class="ania-orb ania-orb--sm" aria-hidden="true"></span>
    <div class="welcome-strip__text">
      <p class="welcome-strip__hi">Hola, <strong></strong>. Gracias por visitarnos<span class="welcome-strip__from"></span>.</p>
      <p class="welcome-strip__sub">Soy Ania. Antes de mostrarte nuestras soluciones, aquí te cuento quiénes somos y cómo trabajamos.</p>
    </div>
    <a class="welcome-strip__cta" href="index.html">Ir al inicio <i data-lucide="arrow-right"></i></a>`;
  strip.querySelector('strong').textContent = primerNombre(p.nombre);
  if (p.estado && p.estado !== 'Fuera de México') strip.querySelector('.welcome-strip__from').textContent = ` desde ${p.estado}`;
  main.insertAdjacentElement('afterbegin', strip);
  if (window.refreshIcons) window.refreshIcons();
}

export function initBienvenida() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-welcome-open]')) { e.preventDefault(); abrirBienvenida(); }
  });
  const perfil = leerPerfil();
  const esInicio = document.body.classList.contains('home-pro');
  const esNosotros = /nosotros\.html$/.test(location.pathname);

  if (esInicio) {
    if (!perfil && !omitidoReciente()) setTimeout(abrirBienvenida, 700);
    else if (perfil && perfil.tipo === 'cliente') mostrarBarraCliente(perfil);
  }
  if (esNosotros && perfil && perfil.tipo === 'nuevo' && new URLSearchParams(location.search).has('bienvenida')) {
    mostrarBienvenidaNosotros(perfil);
  }
}
