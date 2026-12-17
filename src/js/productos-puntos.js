// Banners de Productos: mantiene las etiquetas de los equipos dentro de la escena y sin encimarse,
// a cualquier ancho de pantalla. Las posiciones de diseño (en % del vehículo) vienen en el HTML;
// aquí solo se corrigen las que se saldrían o chocarían, y se ajusta su línea punteada.

const MARGEN = 14;   // separación mínima con los bordes de la escena
const HUECO = 8;     // separación mínima entre etiquetas

// Posición de un elemento respecto a la escena, sin contar transformaciones (la entrada animada del camión)
function offsetEn(el, ancestro) {
  let x = 0, y = 0, n = el;
  while (n && n !== ancestro) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y };
}

function acomodar(escena) {
  const grupo = escena.querySelector('.pd-escena__grupo');
  const capas = [...escena.querySelectorAll('.pd-puntos')];
  if (!grupo || !capas.length || getComputedStyle(capas[0]).display === 'none') return;

  const EW = escena.clientWidth, EH = escena.clientHeight;
  const minX = offsetEn(grupo, escena).x;              // a la izquierda está el texto del banner
  const etiquetas = [];

  for (const capa of capas) {
    const camion = capa.closest('.pd-camion');
    const o = offsetEn(camion, escena);
    const W = camion.offsetWidth, H = camion.offsetHeight;
    if (!W || !H) continue;
    const lineas = capa.querySelectorAll('.pd-puntos__lineas line');
    capa.querySelectorAll('.pd-puntos__lista li').forEach((li, i) => {
      const chip = li.querySelector('.pd-etiqueta');
      chip.style.left = chip.style.top = '';                   // vuelve a la posición de diseño
      const cs = getComputedStyle(li);
      const pct = v => parseFloat(cs.getPropertyValue(v));
      const w = chip.offsetWidth, h = chip.offsetHeight;
      etiquetas.push({ chip, linea: lineas[i], o, W, H, w, h,
        cx: o.x + pct('--cx') / 100 * W, cy: o.y + pct('--cy') / 100 * H });
    });
  }

  const dentro = e => {
    e.cx = Math.min(Math.max(e.cx, minX + MARGEN + e.w / 2), EW - MARGEN - e.w / 2);
    e.cy = Math.min(Math.max(e.cy, MARGEN + e.h / 2), EH - MARGEN - e.h / 2);
  };
  const chocan = (a, b) => Math.abs(a.cx - b.cx) < (a.w + b.w) / 2 + HUECO && Math.abs(a.cy - b.cy) < (a.h + b.h) / 2 + HUECO;

  etiquetas.forEach(dentro);
  // Si dos etiquetas se enciman, la de arriba sube hacia el espacio libre sobre el vehículo;
  // si ya no cabe arriba, la de abajo baja
  for (let vuelta = 0; vuelta < 12; vuelta++) {
    let cambio = false;
    etiquetas.sort((a, b) => b.cy - a.cy);               // de abajo hacia arriba
    for (let i = 0; i < etiquetas.length; i++) for (let j = 0; j < i; j++) {
      const abajo = etiquetas[j], arriba = etiquetas[i];
      if (!chocan(abajo, arriba)) continue;
      const sube = abajo.cy - (abajo.h + arriba.h) / 2 - HUECO;
      if (sube - arriba.h / 2 >= MARGEN) arriba.cy = sube;
      else abajo.cy = arriba.cy + (abajo.h + arriba.h) / 2 + HUECO;
      dentro(arriba); dentro(abajo); cambio = true;
    }
    if (!cambio) break;
  }

  for (const e of etiquetas) {
    const x = e.cx - e.o.x, y = e.cy - e.o.y;
    e.chip.style.left = `${x}px`;
    e.chip.style.top = `${y}px`;
    if (e.linea) { e.linea.setAttribute('x2', x / e.W * 100); e.linea.setAttribute('y2', y / e.H * 100); }
  }
}

function acomodarTodo() {
  document.querySelectorAll('.pd-escena').forEach(esc => { if (esc.offsetParent) acomodar(esc); });
}

let pendiente = 0;
const programar = () => { cancelAnimationFrame(pendiente); pendiente = requestAnimationFrame(acomodarTodo); };

if (document.querySelector('.pd-puntos')) {
  programar();
  window.addEventListener('load', programar);
  window.addEventListener('resize', programar);
  document.fonts?.ready.then(programar);
  // Al cambiar de operación se muestra otra escena
  const banner = document.querySelector('.pd-banner');
  if (banner) new MutationObserver(programar).observe(banner, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'], childList: true });
}
