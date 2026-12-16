// Centro de riesgo para aseguradoras (demo). Todo sale de la cartera simulada en riesgo-datos.js.
import { Map as IMap, Bell, Truck, FileText, CalendarCheck, Shield, BookOpen, ArrowLeft, Plus, Minus, Maximize, Download, Upload, Check, TriangleAlert, ChartLine, ShieldCheck, X } from 'lucide';
import { NIVELES, VARIABLES, CIUDADES, CORREDORES, REGIONES, TIPO, ESTADO, ESTADOS_MAPA, HEXAGONOS, HEX_R, centroHex, proyectar, generarCartera, banda, frecuencia, factor, segmento, num } from './riesgo-datos.js';

const ICONOS = { Map: IMap, Bell, Truck, FileText, CalendarCheck, Shield, BookOpen, ArrowLeft, Plus, Minus, Maximize, Download, Upload, Check, TriangleAlert, ChartLine, ShieldCheck, X };
const $ = (id) => document.getElementById(id);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ico = (n, soloTrazo) => {
  const nodo = ICONOS[n];
  const hijos = typeof nodo[0] === 'string' ? nodo[2] : nodo;
  if (soloTrazo) return hijos.map(([t, a]) => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  return `<svg class="pr-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${hijos.map(([t, a]) => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const miles = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 9950 ? 0 : 1)}k` : String(n));
const pesos = (n) => `$${num(n)}`;
const media = (l, f) => (l.length ? l.reduce((a, x) => a + f(x), 0) / l.length : 0);
const agrupar = (l, f) => { const m = new Map(); l.forEach((x) => { const k = f(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return m; };
const fecha = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }); };
const barra = (v, clase = '') => `<span class="pr-barra ${clase}"><i style="width:${Math.max(0, Math.min(100, v))}%"></i></span>`;
const pastilla = (i) => `<span class="pr-ind pr-ind--${banda(i)}">${i}</span>`;
const NOMBRE_BANDA = { alto: 'Riesgo alto', medio: 'Riesgo medio', bajo: 'Riesgo bajo' };
const NOMBRE_ST = { ruta: 'En ruta', detenida: 'Detenida', senal: 'Sin señal' };

const { flotas, unidades } = generarCartera();
const conPermiso = (u) => flotas[u.f].consent === 'vigente'; // sin permiso vigente no hay detalle por unidad
const porVin = new Map(unidades.map((u) => [u.vin, u]));
const F = { anon: 'no', nivel: '0', fuente: '', st: '', capa: 'riesgo', flota: null, seg: null, estado: null };
let lista = [], visibles = [], sel = null;

/* ---------- Filtros ---------- */
const OPC = {
  anon: () => [['no', 'Con identificación'], ['si', 'Anónima, por póliza']],
  nivel: () => [['0', 'Todos los niveles'], ['1', 'N1'], ['2', 'N2'], ['3', 'N3']],
  fuente: () => [['', 'Todas las fuentes'], ['M', 'Motum'], ['T', 'Terceros y OEM']],
  capa: () => (F.anon === 'si' ? [['estados', 'Por estado']] : [['riesgo', 'Riesgo'], ['densidad', 'Densidad'], ['estados', 'Estados']]),
  st: () => [['', 'Todas', lista.length], ['ruta', 'En ruta', lista.filter((u) => u.st === 'ruta').length], ['detenida', 'Detenidas', lista.filter((u) => u.st === 'detenida').length], ['senal', 'Sin señal', lista.filter((u) => u.st === 'senal').length], ['alto', 'Riesgo alto', lista.filter((u) => u.indice >= 65).length]]
};
function pintarFiltros() {
  document.querySelectorAll('[data-filtro]').forEach((g) => {
    const k = g.dataset.filtro;
    g.innerHTML = OPC[k]().map(([v, t, n]) => `<button type="button" data-v="${v}" aria-pressed="${F[k] === v}">${t}${n === undefined ? '' : ` <b>${miles(n)}</b>`}</button>`).join('');
  });
}
const nombreFlota = (u) => (F.anon === 'si' ? segmento(u) : flotas[u.f].n);
const nombreUnidad = (u) => (F.anon === 'si' ? u.folio : u.eco);

function aplicar() {
  lista = unidades.filter((u) =>
    (F.nivel === '0' || u.nivel === +F.nivel) &&
    (!F.fuente || (F.fuente === 'M') === (u.fuente === 'MOTUM')) &&
    (F.flota === null || u.f === F.flota) && (F.seg === null || segmento(u) === F.seg) &&
    (F.estado === null || u.estado === F.estado));
  visibles = lista.filter((u) => !F.st || (F.st === 'alto' ? u.indice >= 65 : u.st === F.st));
  if (!sel || !visibles.includes(sel)) sel = visibles.reduce((a, u) => (conPermiso(u) && (!a || u.indice > a.indice) ? u : a), null) || visibles[0] || null;
  const activos = [F.flota !== null && flotas[F.flota].n, F.seg, F.estado !== null && ESTADO(F.estado)].filter(Boolean);
  $('pr-alcance').innerHTML = `, ${num(lista.length)} unidades${activos.length ? ` en ${esc(activos.join(', '))} <button type="button" class="pr-link" data-accion="limpiar">Quitar filtro</button>` : ''}`;
  pintarFiltros(); pintarKpis(); pintarMapa(); pintarDecisiones(); pintarFicha(); pintarAnalisis(); pintarRenov(); pintarSocio();
  if (!$('pr-ania-caja').hidden) pintarAnia();
}

/* ---------- Indicadores ---------- */
const altas = (l) => l.filter((u) => u.indice >= 65);
function topEstados(l) {
  return [...agrupar(altas(l), (u) => u.estado)].sort((a, b) => b[1].length - a[1].length).slice(0, 3);
}
function pintarKpis() {
  const n = lista.length, a = altas(lista), idx = Math.round(media(lista, (u) => u.indice)), cam = media(lista, (u) => u.cambio), fr = media(lista, (u) => frecuencia(u.indice));
  const top = topEstados(lista), parte = pct(top.reduce((s, t) => s + t[1].length, 0), a.length);
  const nombres = new Intl.ListFormat('es').format(top.map((t) => ESTADO(t[0])));
  const kpi = (ic, t, v, s, filas, alerta) => `<article class="pr-caja pr-kpi${alerta ? ' pr-kpi--alerta' : ''}"><h2>${ico(ic)}${t}</h2><strong>${v}</strong><p>${s}</p><div class="pr-comp">${filas.map(([e, w, x, c]) => `<span>${e}</span>${barra(w, c)}<b>${x}</b>`).join('')}</div></article>`;
  $('pr-kpis').innerHTML = `<article class="pr-hallazgo"><p class="pr-hallazgo__de">Hallazgo de Ania</p>
      <h2>${a.length ? (F.estado === null ? `${parte}% del riesgo alto está en ${top.length} ${top.length === 1 ? 'estado' : 'estados'}` : `${num(a.length)} unidades en riesgo alto en ${ESTADO(F.estado)}`) : 'No hay unidades en riesgo alto'}</h2>
      <p>${a.length ? `${nombres}. Ania recomienda empezar ahí con geocercas, paro de motor y la subida a Telemetría.` : 'Con estos filtros no hay nada urgente que atender.'}</p>
      <div>${a.length && F.estado === null ? `<button type="button" class="pr-btn pr-btn--claro" data-accion="estado" data-v="${top[0][0]}">Ver ${ESTADO(top[0][0])}</button>` : ''}<button type="button" class="pr-link pr-link--claro" data-accion="porque">¿Por qué?</button></div></article>` +
    kpi('ChartLine', 'Índice de riesgo', idx, `de 100, ${cam >= 0 ? '+' : ''}${cam.toFixed(1)} en 30 días`, [['Cartera', idx, idx], ['Meta', 35, 35, 'gris']]) +
    kpi('TriangleAlert', 'Unidades en riesgo alto', num(a.length), `${pct(a.length, n)}% de la selección`, [['Alto', pct(a.length, n), `${pct(a.length, n)}%`, 'riesgo'], ['Medio y bajo', 100 - pct(a.length, n), `${n ? 100 - pct(a.length, n) : 0}%`, 'gris']], true) +
    kpi('FileText', 'Frecuencia de siniestros', fr.toFixed(1), 'por cada 100 unidades al año, estimada con el índice', [['Cartera', fr * 12, fr.toFixed(1)], ['Sin Motum', 5.6 * 12, '5.6', 'gris']]) +
    kpi('ShieldCheck', 'Recuperación de robos', '82%', 'piloto simulado, mes 7 de 12', [['Con Motum', 82, '82%'], ['Control', 57, '57%', 'gris']]);
}

/* ---------- Mapa ---------- */
const svg = $('pr-svg');
const vista = { x: 0, y: 0, k: 1 };
const HEX_D = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 180) * (60 * i - 30), r = HEX_R * 0.94; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; });
const xyCiudad = CIUDADES.map((c) => proyectar(c[1], c[2]));
svg.innerHTML = `<g id="pr-vista"><g class="m-tierra">${ESTADOS_MAPA.map((e, i) => `<path d="${e.d}" data-estado="${i}"/>`).join('')}</g>
  <g id="m-hex">${HEXAGONOS.map((h, i) => { const [x, y] = centroHex(i); return `<path data-hex="${i}" d="M${HEX_D.join('L')}Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join('')}</g>
  <g class="m-lineas">${ESTADOS_MAPA.map((e) => `<path d="${e.d}"/>`).join('')}</g>
  <g class="m-rutas">${CORREDORES.map(([a, b]) => `<path d="M${xyCiudad[a].map((v) => v.toFixed(1))}L${xyCiudad[b].map((v) => v.toFixed(1))}"/>`).join('')}</g>
  <g id="m-ciudades"></g><g id="m-unidades"></g></g>`;
const hexEls = [...$('m-hex').children], tierraEls = [...svg.querySelectorAll('.m-tierra path')];
const mezcla = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`;
const ROJO = [[253, 236, 228], [226, 78, 27]], AZUL = [[222, 236, 250], [0, 60, 130]];
let cuentaHex = new Map(), cuentaEst = new Map();

