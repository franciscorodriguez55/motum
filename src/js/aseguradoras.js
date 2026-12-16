// Página de aseguradoras: prepara la solicitud y la abre en el correo del visitante.
// PENDIENTE: cambiar por el envío directo al CRM cuando exista el servicio.
const CORREO = 'insurtech@tecnomotum.com';
const form = document.getElementById('sg-form');
const estado = form.querySelector('.sg-form__estado');
const copiar = document.getElementById('sg-copiar');
const soloFlotilla = form.querySelectorAll('[data-solo-flotilla]');
let solicitud = '';

function ajustarCampos() {
  const esAseguradora = form.elements.tipo.value === 'aseguradora';
  soloFlotilla.forEach((campo) => {
    campo.hidden = esAseguradora;
    campo.querySelector('select').disabled = esAseguradora;
  });
}

// Los botones de la página dejan elegido el tipo de solicitud
document.querySelectorAll('[data-sg-tipo]').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    form.elements.tipo.value = enlace.dataset.sgTipo;
    ajustarCampos();
  });
});

form.addEventListener('change', (e) => { if (e.target.name === 'tipo') ajustarCampos(); });
form.addEventListener('input', (e) => {
  e.target.removeAttribute('aria-invalid');
  estado.textContent = '';
  copiar.hidden = true;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const campos = [...form.querySelectorAll('.sg-campo input, .sg-campo select')].filter((c) => !c.disabled);
  campos.forEach((c) => {
    if (c.type !== 'email' && c.tagName === 'INPUT') c.value = c.value.trim();
    c.toggleAttribute('aria-invalid', false);
    if (!c.checkValidity()) c.setAttribute('aria-invalid', 'true');
  });
  const error = campos.find((c) => !c.checkValidity());
  if (error) {
    const nombre = error.closest('.sg-campo').querySelector('span').textContent;
    estado.textContent = error.validity.typeMismatch ? 'Revisa el correo: falta una parte de la dirección.' : `Falta un dato: ${nombre}.`;
    error.focus();
    return;
  }

  const tipo = form.querySelector('[name="tipo"]:checked').nextElementSibling.textContent;
  const lineas = [`Soy: ${tipo}`];
  campos.forEach((c) => {
    if (c.value) lineas.push(`${c.closest('.sg-campo').querySelector('span').textContent.replace(' (opcional)', '')}: ${c.value}`);
  });
  solicitud = lineas.join('\r\n');
  const asunto = `${form.elements.tipo.value === 'aseguradora' ? 'Demo del Centro de riesgo' : 'Cotización de flotilla'}: ${form.elements.empresa.value}`;

  estado.textContent = `Revisa tu correo y envía el mensaje para completar la solicitud. Si no se abrió, cópiala y mándala a ${CORREO}.`;
  copiar.hidden = false;
  window.location.href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(solicitud)}`;
});

copiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(solicitud);
    estado.textContent = `Solicitud copiada. Pégala en un correo para ${CORREO}.`;
  } catch {
    estado.textContent = `No se pudo copiar. Escribe directamente a ${CORREO}.`;
  }
});

// El panel enlaza aquí con ?tipo=aseguradora
if (new URLSearchParams(location.search).get('tipo') === 'aseguradora') form.elements.tipo.value = 'aseguradora';
ajustarCampos();
