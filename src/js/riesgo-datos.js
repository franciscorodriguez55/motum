// Cartera SIMULADA del panel para aseguradoras. Nada de aquí es un dato real:
// flotillas, unidades, pólizas y montos se generan con una semilla fija.
// PENDIENTE: reemplazar generarCartera() por la API del Centro de riesgo.
import { PROY, HEX_R, ESTADOS_MAPA, HEXAGONOS } from '../data/mapa-riesgo.js';

export const NIVELES = {
  1: { nombre: 'Rastreo + paro de motor', mide: 'Ubicación, velocidad GPS, horarios, zonas y kilometraje.', precio: 3500 },
  2: { nombre: 'Telemetría', mide: 'Suma frenado, aceleración y curvas.', precio: 5000 },
  3: { nombre: 'Videotelemática', mide: 'Suma distracción, fatiga y distancia de seguimiento.', precio: 8500 }
};

// Variables del índice: peso (%) según lo que cada nivel puede medir
export const VARIABLES = [
  { k: 'velocidad', n: 'Exceso de velocidad', p: [35, 25, 18], t: (s) => `${(s * 0.2).toFixed(1)}% de los km sobre el límite`, accion: 'Alerta de velocidad máxima por tramo y coaching al operador con su historial de excesos.' },
  { k: 'zonas', n: 'Zonas de alta incidencia', p: [25, 15, 10], t: (s) => `${Math.round(s * 0.32)}% de las paradas en zona roja`, accion: 'Definir paradores autorizados y geocercas en los tramos de mayor incidencia.' },
  { k: 'nocturna', n: 'Conducción nocturna', p: [20, 15, 10], t: (s) => `${Math.round(s * 0.4)}% de los km entre 22:00 y 05:00`, accion: 'Mover salidas fuera de la ventana de 22:00 a 05:00.' },
  { k: 'exposicion', n: 'Exposición (kilometraje)', p: [20, 15, 10], t: (s) => `${num(2000 + s * 120)} km en 30 días`, accion: 'Repartir el kilometraje con otras unidades de la flotilla.' },
  { k: 'frenado', n: 'Frenado brusco', p: [0, 15, 10], t: (s) => `${(s * 0.06).toFixed(1)} eventos por cada 100 km`, accion: 'Coaching de manejo preventivo y distancia de frenado.' },
  { k: 'aceleracion', n: 'Aceleración brusca', p: [0, 10, 5], t: (s) => `${(s * 0.05).toFixed(1)} eventos por cada 100 km`, accion: 'Coaching de conducción eficiente.' },
  { k: 'curvas', n: 'Curvas y volantazos', p: [0, 5, 2], t: (s) => `${(s * 0.03).toFixed(1)} eventos por cada 100 km`, accion: 'Revisar velocidad en curva en las rutas habituales.' },
  { k: 'distraccion', n: 'Distracción (celular, mirada)', p: [0, 0, 15], t: (s) => `${(s * 0.04).toFixed(1)} eventos por cada 100 km`, accion: 'Alerta en cabina y revisión de los clips con el operador.' },
  { k: 'fatiga', n: 'Fatiga y somnolencia', p: [0, 0, 12], t: (s) => `${(s * 0.02).toFixed(1)} eventos por cada 100 km`, accion: 'Programar descansos y revisar la jornada del operador.' },
  { k: 'distancia', n: 'Distancia de seguimiento', p: [0, 0, 8], t: (s) => `${(s * 0.05).toFixed(1)} eventos por cada 100 km`, accion: 'Coaching de distancia segura en carretera.' }
];

export const REGIONES = ['Norte y Pacífico', 'Noreste', 'Occidente y Bajío', 'Centro', 'Golfo y Sureste'];
const TIPOS = ['Tractocamión', 'Camión rígido', 'Refrigerado'];