function pintarMapa() {
  if (F.anon === 'si') F.capa = 'estados';
  cuentaHex = agrupar(visibles, (u) => u.hex); cuentaEst = agrupar(visibles, (u) => u.estado);
  const porHex = F.capa !== 'estados';
  $('m-hex').style.display = porHex ? '' : 'none';
  const valor = (l) => (F.capa === 'densidad' ? l.length : altas(l).length);
  if (porHex) {
    const val = hexEls.map((_, i) => valor(cuentaHex.get(i) || []));
    const tope = Math.max(4, [...val].sort((a, b) => b - a)[12]);
    const c = F.capa === 'densidad' ? AZUL : ROJO;
    hexEls.forEach((el, i) => { el.style.fill = val[i] ? mezcla(c[0], c[1], Math.min(1, Math.sqrt(val[i] / tope))) : ''; });
    tierraEls.forEach((el) => { el.style.fill = ''; });
  } else {
    tierraEls.forEach((el, i) => { const l = cuentaEst.get(i) || []; const p = l.length ? media(l, (u) => u.indice) : null; el.style.fill = p === null ? '' : mezcla(ROJO[0], ROJO[1], Math.min(1, Math.max(0, (p - 28) / 26))); });
  }
  tierraEls.forEach((el, i) => el.classList.toggle('es-sel', F.estado === i));
  const color = F.capa === 'densidad' ? 'azul' : 'rojo';
  $('pr-leyenda').innerHTML = `${{ riesgo: 'Unidades en riesgo alto por zona de 40 km', densidad: 'Unidades por zona de 40 km', estados: 'Índice promedio por estado' }[F.capa]} <span>${F.capa === 'estados' ? '28' : 'menos'}</span><i class="es-${color}"></i><span>${F.capa === 'estados' ? '54 o más' : 'más'}</span>`;
  pintarMarcas();
}
function pintarMarcas() {
  const chico = svg.clientWidth < 640, z = Math.max(1, 560 / (svg.clientWidth || 560)) / vista.k;
  $('m-ciudades').innerHTML = CIUDADES.map((c, i) => ((chico ? vista.k > 1.6 || [4, 8, 12, 18].includes(i) : c[4] >= 5 || vista.k > 1.6 || [0, 18].includes(i)) ? `<g transform="translate(${xyCiudad[i].map((v) => v.toFixed(1))}) scale(${z.toFixed(3)})"><circle r="2"/><text x="5" y="3.5">${c[0]}</text></g>` : '')).join('');
  let marcas = [];
  if (F.anon === 'no') { // sin identificación no se muestra la ubicación de ninguna unidad
    const usados = new Set();
    for (const u of (altas(visibles).length > 13 ? altas(visibles) : [...visibles]).filter(conPermiso).sort((a, b) => b.indice - a.indice)) {
      if (usados.has(u.hex)) continue;
      usados.add(u.hex); marcas.push(u);
      if (marcas.length >= (vista.k > 1.6 ? 40 : chico ? 8 : 16)) break;
    }
    if (sel) marcas = marcas.filter((u) => u.hex !== sel.hex).concat(sel);
  }
  $('m-unidades').innerHTML = marcas.map((u) => { const [x, y] = centroHex(u.hex); return `<g class="m-u m-u--${banda(u.indice)}${u === sel ? ' es-sel' : ''}" data-u="${u.i}" tabindex="0" role="button" aria-label="${u.eco}, índice ${u.indice}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})"><circle r="${u === sel ? 13 : 9}"/><g class="m-ico" transform="translate(-5.5 -5.5) scale(.46)">${ico('Truck', true)}</g></g>`; }).join('');
}
function moverVista() {
  const m = 1000 * (vista.k - 1), n = 660 * (vista.k - 1);
  vista.x = Math.min(0, Math.max(-m, vista.x)); vista.y = Math.min(0, Math.max(-n, vista.y));
  $('pr-vista').setAttribute('transform', `translate(${vista.x} ${vista.y}) scale(${vista.k})`);
}
function zoom(f, cx = 500, cy = 330) {
  const k = Math.min(6, Math.max(1, vista.k * f));
  vista.x = cx - ((cx - vista.x) * k) / vista.k; vista.y = cy - ((cy - vista.y) * k) / vista.k; vista.k = k;
  moverVista(); pintarMarcas();
}
function irA(x, y, k) { vista.k = k; vista.x = 500 - x * k; vista.y = 330 - y * k; moverVista(); pintarMarcas(); }
const puntoSvg = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
document.querySelector('.pr-mapa__zoom').addEventListener('click', (e) => {
  const b = e.target.closest('[data-zoom]'); if (!b) return;
  if (b.dataset.zoom === '0') irA(500, 330, 1); else zoom(b.dataset.zoom === '1' ? 1.6 : 1 / 1.6);
});
svg.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, ...puntoSvg(e)); }, { passive: false });
svg.addEventListener('dblclick', (e) => zoom(1.6, ...puntoSvg(e)));
let arrastre = null, movio = false;
svg.addEventListener('pointerdown', (e) => { movio = false; if (vista.k > 1) arrastre = { p: puntoSvg(e), x: vista.x, y: vista.y }; });
window.addEventListener('pointermove', (e) => {
  if (!arrastre) return;
  const p = puntoSvg(e), dx = p[0] - arrastre.p[0], dy = p[1] - arrastre.p[1];
  if (Math.abs(dx) + Math.abs(dy) > 4) movio = true;
  vista.x = arrastre.x + dx; vista.y = arrastre.y + dy; moverVista();
});
window.addEventListener('pointerup', () => { arrastre = null; });
const globo = $('pr-globo');
svg.addEventListener('pointermove', (e) => {
  const u = e.target.closest('[data-u]'), h = e.target.closest('[data-hex]'), s = e.target.closest('[data-estado]');
  let t = '';
  if (u) { const x = unidades[u.dataset.u]; t = `<strong>${x.eco}</strong>${esc(nombreFlota(x))}<br>Índice ${x.indice}, ${NOMBRE_BANDA[banda(x.indice)].toLowerCase()}`; }
  else if (h) { const l = cuentaHex.get(+h.dataset.hex) || []; if (l.length) t = `<strong>${ESTADO(HEXAGONOS[h.dataset.hex][2])}</strong>${num(l.length)} unidades, ${altas(l).length} en riesgo alto`; }
  else if (s) { const l = cuentaEst.get(+s.dataset.estado) || []; t = `<strong>${ESTADO(s.dataset.estado)}</strong>${l.length ? `${num(l.length)} unidades, índice ${Math.round(media(l, (q) => q.indice))}` : 'Sin unidades'}`; }
  globo.hidden = !t || !!arrastre;
  if (!t) return;
  globo.innerHTML = t;
  const c = $('mapa').getBoundingClientRect();
  globo.style.left = `${Math.min(c.width - 200, e.clientX - c.left + 14)}px`; globo.style.top = `${e.clientY - c.top + 14}px`;
});
svg.addEventListener('pointerleave', () => { globo.hidden = true; });
svg.addEventListener('click', (e) => {
  if (movio) return;
  const u = e.target.closest('[data-u]'), s = e.target.closest('[data-estado]');
  if (u) elegir(unidades[u.dataset.u]);
  else if (s && F.capa === 'estados') { F.estado = F.estado === +s.dataset.estado ? null : +s.dataset.estado; aplicar(); }
});
svg.addEventListener('keydown', (e) => { const u = e.target.closest('[data-u]'); if (u && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(unidades[u.dataset.u]); } });

