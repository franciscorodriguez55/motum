// Bienvenida: identifica si el visitante ya es cliente o es nuevo.
// - Ambos se quedan en el inicio (es lo primero que ven); cambia el menú según el perfil.
// - Existente → además ve accesos rápidos (plataforma, Academy, soporte).
// Los datos se guardan solo en este navegador (localStorage).
// PENDIENTE: enviar el registro al CRM (en guardarPerfil) y enlazar el aviso de privacidad.

const KEY = 'motum-visitante';

// Portal de tickets: la misma dirección está en el menú Soporte (header.html)
const URL_TICKETS = 'https://ayuda.tecnomotum.com.mx/clientes';

export const ESTADOS = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero',
  'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla',
  'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas',
  'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas', 'Fuera de México'
];

// Industrias: las claves coinciden con productos.html?operacion= cuando existe la página
export const INDUSTRIAS = [
  { clave: 'autotransporte-federal', nombre: 'Autotransporte federal de carga' },
  { clave: 'reparto', nombre: 'Reparto y última milla' },
  { clave: 'refrigerado', nombre: 'Refrigerado y cadena de frío' },
  { clave: 'alto-valor', nombre: 'Carga de alto valor' },
  { clave: 'flota-mixta', nombre: 'Flota mixta o subcontratada' },
  { clave: 'construccion', nombre: 'Construcción' },
  { clave: 'utilitarios', nombre: 'Utilitarios y servicios' },
  { clave: 'otra', nombre: 'Otra industria' }
];
const CORREO_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const nombreIndustria = (clave) => (INDUSTRIAS.find(i => i.clave === clave) || {}).nombre || '';
const PAGINAS_OPERACION = ['autotransporte-federal', 'reparto', 'refrigerado', 'alto-valor', 'flota-mixta'];

export function leerPerfil() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (p && p.industria === 'largo-recorrido') p.industria = 'autotransporte-federal'; // perfiles guardados antes
    if (p && p.industria === 'pasajeros') p.industria = 'otra'; // opción retirada; perfiles guardados antes
    if (p && p.tipo === 'cliente' && !(p.nombre && p.correo)) return null; // los clientes se identifican con nombre y correo
    if (p && (p.tipo === 'nuevo' || p.tipo === 'cliente') && p.industria && p.estado) return p;
  } catch { /* sin datos */ }
  return null;
}

// Cambia el menú según el perfil (clientes ven un menú distinto al de visitantes nuevos)
function aplicarMenuPerfil(tipo) {
  document.documentElement.classList.toggle('perfil-cliente', tipo === 'cliente');
}

// Menú Productos: con giro elegido solo aparece ese, más el enlace para ver los demás
function aplicarMenuGiro(industria) {
  const menu = document.getElementById('mega-productos');
  if (!menu) return;
  menu.querySelector('[data-giro-propio]')?.remove();
  const giros = Array.from(menu.querySelectorAll('[data-giro]'));
  const propio = giros.find(a => a.dataset.giro === industria);
  const titulo = menu.querySelector('[data-giro-titulo]');
  giros.forEach(a => { a.hidden = !!propio; });
  menu.querySelector('[data-giro-otros]').hidden = !propio;
  titulo.textContent = propio ? 'Tu tipo de operación' : 'Por tipo de operación';
  if (!propio) return;
  // Copia en la primera columna, para que no quede un hueco cuando el giro está en la segunda
  const copia = propio.cloneNode(true);
  copia.hidden = false;
  copia.removeAttribute('data-giro');
  copia.setAttribute('data-giro-propio', '');
  titulo.insertAdjacentElement('afterend', copia);
}

function guardarPerfil(perfil) {
  aplicarMenuPerfil(perfil.tipo);
  aplicarMenuGiro(perfil.industria);
  try { localStorage.setItem(KEY, JSON.stringify(perfil)); } catch { /* sin almacenamiento */ }
  // Punto de integración con el CRM / analítica
  window.dispatchEvent(new CustomEvent('motum:visitante', { detail: perfil }));
}