// [nombre, lon, lat, región, peso, incidencia]
export const CIUDADES = [
  ['Tijuana', -116.9, 32.45, 0, 3, 0.2], ['Hermosillo', -110.97, 29.08, 0, 3, 0.1], ['Culiacán', -107.39, 24.8, 0, 4, 0.55], ['Chihuahua', -106.08, 28.64, 0, 3, 0.2],
  ['Monterrey', -100.31, 25.67, 1, 9, 0.6], ['Nuevo Laredo', -99.55, 27.45, 1, 4, 0.5], ['Reynosa', -98.3, 26.05, 1, 3, 0.5], ['Torreón', -103.42, 25.54, 1, 3, 0.25],
  ['Guadalajara', -103.35, 20.67, 2, 7, 0.45], ['León', -101.68, 21.12, 2, 6, 0.7], ['San Luis Potosí', -100.98, 22.15, 2, 5, 0.6], ['Manzanillo', -104.2, 19.1, 2, 3, 0.35],
  ['Ciudad de México', -99.13, 19.45, 3, 10, 0.9], ['Puebla', -98.2, 19.05, 3, 7, 0.95], ['Querétaro', -100.39, 20.59, 3, 6, 0.6], ['Toluca', -99.66, 19.29, 3, 4, 0.8],
  ['Veracruz', -96.2, 19.15, 4, 5, 0.65], ['Villahermosa', -92.93, 17.99, 4, 3, 0.35], ['Mérida', -89.62, 20.95, 4, 3, 0.05], ['Oaxaca', -96.73, 17.07, 4, 2, 0.3]
];
export const CORREDORES = [[0, 1], [1, 2], [2, 8], [3, 7], [7, 4], [5, 4], [6, 4], [4, 10], [10, 14], [8, 9], [9, 14], [11, 8], [14, 12], [15, 12], [12, 13], [13, 16], [13, 19], [16, 17], [17, 18]];