function elegir(u, centrar) {
  sel = u;
  if (centrar && F.anon === 'no') irA(...centroHex(u.hex), Math.max(vista.k, 2.4)); else pintarMarcas();
  pintarFicha(); pintarAnalisis();
}

/* ---------- Decisiones ---------- */
const decisiones = (() => {
  const orden = unidades.filter(conPermiso).sort((a, b) => b.indice - a.indice);
  const robo = orden.filter((u) => u.st === 'ruta' && u.vars.zonas >= 70).slice(0, 38);
  const usadas = new Set(robo);
  const manejo = orden.filter((u) => !usadas.has(u) && u.vars.velocidad >= 75).slice(0, 17);
  const subir = [...agrupar(orden.filter((u) => u.nivel === 1 && u.indice >= 40), (u) => u.f)].sort((a, b) => b[1].length - a[1].length).slice(0, 3);
  const out = [];
  robo.forEach((u, i) => { const km = 9 + ((u.i * 7) % 28), baja = 6 + (u.i % 6); out.push({ tipo: 'Robo', u, min: 4 + i * 9, t: (n) => `Desviar ${n} fuera de la zona roja`, datos: [['Índice', u.indice], ['Ruta alterna', `+${km} km`], ['Zona', 'Roja']], rec: 'Aprobar el desvío', por: `La ruta directa cruza una zona roja de robo de carga. La alterna suma ${km} km y baja el índice unos ${baja} puntos.`, ahorro: u.suma * baja * 0.0016, si: 'Aprobar desvío' }); });
  manejo.forEach((u, i) => { out.push({ tipo: 'Manejo', u, min: 11 + i * 21, t: (n) => `Coaching por velocidad en ${n}`, datos: [['Índice', u.indice], ['Sobre el límite', `${(u.vars.velocidad * 0.2).toFixed(1)}%`], ['Nivel', `N${u.nivel}`]], rec: 'Programar coaching', por: 'El exceso de velocidad es el factor que más pesa en su índice. El operador lleva varias semanas sobre el límite.', ahorro: u.suma * 5 * 0.0016, si: 'Programar coaching' }); });
  subir.forEach(([f, l], i) => { const u = l[0]; out.push({ tipo: 'Nivel', u, flota: f, min: 35 + i * 47, t: () => `Proponer Telemetría a ${F.anon === 'si' ? 'un asegurado' : flotas[f].n}`, datos: [['Solo Nivel 1', num(l.length)], ['Índice', Math.round(media(l, (x) => x.indice))], ['Riesgo', 'Medio o alto']], rec: 'Enviar la propuesta', por: 'Con Telemetría el índice suma frenado, aceleración y curvas: la tarifa se ajusta mejor a cada unidad.', si: 'Aprobar propuesta' }); });
  return out.sort((a, b) => a.min - b.min).map((d, i) => ({ ...d, id: i }));
})();
let tipoDec = '';
function pintarDecisiones() {
  const set = new Set(lista), caja = $('decisiones'), y = caja.querySelector('.pr-dec__lista')?.scrollTop || 0;
  const pend = decisiones.filter((d) => !d.hecho && set.has(d.u));
  const n = (t) => pend.filter((d) => d.tipo === t).length;
  const ver = pend.filter((d) => !tipoDec || d.tipo === tipoDec);
  caja.innerHTML = `<h2>Necesitan tu decisión <b class="pr-num">${pend.length}</b></h2>
    <div class="pr-seg pr-seg--chico" role="group" aria-label="Tipo de decisión">${[['', 'Todas', pend.length], ['Robo', 'Robo', n('Robo')], ['Manejo', 'Manejo', n('Manejo')], ['Nivel', 'Nivel', n('Nivel')]].map(([v, t, c]) => `<button type="button" data-accion="tipo" data-v="${v}" aria-pressed="${tipoDec === v}">${t} <b>${c}</b></button>`).join('')}</div>
    <div class="pr-dec__lista">${ver.map((d) => `<article class="pr-tarea">
      <p class="pr-tarea__meta"><span>${{ Robo: 'Prevención', Manejo: 'Manejo', Nivel: 'Suscripción' }[d.tipo]}, hace ${d.min < 60 ? `${d.min} min` : `${Math.floor(d.min / 60)} h`}</span><b class="${d.tipo === 'Robo' ? 'es-critica' : ''}">${{ Robo: 'Crítica', Manejo: 'Media', Nivel: 'Oportunidad' }[d.tipo]}</b></p>
      <h3>${esc(d.t(nombreUnidad(d.u)))}</h3>
      <dl>${d.datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="pr-rec"><p><span class="ania-dot"></span>Ania recomienda</p><strong>${d.rec}</strong><p>${d.por}</p>${d.ahorro ? `<p class="pr-rec__ahorro">Menor pérdida esperada: ${pesos(Math.round(d.ahorro / 1000) * 1000)} (supuesto)</p>` : ''}</div>
      <div class="pr-tarea__pie"><button type="button" class="pr-link" data-accion="revisar" data-v="${d.id}">Revisar</button><button type="button" class="pr-link" data-accion="descartar" data-v="${d.id}">Descartar</button><button type="button" class="pr-btn pr-btn--azul" data-accion="aprobar" data-v="${d.id}">${d.si}</button></div></article>`).join('') || '<p class="pr-vacio">No hay decisiones pendientes con estos filtros.</p>'}</div>`;
  caja.querySelector('.pr-dec__lista').scrollTop = y;
}

/* ---------- Ficha de la unidad ---------- */
const contribuciones = (u) => VARIABLES.filter((v) => v.p[u.nivel - 1]).map((v) => ({ v, s: u.vars[v.k], p: v.p[u.nivel - 1] })).sort((a, b) => b.s * b.p - a.s * a.p);
function pintarFicha() {
  const c = $('pr-ficha'); const u = sel;
  if (!u) { c.innerHTML = '<p class="pr-vacio">No hay unidades con estos filtros.</p>'; return; }
  const an = F.anon === 'si', sinPermiso = !conPermiso(u), con = contribuciones(u), b = banda(u.indice), dias = u.vence;
  c.innerHTML = `<div class="pr-ficha__cab"><h2>${nombreUnidad(u)}</h2><span class="pr-st pr-st--${u.st}">${an ? `N${u.nivel}` : NOMBRE_ST[u.st]}</span></div>
    <p class="pr-sub">${TIPO(u)}, ${u.fuente}</p>
    <p class="pr-ficha__de"><strong>${an ? 'Asegurado anónimo' : esc(flotas[u.f].n)}</strong><span>${an ? `Segmento ${segmento(u)}` : `${ESTADO(u.estado)}, Nivel ${u.nivel}: ${NIVELES[u.nivel].nombre}`}</span></p>
    ${sinPermiso ? '<p class="pr-nota">Este asegurado no tiene consentimiento de datos vigente. Sus unidades solo cuentan en los datos agregados.</p>' : `
    <div class="pr-ficha__ind pr-ficha__ind--${b}"><strong>${u.indice}</strong><span>${NOMBRE_BANDA[b]}<small>${u.cambio >= 0 ? '+' : ''}${u.cambio} frente al mes anterior</small></span></div>
    <h3>Qué explica su riesgo</h3>
    <ul class="pr-fact">${con.map(({ v, s, p }) => `<li><p><strong>${v.n}</strong><span>peso ${p}%</span></p>${barra(s, s >= 65 ? 'riesgo' : s >= 40 ? 'medio' : 'gris')}<small>${v.t(s)}</small></li>`).join('')}</ul>
    ${u.nivel < 3 ? `<p class="pr-sub">Con un nivel superior también mediríamos ${VARIABLES.filter((v) => !v.p[u.nivel - 1]).slice(0, 4).map((v) => v.n.toLowerCase()).join(', ')}.</p>` : ''}
    <p class="pr-nota"><strong>Acción sugerida.</strong> ${con[0].v.accion}</p>`}
    <h3>Suscripción Motum</h3>
    <p class="pr-sub">${dias < 0 ? `Venció el ${fecha(dias)}` : `Renueva el ${fecha(dias)}, faltan ${dias} días`}. Precio de lista: ${pesos(NIVELES[u.nivel].precio)} al año (supuesto).</p>
    ${an ? '' : `<div class="pr-ficha__pie"><button type="button" class="pr-btn" data-accion="avisar">Avisar al asegurado</button><button type="button" class="pr-btn pr-btn--azul" data-accion="paro">Solicitar paro de motor</button></div>`}`;
}

/* ---------- Análisis ---------- */
function pintarAnalisis() {
  const an = F.anon === 'si', n = lista.length;
  const grupos = [...agrupar(lista, an ? segmento : (u) => u.f)].map(([k, l]) => {
    const niv = [1, 2, 3].map((x) => l.filter((u) => u.nivel === x).length), m = niv.indexOf(Math.max(...niv));
    return { k, l, a: altas(l).length, i: Math.round(media(l, (u) => u.indice)), nivel: `N${m + 1}, ${pct(niv[m], l.length)}%`, t: media(l, (u) => u.cambio) };
  }).sort((a, b) => b.a - a.a);
  const top = [...lista].filter(conPermiso).sort((a, b) => b.indice - a.indice).slice(0, 10);
  const h = Array(10).fill(0); lista.forEach((u) => h[Math.min(9, Math.floor(u.indice / 10))]++);
  const mx = Math.max(1, ...h);
  const nv = [1, 2, 3].map((x) => lista.filter((u) => u.nivel === x));
  const op = lista.filter((u) => u.nivel === 1 && u.indice >= 40).length;
  $('pr-analisis').innerHTML = `<div class="pr-dos pr-dos--tablas">
    <div class="pr-caja"><h3>Dónde enfocar la prevención</h3><p class="pr-sub">${grupos.length > 8 ? `8 de ${grupos.length}` : grupos.length} ${an ? 'segmentos' : 'asegurados'} con más unidades en riesgo alto. Elige uno para filtrar el panel.</p>
      <div class="pr-tabla"><table><thead><tr><th>${an ? 'Segmento' : 'Asegurado'}</th><th class="n">Unidades</th><th>Nivel principal</th><th class="n">Índice</th><th>En riesgo alto</th><th class="n">30 días</th></tr></thead><tbody>${grupos.slice(0, 8).map((g) => `<tr><td><button type="button" class="pr-link" data-accion="${an ? 'seg' : 'flota'}" data-v="${esc(g.k)}">${esc(an ? g.k : flotas[g.k].n)}</button>${an ? '' : `<small>${REGIONES[flotas[g.k].region]}</small>`}</td><td class="n">${num(g.l.length)}</td><td>${g.nivel}</td><td class="n">${pastilla(g.i)}</td><td><span class="pr-celda">${barra(pct(g.a, g.l.length) * 2.5, 'riesgo')}<b>${g.a}</b> ${pct(g.a, g.l.length)}%</span></td><td class="n">${g.t >= 0 ? '+' : ''}${g.t.toFixed(1)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="pr-caja"><h3>Las 10 unidades más riesgosas</h3><p class="pr-sub">De ${num(altas(lista).length)} en riesgo alto. Elige una para ver su ficha.</p>
      <div class="pr-tabla"><table><thead><tr><th>${an ? 'Póliza' : 'Unidad'}</th><th>${an ? 'Segmento' : 'Asegurado'}</th><th>Factor principal</th><th class="n">Índice</th></tr></thead><tbody>${top.map((u) => `<tr class="${u === sel ? 'es-sel' : ''}"><td><button type="button" class="pr-link" data-accion="unidad" data-v="${u.i}">${nombreUnidad(u)}</button><small>N${u.nivel}, ${u.fuente}</small></td><td>${esc(nombreFlota(u))}</td><td>${contribuciones(u)[0].v.n}</td><td class="n">${pastilla(u.indice)}</td></tr>`).join('')}</tbody></table></div></div></div>
  <div class="pr-tres">
    <div class="pr-caja"><h3>Unidades por índice de riesgo</h3><div class="pr-hist" role="img" aria-label="${h.map((v, i) => `${i * 10} a ${i * 10 + 10}: ${v}`).join('; ')}">${h.map((v, i) => `<div><span>${miles(v)}</span><i class="${i >= 7 ? 'riesgo' : i >= 4 ? (i === 6 ? 'mixto' : 'medio') : ''}" style="height:${(v / mx) * 120}px"></i></div>`).join('')}</div><p class="pr-hist__eje"><span>0</span><span>Bajo</span><span>Medio desde 40</span><span>Alto desde 65</span><span>100</span></p></div>
    <div class="pr-caja"><h3>Qué tan a fondo vemos cada unidad</h3><div class="pr-apil">${nv.map((l, i) => `<i class="n${i + 1}" style="flex:${l.length || 0.001}"></i>`).join('')}</div><ul class="pr-niv">${nv.map((l, i) => `<li class="n${i + 1}"><p><strong>Nivel ${i + 1}: ${NIVELES[i + 1].nombre}</strong><span>${num(l.length)}</span></p><small>${NIVELES[i + 1].mide}${l.length ? ` Índice ${Math.round(media(l, (u) => u.indice))}.` : ''}</small></li>`).join('')}</ul></div>
    <div class="pr-caja pr-oport"><h3>Oportunidad para el canal</h3><strong>${num(op)}</strong><p>unidades de riesgo medio o alto solo tienen Nivel 1. Subirlas a Telemetría o Videotelemática suma frenado, aceleración, distracción y fatiga a su índice, y video para dictaminar siniestros.</p></div>
  </div>`;
}

/* ---------- Pólizas ---------- */
const COL = ['numero_poliza', 'tipo_poliza', 'vin', 'anio', 'tipo_vehiculo', 'cobertura', 'suma_asegurada_mxn', 'prima_neta_anual_mxn', 'inicio_vigencia', 'fin_vigencia', 'consentimiento_datos'];
const aFecha = (v) => {
  if (v instanceof Date) return v;
  const t = String(v ?? '').trim(); let m;
  if ((m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) return new Date(+m[1], m[2] - 1, +m[3]);
  if ((m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) return new Date(+m[3], m[2] - 1, +m[1]);
  return new Date(NaN);
};
const aNumero = (v) => (typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/[$,\s]/g, '')));
function leerCsv(t) {
  t = t.replace(/^﻿/, '');
  const sep = (t.split('\n')[0].match(/;/g) || []).length > (t.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  const filas = [[]]; let campo = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else q = false; } else campo += c; }
    else if (c === '"') q = true;
    else if (c === sep) { filas.at(-1).push(campo); campo = ''; }
    else if (c === '\n') { filas.at(-1).push(campo.replace(/\r$/, '')); campo = ''; filas.push([]); }
    else campo += c;
  }
  filas.at(-1).push(campo.replace(/\r$/, ''));
  return filas;
}
let cruce = null;
function cruzar(filas, nombre) {
  const cab = (filas[0] || []).map((c) => String(c ?? '').trim().toLowerCase());
  const faltan = COL.filter((c) => !cab.includes(c));
  if (faltan.length) { cruce = { nombre, error: `Faltan columnas: ${faltan.join(', ')}. Usa la plantilla sin cambiar los encabezados.` }; pintarCruce(); return; }
  const vistos = new Set();
  const res = filas.slice(1).map((f, i) => [i + 2, Object.fromEntries(cab.map((c, k) => [c, f[k]]))])
    .filter(([, o]) => Object.values(o).some((v) => v !== null && v !== undefined && String(v).trim() !== ''))
    .map(([fila, o]) => {
      const e = [], vin = String(o.vin ?? '').trim().toUpperCase(), a = aFecha(o.inicio_vigencia), b = aFecha(o.fin_vigencia), prima = aNumero(o.prima_neta_anual_mxn), anio = aNumero(o.anio);
      const cons = String(o.consentimiento_datos ?? '').trim().toLowerCase().replace('í', 'i');
      ['numero_poliza', 'tipo_poliza', 'tipo_vehiculo', 'cobertura'].forEach((c) => { if (!String(o[c] ?? '').trim()) e.push(`falta ${c}`); });
      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) e.push('el VIN debe tener 17 caracteres, sin I, O ni Q'); else if (vistos.has(vin)) e.push('VIN repetido en el archivo');
      vistos.add(vin);
      if (!(anio >= 1980 && anio <= new Date().getFullYear() + 1)) e.push('anio no válido');
      if (!(aNumero(o.suma_asegurada_mxn) > 0)) e.push('suma_asegurada_mxn no válida');
      if (!(prima > 0)) e.push('prima_neta_anual_mxn no válida');
      if (isNaN(a) || isNaN(b)) e.push('fecha no válida'); else if (b <= a) e.push('fin_vigencia es anterior al inicio');
      if (!['si', 'no'].includes(cons)) e.push('consentimiento_datos debe ser Si o No');
      const u = porVin.get(vin);
      return { fila, poliza: String(o.numero_poliza ?? ''), vin, prima, e, si: cons === 'si' && (!u || conPermiso(u)), u };
    });
  cruce = res.length ? { nombre, res } : { nombre, error: 'El archivo no tiene filas con datos.' };
  pintarCruce();
}
function pintarCruce() {
  if (!cruce) return;
  const c = $('pr-cruce');
  if (cruce.error) { c.innerHTML = `<div class="pr-caja pr-cruce"><h3>No pudimos leer ${esc(cruce.nombre)}</h3><p>${esc(cruce.error)}</p></div>`; return; }
  const r = cruce.res, mal = r.filter((x) => x.e.length), ok = r.filter((x) => !x.e.length), con = ok.filter((x) => x.u && x.si), p0 = con.reduce((s, x) => s + x.prima, 0), p1 = con.reduce((s, x) => s + x.prima * factor(x.u.indice), 0);
  c.innerHTML = `<div class="pr-caja pr-cruce"><h3>${esc(cruce.nombre)}</h3>
    <dl class="pr-cifras"><div><dt>Filas leídas</dt><dd>${num(r.length)}</dd></div><div><dt>Cruzadas con Motum</dt><dd>${num(con.length)}</dd></div><div><dt>Por corregir</dt><dd>${num(mal.length)}</dd></div><div><dt>Prima de referencia</dt><dd>${pesos(p1)}</dd><dd class="pr-sub">hoy ${pesos(p0)}</dd></div></dl>
    <div class="pr-tabla pr-tabla--alta"><table><thead><tr><th class="n">Fila</th><th>Póliza</th><th>VIN</th><th>Resultado</th><th class="n">Índice</th><th class="n">Factor</th><th class="n">Prima de referencia</th></tr></thead><tbody>${r.slice(0, 200).map((x) => {
      const v = !x.e.length && x.u && x.si;
      return `<tr><td class="n">${x.fila}</td><td>${esc(x.poliza)}</td><td>${esc(x.vin)}</td><td>${x.e.length ? `<b class="pr-mal">Corregir:</b> ${esc(x.e.join('; '))}` : !x.si ? 'Sin consentimiento, no se muestra el índice' : !x.u ? 'Sin vehículo conectado' : 'Cruzada'}</td><td class="n">${v ? pastilla(x.u.indice) : ''}</td><td class="n">${v ? `${factor(x.u.indice).toFixed(2)}` : ''}</td><td class="n">${v ? pesos(x.prima * factor(x.u.indice)) : ''}</td></tr>`;
    }).join('')}</tbody></table></div><p class="pr-sub">${r.length > 200 ? `Se muestran 200 de ${num(r.length)} filas. ` : ''}El factor y la prima son supuestos de la demo; la tarifa la define la aseguradora. La cartera conectada es simulada, así que los VIN reales no cruzarán.</p></div>`;
}
async function leerArchivo(a) {
  if (!a) return;
  $('pr-cruce').innerHTML = '<p class="pr-sub">Leyendo el archivo…</p>';
  try {
    if (a.size > 5 * 1024 * 1024) throw new Error('El archivo pesa más de 5 MB.');
    if (/\.csv$/i.test(a.name)) cruzar(leerCsv(await a.text()), a.name);
    else if (/\.xlsx$/i.test(a.name)) {
      const { readSheet } = await import('read-excel-file/browser');
      let filas; try { filas = await readSheet(a, 'Polizas'); } catch { filas = await readSheet(a); }
      cruzar(filas, a.name);
    } else throw new Error('Usa un archivo .xlsx o .csv.');
  } catch (e) {
    cruce = { nombre: a.name, error: /[áéíóú.]$/.test(e.message) && /archivo/i.test(e.message) ? e.message : 'El archivo está dañado o no es una hoja de cálculo. Descarga la plantilla y vuelve a intentarlo.' };
    pintarCruce();
  }
}
$('pr-archivo').addEventListener('change', (e) => { leerArchivo(e.target.files[0]); e.target.value = ''; });
const soltar = $('pr-soltar');
['dragover', 'dragleave', 'drop'].forEach((t) => soltar.addEventListener(t, (e) => { e.preventDefault(); soltar.classList.toggle('es-sobre', t === 'dragover'); if (t === 'drop') leerArchivo(e.dataTransfer.files[0]); }));
$('pr-ejemplo').addEventListener('click', () => {
  const ms = unidades.filter((_, i) => i % 1990 === 5);
  const f = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x; };
  const filas = ms.map((u, i) => [u.folio, 'Flotilla', u.vin, 2018 + (i % 8), TIPO(u), 'Amplia', u.suma, Math.round(u.suma * 0.042), f(-200), f(165), i === 4 ? 'No' : 'Si']);
  filas.push(['POL-900001', 'Individual', 'DEM9000000000000X', 2021, 'Tractocamión', 'Amplia', 1800000, 75000, f(-20), f(345), 'Si'], ['POL-900002', 'Individual', 'DEM0123', 2021, 'Tractocamión', 'Amplia', 1500000, 0, f(-20), f(345), 'Si']);
  cruzar([COL, ...filas], 'Ejemplo de cartera');
});

/* ---------- Renovaciones ---------- */
let ventana = 0;
const VENT = [['Próximos 30 días', (d) => d >= 0 && d <= 30], ['31 a 60 días', (d) => d > 30 && d <= 60], ['61 a 90 días', (d) => d > 60 && d <= 90], ['Vencidas', (d) => d < 0]];
function estadoRenov(f, l) {
  const sin = pct(l.filter((u) => u.st === 'senal').length, l.length);
  if (f.consent === 'revocado') return ['riesgo', 'Riesgo de no renovar', 'Revocó el consentimiento de datos. Conviene llamar antes de la fecha.'];
  if (f.uso < 0.12) return ['riesgo', 'Riesgo de no renovar', 'Bajó su uso de la plataforma en los últimos 60 días.'];
  if (sin >= 14) return ['riesgo', 'Riesgo de no renovar', `${sin}% de sus equipos no reporta. Revisar con soporte.`];
  if (f.uso > 0.72) return ['subir', 'Lista para subir de nivel', 'Usa la plataforma a diario y tiene unidades en Nivel 1.'];
  return ['', 'En orden', 'Sin señales de alerta.'];
}
function pintarRenov() {
  const l = lista.filter((u) => VENT[ventana][1](u.vence)), an = F.anon === 'si';
  const monto = (x) => x.reduce((s, u) => s + NIVELES[u.nivel].precio, 0);
  const g = [...agrupar(l, (u) => u.f)].map(([f, us]) => ({ f: flotas[f], us, m: monto(us), e: estadoRenov(flotas[f], us), d: Math.min(...us.map((u) => u.vence)) })).sort((a, b) => ['riesgo', 'subir', ''].indexOf(a.e[0]) - ['riesgo', 'subir', ''].indexOf(b.e[0]) || b.m - a.m);
  const rg = g.filter((x) => x.e[0] === 'riesgo'), sb = g.filter((x) => x.e[0] === 'subir');
  $('pr-renov').innerHTML = `<div class="pr-seg" role="group" aria-label="Periodo de renovación">${VENT.map(([t, f], i) => `<button type="button" data-accion="ventana" data-v="${i}" aria-pressed="${ventana === i}">${t} <b>${num(lista.filter((u) => f(u.vence)).length)}</b></button>`).join('')}</div>
  <div class="pr-renov"><article class="pr-hallazgo"><p class="pr-hallazgo__de">Ania revisó las renovaciones</p><h3>${rg.length} ${rg.length === 1 ? 'flotilla' : 'flotillas'} en riesgo de no renovar (${pesos(monto(rg.flatMap((x) => x.us)))}) y ${sb.length} ${sb.length === 1 ? 'lista' : 'listas'} para subir de nivel</h3><p>Las señales son uso de la plataforma, equipos sin reportar y consentimiento de datos. Tú decides a quién contactar.</p></article>
    <div class="pr-caja pr-dato"><h3>Unidades por renovar</h3><strong>${num(l.length)}</strong><p>de ${g.length} flotillas</p></div><div class="pr-caja pr-dato"><h3>Licencias por renovar</h3><strong>$${(monto(l) / 1e6).toFixed(2)} M</strong><p>a precio de lista (supuesto)</p></div></div>
  <div class="pr-caja"><div class="pr-tabla pr-tabla--alta"><table><thead><tr><th>${an ? 'Asegurado' : 'Flotilla'}</th><th class="n">Unidades</th><th>Niveles</th><th>Próxima fecha</th><th class="n">Monto</th><th>Lectura de Ania</th><th></th></tr></thead><tbody>${g.map((x, i) => `<tr><td><strong>${an ? `Asegurado ${i + 1}` : esc(x.f.n)}</strong><small>${REGIONES[x.f.region]}</small></td><td class="n">${x.us.length}</td><td>${[1, 2, 3].map((n) => [n, x.us.filter((u) => u.nivel === n).length]).filter((q) => q[1]).map((q) => `N${q[0]}: ${q[1]}`).join(', ')}</td><td>${fecha(x.d)}</td><td class="n">${pesos(x.m)}</td><td><b class="pr-et pr-et--${x.e[0] || 'ok'}">${x.e[1]}</b><small>${x.e[2]}</small></td><td>${an ? '' : `<button type="button" class="pr-btn pr-btn--chico" data-accion="contactar" data-v="${x.f.id}">Contactar</button>`}</td></tr>`).join('') || '<tr><td colspan="7">No hay renovaciones en este periodo.</td></tr>'}</tbody></table></div></div>`;
}

/* ---------- Socio de riesgo ---------- */
let pest = 0;
const PEST = ['Piloto y control', 'Score para suscripción', 'Siniestros', 'Agentes y brókers', 'Datos y consentimiento'];
const PILOTO = [['Recuperación de unidades robadas', 82, 57, '82% y 57%', '80%', 1, 100], ['Minutos del robo al primer aviso', 9, 138, '9 y 138 min', '15 min', 1, 150], ['Costo medio por siniestro de daños (índice)', 91, 100, '91 y 100', '90', 0, 115], ['Horas en zona roja por cada 100 h', 8.4, 11.8, '8.4 y 11.8 h', '8.9 h', 1, 13], ['Paradas nocturnas no autorizadas al mes', 1.9, 2.6, '1.9 y 2.6', '1.8', 0, 3], ['Días del aviso al cierre del siniestro', 17, 21, '17 y 21 días', '17 días', 1, 23]];
const tabla = (cab, filas) => `<div class="pr-tabla"><table><thead><tr>${cab.map((c) => `<th class="${c[0] === '#' ? 'n' : ''}">${c.replace('#', '')}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((v, i) => `<td class="${cab[i][0] === '#' ? 'n' : ''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const VISTAS = [
  () => {
    const o = [...lista].sort((a, b) => a.indice - b.indice), q = Array.from({ length: 10 }, (_, i) => media(o.slice(Math.floor((o.length * i) / 10), Math.floor((o.length * (i + 1)) / 10)), (u) => frecuencia(u.indice))), m = Math.max(...q, 1);
    return `<div class="pr-dos"><div class="pr-caja"><h3>Piloto simulado, mes 7 de 12</h3><p class="pr-sub">600 tractocamiones con Motum y 600 de control, asignados por sorteo dentro de cada flotilla.</p><p class="pr-clave"><span class="es-azul">Con Motum</span><span>Control</span></p><ul class="pr-piloto">${PILOTO.map((p) => `<li><p><strong>${p[0]}</strong><span class="pr-et pr-et--${p[5] ? 'subir' : 'riesgo'}">${p[5] ? 'En meta' : 'Fuera de meta'}</span></p>${barra((p[1] / p[6]) * 100)}${barra((p[2] / p[6]) * 100, 'gris')}<small>${p[3]}, meta ${p[4]}</small></li>`).join('')}</ul></div>
    <div><div class="pr-caja"><h3>Siniestros por decil del score</h3><p class="pr-sub">Por cada 100 unidades al año. El decil 10 es el de mayor riesgo.</p><div class="pr-hist" role="img" aria-label="${q.map((v, i) => `Decil ${i + 1}: ${v.toFixed(1)}`).join('; ')}">${q.map((v, i) => `<div><span>${v.toFixed(1)}</span><i class="${i > 7 ? 'riesgo' : 'medio'}" style="height:${(v / m) * 120}px"></i><span>${i + 1}</span></div>`).join('')}</div><p>${o.length >= 10 ? `El decil de mayor riesgo tiene ${(q[9] / q[0]).toFixed(1)} veces los siniestros del de menor riesgo. La meta del piloto es 3 veces o más.` : ''}</p></div>
    <div class="pr-caja pr-oport pr-oport--marino"><h3>Precio en riesgo compartido</h3><p>${pesos(3500)} fijos por unidad al año más 20% del ahorro medido arriba de 3 puntos de siniestralidad, con tope de ${pesos(3000)} por unidad. Revisión en el mes 6 con salida sin penalización. Es un supuesto, no una oferta.</p></div></div></div>`;
  },
  () => `<div class="pr-caja"><h3>Bandas para tarificar</h3><p class="pr-sub">Cada banda sugiere un factor sobre la prima actual. La aseguradora define la tarifa final.</p>${tabla(['Banda', '#Unidades', '#De la cartera', '#Siniestros por 100', '#Factor sugerido'], [[0, 20], [20, 40], [40, 65], [65, 80], [80, 101]].map(([a, b]) => { const l = lista.filter((u) => u.indice >= a && u.indice < b), i = media(l, (u) => u.indice); return [`${a} a ${b === 101 ? 100 : b - 1}, ${NOMBRE_BANDA[banda(a)].toLowerCase()}`, num(l.length), `${pct(l.length, lista.length)}%`, l.length ? media(l, (u) => frecuencia(u.indice)).toFixed(1) : '0', l.length ? factor(i).toFixed(2) : '1.00']; }))}</div>`,
  () => `<div class="pr-caja"><h3>Expediente para dictaminar</h3><p class="pr-sub">Lo que Motum entrega en un siniestro según el nivel de la unidad.</p>${tabla(['Evidencia', 'Nivel 1', 'Nivel 2', 'Nivel 3'], [['Ruta, velocidad y paradas', 'Sí', 'Sí', 'Sí'], ['Hora y lugar del evento', 'Sí', 'Sí', 'Sí'], ['Frenado y aceleración antes del impacto', 'No', 'Sí', 'Sí'], ['Video de cabina y camino', 'No', 'No', 'Sí'], ['Unidades de esta selección', ...[1, 2, 3].map((n) => num(lista.filter((u) => u.nivel === n).length))]])}</div>`,
  () => `<div class="pr-caja"><h3>Cartera por canal</h3><p class="pr-sub">Dónde hay más riesgo y más unidades listas para subir de nivel.</p>${tabla(['Canal', '#Unidades', '#Índice', '#En riesgo alto', '#Medio o alto en Nivel 1'], ['Agentes Centro', 'Agentes Norte', 'Bróker nacional', 'Venta directa'].map((c, i) => { const l = lista.filter((u) => flotas[u.f].canal === i); return [c, num(l.length), l.length ? pastilla(Math.round(media(l, (u) => u.indice))) : '', num(altas(l).length), num(l.filter((u) => u.nivel === 1 && u.indice >= 40).length)]; }))}</div>`,
  () => { const ids = [...new Set(lista.map((u) => u.f))]; const t = { vigente: ['Vigente', 'Índice y evidencia completos'], pendiente: ['Pendiente de firma', 'Solo datos agregados'], revocado: ['Revocado', 'No se comparte el índice'] }; return `<div class="pr-caja"><h3>Consentimiento del asegurado</h3><p class="pr-sub">El dato se comparte solo con permiso, y el asegurado puede retirarlo.</p>${tabla(['Estado', '#Flotillas', '#Unidades', 'Qué ve la aseguradora'], Object.entries(t).map(([k, [n, q]]) => [n, ids.filter((f) => flotas[f].consent === k).length, num(lista.filter((u) => flotas[u.f].consent === k).length), q]))}</div>`; }
];
function pintarSocio() {
  const n = lista.length, rep = n ? ((n - lista.filter((u) => u.st === 'senal').length) / n) * 100 : 0, suma = lista.reduce((s, u) => s + u.suma, 0), roja = lista.filter((u) => u.vars.zonas >= 65).reduce((s, u) => s + u.suma, 0), ids = [...new Set(lista.map((u) => u.f))], ok = ids.filter((f) => flotas[f].consent === 'vigente').length;
  const d = (t, v, s) => `<div class="pr-caja pr-dato"><h3>${t}</h3><strong>${v}</strong><p>${s}</p></div>`;
  $('pr-socio').innerHTML = `<div class="pr-cuatro">${d('Score de la cartera', Math.round(media(lista, (u) => u.indice)), 'promedio de 0 a 100')}${d('Equipos reportando', `${rep.toFixed(1)}%`, 'meta 97%')}${d('Suma asegurada en zona roja', `$${(roja / 1e9).toFixed(1)} mil M`, `${pct(roja, suma)}% de $${(suma / 1e9).toFixed(1)} mil M (supuesto)`)}${d('Consentimiento vigente', `${pct(ok, ids.length)}%`, `${ok} de ${ids.length} flotillas`)}</div>
    <div class="pr-seg" role="group" aria-label="Detalle de socio de riesgo">${PEST.map((t, i) => `<button type="button" data-accion="pest" data-v="${i}" aria-pressed="${pest === i}">${t}</button>`).join('')}</div>${VISTAS[pest]()}`;
}
$('pr-metodo').innerHTML = `<div class="pr-dos"><div class="pr-caja"><p>Cada variable se mide en los últimos 30 días, se ajusta por kilómetro y se convierte en un puntaje de 0 a 100 contra la cartera. El índice es la suma ponderada de lo que cada unidad reporta.</p><p><strong>Bajo</strong> es menos de 40, <strong>medio</strong> de 40 a 64 y <strong>alto</strong> desde 65.</p><h3>De dónde llega el dato</h3><ul class="pr-fuentes">${[...agrupar(unidades, (u) => u.fuente)].sort((a, b) => b[1].length - a[1].length).map(([f, l]) => `<li><span>${f}</span><b>${num(l.length)} unidades</b></li>`).join('')}</ul></div><div class="pr-caja">${tabla(['Variable', '#Nivel 1', '#Nivel 2', '#Nivel 3'], VARIABLES.map((v) => [v.n, ...v.p.map((p) => (p ? `${p}%` : 'No'))]))}</div></div>`;

/* ---------- Ania ---------- */
let preg = null;
const PREG = [
  ['¿Dónde está el mayor riesgo?', () => { const t = topEstados(lista); return t.length ? `${t.map(([e, l]) => `${ESTADO(e)} con ${num(l.length)}`).join(', ')} unidades en riesgo alto. Juntos suman ${pct(t.reduce((s, x) => s + x[1].length, 0), altas(lista).length)}% del riesgo alto de esta selección.` : 'No hay unidades en riesgo alto con estos filtros.'; }],
  ['¿Qué factor pesa más?', () => { const a = altas(lista), g = [...agrupar(a, (u) => contribuciones(u)[0].v.n)].sort((x, y) => y[1].length - x[1].length)[0]; return g ? `${g[0]}: es el factor principal en ${pct(g[1].length, a.length)}% de las unidades en riesgo alto.` : 'No hay unidades en riesgo alto con estos filtros.'; }],
  ['¿Qué renovaciones urgen?', () => { const g = [...agrupar(lista.filter((u) => u.vence >= 0 && u.vence <= 30), (u) => u.f)].filter(([f, l]) => estadoRenov(flotas[f], l)[0] === 'riesgo').sort((a, b) => b[1].length - a[1].length); return g.length ? `${g.length} flotillas renuevan en 30 días y muestran señales de no hacerlo.${F.anon === 'no' ? ` La mayor es ${flotas[g[0][0]].n}, con ${g[0][1].length} unidades.` : ''}` : 'Ninguna flotilla de esta selección muestra señales de riesgo en los próximos 30 días.'; }]
];
function pintarAnia() {
  $('pr-ania-caja').innerHTML = `<div class="pr-ania__cab"><strong>Ania</strong><button type="button" data-accion="ania-cerrar" aria-label="Cerrar">${ico('X')}</button></div><p>Respondo con los datos que ves en el panel${lista.length < unidades.length ? ', con tus filtros' : ''}.</p>${PREG.map(([p], i) => `<button type="button" class="pr-ania__p" data-accion="preg" data-v="${i}" aria-pressed="${preg === i}">${p}</button>`).join('')}<div aria-live="polite">${preg === null ? '' : `<p class="pr-ania__r">${PREG[preg][1]()}</p>`}</div>`;
}
const abrirAnia = (v) => { $('pr-ania-caja').hidden = !v; $('pr-ania-btn').setAttribute('aria-expanded', v); if (v) pintarAnia(); };
$('pr-ania-btn').addEventListener('click', () => abrirAnia($('pr-ania-caja').hidden));

/* ---------- Avisos y acciones ---------- */
let reloj;
function avisar(t, deshacer) {
  const a = $('pr-aviso'); clearTimeout(reloj);
  a.innerHTML = `<span>${esc(t)}</span>${deshacer ? '<button type="button">Deshacer</button>' : ''}`; a.classList.add('es-vis');
  if (deshacer) a.querySelector('button').onclick = () => { deshacer(); a.classList.remove('es-vis'); };
  reloj = setTimeout(() => a.classList.remove('es-vis'), 6000);
}
function confirmar(t, p, si, hecho) {
  const d = $('pr-dialogo');
  d.innerHTML = `<form method="dialog"><h2>${esc(t)}</h2><p>${esc(p)}</p><div class="pr-botones"><button class="pr-btn" value="no">Cancelar</button><button class="pr-btn pr-btn--azul" value="si">${si}</button></div></form>`;
  d.onclose = () => { if (d.returnValue === 'si') avisar(hecho); };
  d.returnValue = ''; d.showModal();
}
const cerrarDec = (d, t) => { d.hecho = true; pintarDecisiones(); avisar(t, () => { d.hecho = false; pintarDecisiones(); }); };
const ACC = {
  limpiar: () => { F.flota = F.seg = F.estado = null; irA(500, 330, 1); aplicar(); },
  estado: (v) => { F.estado = +v; const [x, y] = ESTADOS_MAPA[v].c; aplicar(); irA(x, y, 2.4); },
  flota: (v) => { F.flota = +v; aplicar(); $('mapa').scrollIntoView({ block: 'start' }); },
  seg: (v) => { F.seg = v; aplicar(); $('mapa').scrollIntoView({ block: 'start' }); },
  unidad: (v) => { elegir(unidades[v], true); $('mapa').scrollIntoView({ block: 'start' }); },
  porque: () => { preg = 0; abrirAnia(true); },
  preg: (v) => { preg = +v; pintarAnia(); },
  'ania-cerrar': () => { abrirAnia(false); $('pr-ania-btn').focus(); },
  tipo: (v) => { tipoDec = v; pintarDecisiones(); },
  revisar: (v) => { elegir(decisiones[v].u, true); if (innerWidth < 1180) $('pr-ficha').scrollIntoView({ block: 'start' }); },
  descartar: (v) => cerrarDec(decisiones[v], 'Recomendación descartada.'),
  aprobar: (v) => cerrarDec(decisiones[v], 'Aprobado en la demo. No se envió ninguna orden.'),
  ventana: (v) => { ventana = +v; pintarRenov(); },
  pest: (v) => { pest = +v; pintarSocio(); },
  contactar: (v) => avisar(`En la versión conectada, aquí se abre el contacto de ${flotas[v].n}.`),
  avisar: () => avisar(`Aviso a ${flotas[sel.f].n} registrado en la demo. No se envió ningún mensaje.`),
  paro: () => confirmar(`¿Solicitar paro de motor de ${sel.eco}?`, 'En operación real, el Centro de Inteligencia valida el evento antes de ejecutar el paro. En esta demo no se envía ninguna orden.', 'Solicitar', 'Solicitud registrada en la demo. No se envió ninguna orden.')
};
document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-filtro] [data-v]');
  if (f) {
    const k = f.parentElement.dataset.filtro; F[k] = f.dataset.v;
    if (k === 'anon') { F.flota = F.seg = null; F.capa = F.anon === 'si' ? 'estados' : 'riesgo'; $('pr-buscar').value = ''; $('pr-buscar').placeholder = F.anon === 'si' ? 'Buscar folio de póliza' : 'Buscar unidad o asegurado'; buscar(); }
    if (k === 'capa') { pintarFiltros(); pintarMapa(); } else aplicar();
    document.querySelector(`[data-filtro="${k}"] [data-v="${F[k]}"]`)?.focus({ preventScroll: true });
    return;
  }
  const a = e.target.closest('[data-accion]');
  if (a) ACC[a.dataset.accion](a.dataset.v);
  if (!e.target.closest('.pr-busca')) $('pr-resultados').hidden = true;
});
function buscar() {
  const t = $('pr-buscar').value.trim().toLowerCase(), r = $('pr-resultados'); r.hidden = t.length < 2;
  if (r.hidden) return;
  const sin = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), q = sin(t), an = F.anon === 'si';
  const fs = an ? [] : flotas.filter((f) => sin(f.n).includes(q)).slice(0, 4), us = [];
  for (const u of unidades) { if (nombreUnidad(u).toLowerCase().includes(t) || (!an && u.vin.toLowerCase() === t)) us.push(u); if (us.length > 5) break; }
  r.innerHTML = fs.map((f) => `<li><button type="button" data-b="flota" data-v="${f.id}"><strong>${f.n}</strong>${REGIONES[f.region]}</button></li>`).join('') + us.map((u) => `<li><button type="button" data-b="unidad" data-v="${u.i}"><strong>${nombreUnidad(u)}</strong>${an ? segmento(u) : flotas[u.f].n}</button></li>`).join('') || '<li class="pr-vacio">Sin resultados.</li>';
}
$('pr-buscar').addEventListener('input', buscar);
$('pr-resultados').addEventListener('click', (e) => {
  const b = e.target.closest('[data-b]'); if (!b) return;
  $('pr-resultados').hidden = true; $('pr-buscar').value = '';
  if (b.dataset.b === 'flota') ACC.flota(b.dataset.v);
  else { Object.assign(F, { flota: null, seg: null, estado: null, nivel: '0', fuente: '', st: '' }); aplicar(); ACC.unidad(b.dataset.v); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('pr-resultados').hidden = true; if (!$('pr-ania-caja').hidden) ACC['ania-cerrar'](); } });

document.querySelectorAll('[data-ico]').forEach((el) => el.insertAdjacentHTML('afterbegin', ico(el.dataset.ico)));
const enlaces = [...document.querySelectorAll('.pr-lado a[href^="#"]')];
const obs = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) enlaces.forEach((a) => a.toggleAttribute('aria-current', a.hash === `#${x.target.id === 'pr-kpis' ? 'mapa' : x.target.id}`)); }), { rootMargin: '-12% 0px -70% 0px' });
['pr-kpis', 'mapa', 'unidades', 'polizas', 'renovaciones', 'socio', 'metodo'].forEach((i) => obs.observe($(i)));
aplicar();
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(pintarMarcas, 150); });
if (location.hash) document.querySelector(CSS.escape(location.hash.slice(1)) && `#${CSS.escape(location.hash.slice(1))}`)?.scrollIntoView();
