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

let dialog, lastFocus, sesion = 0;

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esperar = (ms) => new Promise(r => setTimeout(r, reduce() ? 0 : ms));

function construir() {
  dialog = document.createElement('div');
  dialog.className = 'welcome-layer';
  dialog.innerHTML = `
    <div class="welcome-scrim"></div>
    <div class="welcome welcome--ania" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <header class="welcome__head">
        <span class="ania-orb" aria-hidden="true"></span>
        <div>
          <h2 id="welcome-title" class="welcome__name">Ania</h2>
          <p class="welcome__role">Asistente virtual de Motum</p>
        </div>
        <button type="button" class="welcome__skip" data-welcome-skip>Ahora no</button>
      </header>
      <div class="welcome__log" role="log" aria-live="polite"></div>
      <form class="welcome__composer" novalidate></form>
      <!-- PENDIENTE: enlazar el aviso de privacidad -->
      <p class="welcome__legal">Ania usa estos datos solo para personalizar tu visita.</p>
    </div>`;
  document.body.appendChild(dialog);

  dialog.querySelector('[data-welcome-skip]').addEventListener('click', () => {
    try { localStorage.setItem(KEY_OMITIDO, String(Date.now())); } catch { /* */ }
    cerrar();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { dialog.querySelector('[data-welcome-skip]').click(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.from(dialog.querySelectorAll('button, input, select')).filter(el => !el.disabled && el.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
}

// --- Conversación -------------------------------------------------------
function burbuja(texto, quien = 'ania') {
  const log = dialog.querySelector('.welcome__log');
  const b = document.createElement('p');
  b.className = `chat-msg chat-msg--${quien}`;
  b.textContent = texto;
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
  return b;
}

async function aniaDice(texto, id) {
  const log = dialog.querySelector('.welcome__log');
  const t = document.createElement('p');
  t.className = 'chat-msg chat-msg--ania chat-msg--typing';
  t.setAttribute('aria-label', 'Ania está escribiendo');
  t.innerHTML = '<span></span><span></span><span></span>';
  log.appendChild(t);
  log.scrollTop = log.scrollHeight;
  await esperar(Math.min(1100, 450 + texto.length * 12));
  t.remove();
  if (id !== sesion) return false;
  burbuja(texto, 'ania');
  return true;
}

// Muestra un control en el compositor y espera la respuesta válida
function preguntar(tipo, opciones = {}) {
  const form = dialog.querySelector('.welcome__composer');
  return new Promise((resolve) => {
    form.onsubmit = null;
    if (tipo === 'opciones') {
      form.className = 'welcome__composer welcome__composer--chips';
      form.innerHTML = opciones.items.map(o =>
        `<button type="button" class="chat-chip" data-valor="${o.valor}"><i data-lucide="${o.icono}"></i>${o.texto}</button>`).join('');
      form.querySelectorAll('.chat-chip').forEach(btn => btn.addEventListener('click', () => {
        const o = opciones.items.find(i => i.valor === btn.dataset.valor);
        resolve({ valor: o.valor, texto: o.texto });
      }));
    } else {
      form.className = 'welcome__composer';
      const campo = tipo === 'estado'
        ? `<select name="r" aria-label="Estado"><option value="">Selecciona tu estado</option>${ESTADOS.map(e => `<option>${e}</option>`).join('')}</select>`
        : `<input name="r" type="text" maxlength="${opciones.max || 60}" autocomplete="${opciones.auto || 'off'}" placeholder="${opciones.placeholder || ''}" aria-label="${opciones.label}" />`;
      form.innerHTML = `${campo}<button type="submit" class="chat-send" aria-label="Enviar"><i data-lucide="arrow-up"></i></button>
        <p class="welcome__error" role="alert" hidden></p>`;
      const input = form.r;
      const error = form.querySelector('.welcome__error');
      input.addEventListener(tipo === 'estado' ? 'change' : 'input', () => { error.hidden = true; });
      if (tipo === 'estado') input.addEventListener('change', () => { if (input.value) form.requestSubmit(); });
      form.onsubmit = (e) => {
        e.preventDefault();
        const v = String(input.value || '').trim();
        const valido = tipo === 'estado' ? ESTADOS.includes(v) : v.length >= 2;
        if (!valido) { error.textContent = opciones.error; error.hidden = false; input.focus(); return; }
        resolve({ valor: v, texto: v });
      };
    }
    if (window.refreshIcons) window.refreshIcons();
    setTimeout(() => { const f = form.querySelector('input, select, button'); f && f.focus(); }, 30);
  });
}

function limpiarCompositor() {
  const form = dialog.querySelector('.welcome__composer');
  form.className = 'welcome__composer is-empty';
  form.innerHTML = '';
  form.onsubmit = (e) => e.preventDefault();
}

async function conversar(previo) {
  const id = ++sesion;
  const log = dialog.querySelector('.welcome__log');
  log.innerHTML = '';
  limpiarCompositor();
  const vigente = () => id === sesion && dialog.classList.contains('is-open');

  const saludo = previo ? `Hola de nuevo. Actualicemos tus datos.` : 'Hola, soy Ania, la asistente virtual de Motum.';
  if (!await aniaDice(saludo, id)) return;
  if (!await aniaDice('Para mostrarte lo que más te sirve, cuéntame: ¿ya eres cliente de Motum?', id)) return;
  const tipo = await preguntar('opciones', { items: [
    { valor: 'cliente', texto: 'Sí, ya soy cliente', icono: 'badge-check' },
    { valor: 'nuevo', texto: 'No, quiero conocer Motum', icono: 'compass' }
  ] });
  if (!vigente()) return;
  limpiarCompositor(); burbuja(tipo.texto, 'yo');

  if (!await aniaDice(tipo.valor === 'cliente' ? 'Qué gusto tenerte por aquí. ¿Cómo te llamas?' : 'Con gusto te presento Motum. ¿Cómo te llamas?', id)) return;
  const nombre = await preguntar('texto', { label: 'Tu nombre', auto: 'name', placeholder: 'Escribe tu nombre', error: 'Escribe tu nombre para continuar.' });
  if (!vigente()) return;
  limpiarCompositor(); burbuja(nombre.texto, 'yo');

  if (!await aniaDice(`Mucho gusto, ${primerNombre(nombre.valor)}. ¿En qué empresa trabajas?`, id)) return;
  const empresa = await preguntar('texto', { label: 'Tu empresa', auto: 'organization', max: 80, placeholder: 'Nombre de tu empresa', error: 'Escribe el nombre de tu empresa.' });
  if (!vigente()) return;
  limpiarCompositor(); burbuja(empresa.texto, 'yo');

  if (!await aniaDice('¿Desde qué estado de la República nos visitas?', id)) return;
  const estado = await preguntar('estado', { error: 'Selecciona tu estado.' });
  if (!vigente()) return;
  limpiarCompositor(); burbuja(estado.texto, 'yo');

  const perfil = { tipo: tipo.valor, nombre: nombre.valor, empresa: empresa.valor, estado: estado.valor, fecha: new Date().toISOString() };
  guardarPerfil(perfil);

  if (perfil.tipo === 'nuevo') {
    if (!await aniaDice(`Listo, ${primerNombre(perfil.nombre)}. Te llevo a conocer nuestra historia y cómo trabajamos.`, id)) return;
    await esperar(1300);
    if (vigente()) window.location.href = 'nosotros.html?bienvenida=1';
  } else {
    if (!await aniaDice(`Listo, ${primerNombre(perfil.nombre)}. Te dejé arriba tus accesos a la plataforma, Academy y soporte.`, id)) return;
    await esperar(1300);
    if (!vigente()) return;
    cerrar();
    document.querySelector('.client-bar')?.remove();
    mostrarBarraCliente(perfil, true);
  }
}

export function abrirBienvenida() {
  if (!dialog) construir();
  lastFocus = document.activeElement;
  dialog.classList.add('is-open');
  document.body.classList.add('welcome-locked');
  conversar(leerPerfil());
}

function cerrar() {
  if (!dialog) return;
  sesion++;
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