const W = HEX_R * Math.sqrt(3), H = HEX_R * 1.5;
export const hexXY = (h) => [h[0] * W + (h[1] % 2 ? W / 2 : 0), h[1] * H];
export function proyectar(lon, lat) {
  const m = (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
  return [(lon - PROY.lon0) * PROY.k, (PROY.y0 - m) * PROY.k];
}
const indiceHex = new Map(HEXAGONOS.map((h, i) => [h[0] + ',' + h[1], i]));
const centros = HEXAGONOS.map(hexXY);
const cacheHex = new Map();
function hexEn(x, y) {
  const r0 = Math.round(y / H);
  let mejor = -1, dm = 1e9;
  for (let r = r0 - 1; r <= r0 + 1; r++) {
    const c0 = Math.round((x - (r & 1 ? W / 2 : 0)) / W);
    for (let c = c0 - 1; c <= c0 + 1; c++) {
      const i = indiceHex.get(c + ',' + r);
      if (i === undefined) continue;
      const d = (centros[i][0] - x) ** 2 + (centros[i][1] - y) ** 2;
      if (d < dm) { dm = d; mejor = i; }
    }
  }
  if (mejor >= 0) return mejor;
  const k = Math.round(x) + ',' + Math.round(y); // cayó en el mar: al hexágono de tierra más cercano
  if (!cacheHex.has(k)) {
    centros.forEach((c, i) => { const d = (c[0] - x) ** 2 + (c[1] - y) ** 2; if (d < dm) { dm = d; mejor = i; } });
    cacheHex.set(k, mejor);
  }
  return cacheHex.get(k);
}

export function num(n) { return Math.round(n).toLocaleString('es-MX'); }
export const banda = (i) => (i >= 65 ? 'alto' : i >= 40 ? 'medio' : 'bajo');
export const frecuencia = (i) => 1.47 * Math.exp(0.0215 * i); // siniestros por cada 100 unidades al año (supuesto)
export const factor = (i) => Math.min(1.35, Math.max(0.85, 0.8 + i * 0.005)); // factor de tarifa sugerido (supuesto)

function semilla(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generarCartera(total = 21480) {
  const r = semilla(20261215);
  const normal = () => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const elegir = (pesos) => { let t = r() * pesos.reduce((a, b) => a + b, 0); for (let i = 0; i < pesos.length; i++) { t -= pesos[i]; if (t <= 0) return i; } return pesos.length - 1; };

  // Nombres en clave para que ninguna flotilla simulada se confunda con una empresa real
  const claves = ['Cedro', 'Cóndor', 'Ámbar', 'Jade', 'Nogal', 'Coral', 'Halcón', 'Sauce', 'Cobalto', 'Lince', 'Encino', 'Cuarzo', 'Garza', 'Roble', 'Ópalo', 'Puma', 'Mezquite', 'Ónix', 'Gavilán', 'Fresno', 'Zafiro', 'Tejón', 'Ceiba', 'Topacio', 'Colibrí', 'Pino', 'Ágata', 'Jaguar', 'Olivo', 'Basalto', 'Quetzal', 'Caoba'];
  const flotas = Array.from({ length: 96 }, (_, i) => ({
    id: i,
    n: `Flotilla ${claves[i % 32]} ${['Uno', 'Dos', 'Tres'][Math.floor(i / 32)]}`,
    region: elegir([2, 4, 5, 6, 3]),
    peso: 0.25 + r() * r() * 3,
    sesgo: normal() * 6,
    nivel: [0.6 + r(), 0.3 + r() * 0.8, 0.12 + r() * 0.55],
    tipo: elegir([6, 3, 1]),
    consent: i % 24 === 7 ? 'revocado' : r() < 0.19 ? 'pendiente' : 'vigente',
    uso: r(), // uso de la plataforma en los últimos 60 días
    canal: elegir([4, 3, 3, 2])
  }));

  const pesosFlota = flotas.map((f) => f.peso);
  const unidades = new Array(total);
  for (let i = 0; i < total; i++) {
    const f = flotas[elegir(pesosFlota)];
    const nivel = 1 + elegir(f.nivel);
    const region = r() < 0.72 ? f.region : elegir([2, 4, 5, 6, 3]);
    let lon, lat, calor;
    if (r() < 0.45) {
      const c = CIUDADES[elegir(CIUDADES.map((x) => (x[3] === region ? x[4] : 0)))];
      lon = c[1] + normal() * 0.35; lat = c[2] + normal() * 0.3; calor = c[5];
    } else {
      const tramos = CORREDORES.filter(([a, b]) => CIUDADES[a][3] === region || CIUDADES[b][3] === region);
      const [a, b] = tramos[Math.floor(r() * tramos.length)].map((k) => CIUDADES[k]);
      const t = r();
      lon = a[1] + (b[1] - a[1]) * t + normal() * 0.22; lat = a[2] + (b[2] - a[2]) * t + normal() * 0.22; calor = a[5] + (b[5] - a[5]) * t;
    }
    const hex = hexEn(...proyectar(lon, lat));
    // Perfil de riesgo de la unidad: suma de azar, flotilla y zona
    const base = 1 + 92 * Math.pow((r() + r() + r()) / 3, 1.25) * (0.55 + r() * 0.75) + f.sesgo + (calor - 0.5) * 14;
    const vars = {};
    let indice = 0;
    VARIABLES.forEach((v) => {
      const p = v.p[nivel - 1];
      let x = base + normal() * 15 + (v.k === 'zonas' ? (calor - 0.5) * 18 : 0);
      if (x > 68) x = 68 + 32 * (1 - Math.exp((68 - x) / 34)); // se acerca a 100 sin amontonarse ahí
      const s = Math.round(Math.max(0, x));
      if (p) { vars[v.k] = s; indice += (s * p) / 100; }
    });
    const st = r();
    unidades[i] = {
      i, eco: `ECO-${10000 + ((i * 7919) % 89999)}`, folio: `POL-${String(100000 + ((i * 6151) % 899981))}`, vin: `DEM0${String(i + 1).padStart(13, '0')}`,
      f: f.id, nivel, fuente: ['MOTUM', 'Terceros · GPS', 'Terceros · OBD', 'OEM · API de fábrica'][elegir([593, 161, 122, 124])],
      tipo: r() < 0.8 ? f.tipo : elegir([6, 3, 1]), region, hex, estado: HEXAGONOS[hex][2],
      st: st < 0.7 ? 'ruta' : st < 0.94 ? 'detenida' : 'senal',
      vars, indice: Math.round(indice), cambio: Math.round(normal() * 2 + 0.7),
      vence: Math.floor(r() * 365) - 15, suma: Math.round(9 + r() * 14) * 100000
    };
  }
  return { flotas, unidades };
}

export const TIPO = (u) => TIPOS[u.tipo];
export const ESTADO = (i) => ESTADOS_MAPA[i].n;
export const centroHex = (i) => centros[i];
export { ESTADOS_MAPA, HEXAGONOS, HEX_R };
export const segmento = (u) => `${TIPOS[u.tipo]} · ${REGIONES[u.region]}`;