let dialog, lastFocus;

function construir() {
  dialog = document.createElement('div');
  dialog.className = 'welcome-layer';
  dialog.innerHTML = `
    <div class="welcome-scrim"></div>
    <div class="welcome welcome--ania" role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-desc">
      <!-- Obligatoria la primera vez: "Cerrar" solo aparece al actualizar datos ya guardados -->
      <button type="button" class="welcome__skip" data-welcome-close hidden>Cerrar</button>
      <h2 id="welcome-title" class="welcome__title">Hola, soy <img class="welcome__ania-logo" src="imagenes/logo-ania.png" alt="Ania" width="84" height="42" /></h2>
      <p id="welcome-desc" class="welcome__desc">El agente neuronal de inteligencia artificial de Motum. Cuéntame de tu operación para mostrarte lo que más te sirve.</p>
      <form class="welcome__form" novalidate>
        <fieldset class="welcome__choice">
          <legend class="visually-hidden">¿Ya eres cliente Motum?</legend>
          <label class="welcome__option">
            <input type="radio" name="tipo" value="nuevo" required />
            <span class="welcome__option-box"><i data-lucide="compass"></i><strong>Quiero conocer Motum</strong><small>Conocer quiénes somos</small></span>
          </label>
          <label class="welcome__option">
            <input type="radio" name="tipo" value="cliente" />
            <span class="welcome__option-box"><i data-lucide="badge-check"></i><strong>Ya soy cliente</strong><small>Ir a mi plataforma y recursos</small></span>
          </label>
        </fieldset>
        <div class="welcome__fields welcome__fields--cliente" hidden>
          <label class="welcome__field">
            <span>Tu nombre</span>
            <input type="text" name="nombre" autocomplete="name" maxlength="80" placeholder="Nombre y apellido" />
          </label>
          <label class="welcome__field">
            <span>Correo con el que te registraste</span>
            <input type="email" name="correo" autocomplete="email" maxlength="120" placeholder="tu@empresa.com" />
          </label>
        </div>
        <div class="welcome__fields">
          <label class="welcome__field">
            <span>Industria</span>
            <select name="industria" required>
              <option value="">Selecciona tu industria</option>
              ${INDUSTRIAS.map(i => `<option value="${i.clave}">${i.nombre}</option>`).join('')}
            </select>
          </label>
          <label class="welcome__field">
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
        <p class="welcome__legal" data-legal>Usamos estos datos solo para personalizar tu visita.</p>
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
    ajustarTipo(e.target.value);
  });
  const ajustarTipo = (tipo) => {
    form.querySelector('.welcome__fields--cliente').hidden = tipo !== 'cliente';
    submit.firstChild.textContent = tipo === 'nuevo' ? 'Conocer Motum ' : 'Continuar ';
    dialog.querySelector('[data-legal]').textContent = tipo === 'cliente'
      ? 'Usamos tu nombre y correo para identificarte como cliente y atenderte mejor.'
      : 'Usamos estos datos solo para personalizar tu visita.';
  };
  dialog._ajustarTipo = ajustarTipo;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const perfil = {
      tipo: data.get('tipo'),
      industria: String(data.get('industria') || ''),
      estado: String(data.get('estado') || ''),
      ...(data.get('tipo') === 'cliente' ? {
        nombre: String(data.get('nombre') || '').trim().replace(/\s+/g, ' '),
        correo: String(data.get('correo') || '').trim().toLowerCase()
      } : {}),
      fecha: new Date().toISOString()
    };
    const falta = !perfil.tipo ? 'Elige si ya eres cliente o quieres conocer Motum.'
      : perfil.tipo === 'cliente' && perfil.nombre.length < 2 ? 'Escribe tu nombre.'
      : perfil.tipo === 'cliente' && !CORREO_OK.test(perfil.correo) ? 'Escribe un correo válido.'
      : !nombreIndustria(perfil.industria) ? 'Selecciona tu industria.'
      : !ESTADOS.includes(perfil.estado) ? 'Selecciona tu estado.' : '';
    if (falta) {
      error.textContent = falta;
      error.hidden = false;
      const campo = !perfil.tipo ? form.querySelector('[name="tipo"]')
        : form.querySelector(`[name="${perfil.tipo === 'cliente' && perfil.nombre.length < 2 ? 'nombre'
          : perfil.tipo === 'cliente' && !CORREO_OK.test(perfil.correo) ? 'correo'
          : !nombreIndustria(perfil.industria) ? 'industria' : 'estado'}"]`);
      campo && campo.focus();
      return;
    }
    guardarPerfil(perfil);
    cerrar();
    // El inicio es el mismo para ambos: solo cambian el menú y la barra de accesos del cliente
    document.querySelector('.client-bar')?.remove();
    if (perfil.tipo === 'cliente') mostrarBarraCliente(perfil, true);
  });

  dialog.querySelector('[data-welcome-close]').addEventListener('click', () => {
    if (leerPerfil()) cerrar();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); if (leerPerfil()) cerrar(); return; }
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
    form.industria.value = p.industria; form.estado.value = p.estado;
    const r = form.querySelector(`[name="tipo"][value="${p.tipo}"]`); if (r) r.checked = true;
    form.nombre.value = p.nombre || ''; form.correo.value = p.correo || '';
    dialog._ajustarTipo(p.tipo);
  }
  dialog.querySelector('[data-welcome-close]').hidden = !p;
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

// Barra para clientes existentes, en todas las páginas: Iniciar sesión, Academy y Soporte
function mostrarBarraCliente(p, recienRegistrado = false) {
  const header = document.getElementById('global-header');
  if (!header || document.querySelector('.client-bar')) return;
  const bar = document.createElement('div');
  bar.className = 'client-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Accesos para clientes');
  bar.innerHTML = `
    <p class="client-bar__hi">${recienRegistrado ? 'Gracias por ser cliente Motum' : 'Hola de nuevo'} <span class="client-bar__co"></span></p>
    <nav class="client-bar__links" aria-label="Accesos rápidos">
      <a href="https://telematics.tecnomotum.com/" target="_blank" rel="noopener noreferrer"><i data-lucide="log-in"></i>Iniciar sesión</a>
      <a href="https://academy.tecnomotum.com/" target="_blank" rel="noopener noreferrer"><img class="client-bar__academy" src="imagenes/academy/motum-academy-isotipo-azul.png" alt="" width="410" height="267" />Academy</a>
      <div class="client-support">
        <button type="button" class="client-support__btn" aria-expanded="false" aria-controls="client-support-menu"><i data-lucide="headset"></i>Soporte<i data-lucide="chevron-down" class="client-support__caret"></i></button>
        <div class="client-support__menu" id="client-support-menu" hidden>
          <a href="tel:8008389009"><i data-lucide="phone"></i><span><strong>800 838 9009</strong><small>Llama a Motum, atención 24/7</small></span></a>
          <a href="${URL_TICKETS}" target="_blank" rel="noopener noreferrer"><i data-lucide="ticket"></i><span><strong>Generar un ticket</strong><small>Levanta tu solicitud en línea</small></span></a>
        </div>
      </div>
      <button type="button" data-welcome-open class="client-bar__edit">Cambiar mis datos</button>
    </nav>`;
  bar.querySelector('.client-bar__co').textContent = `· ${p.nombre}`;
  header.insertAdjacentElement('afterend', bar);
  activarSoporteBarra(bar);
  if (window.refreshIcons) window.refreshIcons();
}

// Desplegable de Soporte en la barra: con mouse se abre al pasar por encima; con toque o teclado, al activarlo.
// Se cierra con Escape, al elegir una opción o al salir de él.
function activarSoporteBarra(bar) {
  const caja = bar.querySelector('.client-support');
  const btn = caja.querySelector('.client-support__btn');
  const menu = caja.querySelector('.client-support__menu');
  const abrir = (si) => { menu.hidden = !si; btn.setAttribute('aria-expanded', String(si)); };
  let espera, conMouse = false;
  caja.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    conMouse = true;
    clearTimeout(espera);
    abrir(true);
  });
  caja.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    conMouse = false;
    clearTimeout(espera);
    espera = setTimeout(() => abrir(false), 250); // margen para llegar del botón a las opciones
  });
  // Con el mouse encima ya está abierto: el clic no lo cierra (detail 0 = activado con teclado)
  btn.addEventListener('click', (e) => abrir((conMouse && e.detail > 0) || menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  caja.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { abrir(false); btn.focus(); }
  });
  caja.addEventListener('focusout', (e) => { if (e.relatedTarget && !caja.contains(e.relatedTarget)) abrir(false); });
  document.addEventListener('click', (e) => { if (!caja.contains(e.target)) abrir(false); });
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
      <p class="welcome-strip__hi">Gracias por visitarnos<span class="welcome-strip__from"></span>.</p>
      <p class="welcome-strip__sub">Soy Ania. Antes de mostrarte nuestras soluciones, aquí te cuento quiénes somos y cómo trabajamos.</p>
    </div>
    <a class="welcome-strip__cta" href="index.html">Ir al inicio <i data-lucide="arrow-right"></i></a>`;
  // Si su industria tiene página de operación, el botón lleva a sus soluciones
  if (PAGINAS_OPERACION.includes(p.industria)) {
    const cta = strip.querySelector('.welcome-strip__cta');
    cta.href = `productos.html?operacion=${p.industria}`;
    cta.firstChild.textContent = `Ver soluciones para ${nombreIndustria(p.industria).toLowerCase()} `;
  }
  if (p.estado && p.estado !== 'Fuera de México') strip.querySelector('.welcome-strip__from').textContent = ` desde ${p.estado}`;
  strip.insertAdjacentHTML('beforeend', '<span class="welcome-strip__timer" aria-hidden="true"></span>');
  main.insertAdjacentElement('afterbegin', strip);
  if (window.refreshIcons) window.refreshIcons();

  // Al recargar ya no se muestra: quitamos ?bienvenida=1 de la dirección
  try { history.replaceState(null, '', location.pathname + location.hash); } catch { /* */ }

  // Desaparece sola a los 10 s; se pausa mientras el cursor o el foco están sobre ella
  const DURACION = 10000;
  let restante = DURACION, inicio = Date.now(), t;
  const ocultar = () => {
    strip.classList.add('is-leaving');
    strip.addEventListener('transitionend', () => strip.remove(), { once: true });
    setTimeout(() => strip.remove(), 800);
  };
  const correr = () => { inicio = Date.now(); strip.classList.remove('is-paused'); t = setTimeout(ocultar, restante); };
  const pausar = () => { clearTimeout(t); restante -= Date.now() - inicio; strip.classList.add('is-paused'); };
  strip.style.setProperty('--strip-duracion', DURACION + 'ms');
  strip.addEventListener('mouseenter', pausar);
  strip.addEventListener('mouseleave', correr);
  strip.addEventListener('focusin', pausar);
  strip.addEventListener('focusout', (e) => { if (!strip.contains(e.relatedTarget)) correr(); });
  correr();
}

export function initBienvenida() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-welcome-open]')) { e.preventDefault(); abrirBienvenida(); }
  });
  const perfil = leerPerfil();
  aplicarMenuPerfil(perfil && perfil.tipo);
  aplicarMenuGiro(perfil && perfil.industria);
  const esInicio = document.body.classList.contains('home-pro');
  const esNosotros = /nosotros\.html$/.test(location.pathname);

  if (perfil && perfil.tipo === 'cliente') mostrarBarraCliente(perfil);
  if (esInicio && !perfil) setTimeout(abrirBienvenida, 700);
  if (esNosotros && perfil && perfil.tipo === 'nuevo' && new URLSearchParams(location.search).has('bienvenida')) {
    mostrarBienvenidaNosotros(perfil);
  }
}
