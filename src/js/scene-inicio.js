/**
 * MOTUM - Escenario Lineal 2D Interactivo (Inicio)
 * Recorrido controlado por tramos con bucle continuo, íconos lineales 1.5px
 * flotantes al detenerse y sincronización con la altura real del encabezado.
 */

const LINEAR_ICONS = {
  radar: '<svg viewBox="0 0 24 24"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48 -.01a6 6 0 0 1 0 -8.49m11.31 -2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0 -14.14"/></svg>',
  satellite: '<svg viewBox="0 0 24 24"><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4Z"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>',
  video: '<svg viewBox="0 0 24 24"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
  smartphone: '<svg viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  door: '<svg viewBox="0 0 24 24"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>',
  award: '<svg viewBox="0 0 24 24"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>',
  fuel: '<svg viewBox="0 0 24 24"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
  gauge: '<svg viewBox="0 0 24 24"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  checkFile: '<svg viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
  trending: '<svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>'
};

const SCENES = [
  {
    eyebrow: '+30,000 dispositivos conectados en México',
    title: 'Tu flota más segura, protegida y controlada',
    desc: 'Motum es el ecosistema más completo para el rastreo satelital y monitoreo de unidades pesadas, vehículos y carga desde que salen de tu almacén y regresan a patio.',
    primaryLabel: 'Configurar mi flota',
    primaryHref: 'cotizador.html',
    secondaryLabel: 'Ver soluciones',
    secondaryHref: 'soluciones.html',
    hotspots: [
      {
        icon: 'radar',
        label: 'Rastreo vivo',
        offsetX: -145,
        offsetY: -174,
        eyebrow: 'TELEMETRÍA CONTINUA',
        title: 'Ubicación satelital segundo a segundo',
        desc: 'Trazabilidad precisa desde la salida de andén, tránsito en carretera y arribo de regreso a patio.',
        metricLabel: 'Frecuencia de reporte',
        metricValue: 'Cada 15 seg'
      },
      {
        icon: 'satellite',
        label: 'Telemática 4G',
        offsetX: -48,
        offsetY: -174,
        eyebrow: 'DOBLE CONECTIVIDAD',
        title: 'Respaldo satelital y red celular 4G',
        desc: 'Transmisión ininterrumpida incluso en tramos carreteros sin cobertura celular tradicional.',
        metricLabel: 'Disponibilidad enlace',
        metricValue: '99.9%'
      },
      {
        icon: 'video',
        label: 'Video con IA',
        offsetX: 48,
        offsetY: -174,
        eyebrow: 'AUDITORÍA VISUAL',
        title: 'Verificación de carga y maniobras',
        desc: 'Evidencia visual en tiempo real al salir del almacén y durante entregas en puntos críticos.',
        metricLabel: 'Resolución en nube',
        metricValue: '1080p HD'
      },
      {
        icon: 'smartphone',
        label: 'Apps móviles',
        offsetX: 145,
        offsetY: -174,
        eyebrow: 'CONTROL EJECUTIVO',
        title: 'Supervisión total desde cualquier lugar',
        desc: 'Consulta estatus de flota, alertas prioritarias y tiempos estimados de arribo desde tu móvil.',
        metricLabel: 'Acceso multiplataforma',
        metricValue: 'iOS / Android'
      }
    ]
  },
  {
    eyebrow: 'Blindaje activo contra robo en carretera',
    title: 'Protección total para tus unidades y carga',
    desc: 'Detecta desvíos de ruta, inhibidores de señal (jamming) y apertura no autorizada de puertas con protocolos inmediatos de reacción y paro remoto seguro.',
    primaryLabel: 'Configurar mi flota',
    primaryHref: 'cotizador.html',
    secondaryLabel: 'Ver soluciones',
    secondaryHref: 'soluciones.html',
    hotspots: [
      {
        icon: 'shield',
        label: 'Anti-Jamming',
        offsetX: -145,
        offsetY: -174,
        eyebrow: 'ESCUDO RF AUTÓNOMO',
        title: 'Detección activa de inhibidores',
        desc: 'Identifica bloqueadores de señal GPS/celular y ejecuta protocolos locales de inmovilización preventiva.',
        metricLabel: 'Tiempo de detección',
        metricValue: '< 3 seg'
      },
      {
        icon: 'door',
        label: 'Sensores caja',
        offsetX: -48,
        offsetY: -174,
        eyebrow: 'SEGURIDAD DE CARGA',
        title: 'Apertura de puertas y desenganche',
        desc: 'Alerta inmediata ante apertura de remolque o desenganche de quinta rueda fuera de geocerca autorizada.',
        metricLabel: 'Cobertura remolque',
        metricValue: '100% sellado'
      },
      {
        icon: 'lock',
        label: 'Paro seguro',
        offsetX: 48,
        offsetY: -174,
        eyebrow: 'REACCIÓN CONTROLADA',
        title: 'Paro de motor gradual y seguro',
        desc: 'Desaceleración progresiva activada desde centro de monitoreo sin comprometer la integridad vial.',
        metricLabel: 'Tasa de recuperación',
        metricValue: '98.6%'
      },
      {
        icon: 'pin',
        label: 'Geocercas',
        offsetX: 145,
        offsetY: -174,
        eyebrow: 'CONTROL DE CORREDOR',
        title: 'Validación de rutas y zonas de riesgo',
        desc: 'Notificación automática por desvío de ruta, paradas no programadas o ingreso a polígonos críticos.',
        metricLabel: 'Precisión perimetral',
        metricValue: '± 2.5 m'
      }
    ]
  },
  {
    eyebrow: 'Videotelemática con visión artificial',
    title: 'Prevención activa de accidentes en cabina y ruta',
    desc: 'Cámaras inteligentes ADAS y DMS analizan la conducción en tiempo real para alertar fatiga, distracción o riesgo de colisión frontal antes de que ocurra un siniestro.',
    primaryLabel: 'Configurar mi flota',
    primaryHref: 'cotizador.html',
    secondaryLabel: 'Ver soluciones',
    secondaryHref: 'soluciones.html',
    hotspots: [
      {
        icon: 'eye',
        label: 'Fatiga DMS',
        offsetX: -145,
        offsetY: -174,
        eyebrow: 'SENSOR EN CABINA',
        title: 'Detección de fatiga y distracción',
        desc: 'Reconoce microsueños, bostezos o uso de celular en tiempo real con alerta sonora inmediata al operador.',
        metricLabel: 'Reducción de siniestros',
        metricValue: '-45%'
      },
      {
        icon: 'alert',
        label: 'Colisión ADAS',
        offsetX: -48,
        offsetY: -174,
        eyebrow: 'VISIÓN FRONTAL',
        title: 'Alerta de colisión y cambio de carril',
        desc: 'Calcula distancia de seguimiento y advierte riesgo de impacto frontal o salida involuntaria de carril.',
        metricLabel: 'Anticipación de riesgo',
        metricValue: '2.7 seg'
      },
      {
        icon: 'cloud',
        label: 'Evidencia nube',
        offsetX: 48,
        offsetY: -174,
        eyebrow: 'RESPALDO AUTOMÁTICO',
        title: 'Clips HD en nube ante eventos',
        desc: 'Sube automáticamente 10 segundos previos y posteriores a cada evento crítico para análisis y deslinde.',
        metricLabel: 'Retención segura',
        metricValue: 'Nube cifrada'
      },
      {
        icon: 'award',
        label: 'Coaching',
        offsetX: 145,
        offsetY: -174,
        eyebrow: 'SCORECARD OPERADOR',
        title: 'Retroalimentación diaria al operador',
        desc: 'Evaluación objetiva de hábitos de manejo para formar conductores más seguros y reducir primas.',
        metricLabel: 'Mejora de hábito',
        metricValue: '+38% score'
      }
    ]
  },
  {
    eyebrow: 'Control exacto de rendimiento y consumo',
    title: 'Elimina mermas y optimiza cada litro recorrido',
    desc: 'Integra lectura directa de computadora CAN Bus con sensores de alta precisión para detectar extracciones irregulares, ralentí excesivo y hábitos ineficientes.',
    primaryLabel: 'Configurar mi flota',
    primaryHref: 'cotizador.html',
    secondaryLabel: 'Ver soluciones',
    secondaryHref: 'soluciones.html',
    hotspots: [
      {
        icon: 'fuel',
        label: 'Control tanque',
        offsetX: -145,
        offsetY: -174,
        eyebrow: 'SENSOR CAPACITIVO',
        title: 'Detección de ordeña y extracciones',
        desc: 'Medición milimétrica del nivel de diésel con alerta inmediata ante descensos anormales en ruta o parada.',
        metricLabel: 'Ahorro en consumo',
        metricValue: '-12%'
      },
      {
        icon: 'cpu',
        label: 'CAN Bus',
        offsetX: -48,
        offsetY: -174,
        eyebrow: 'DIAGNÓSTICO ECU',
        title: 'Lectura directa de computadora',
        desc: 'Obtiene consumo acumulado, RPM, temperatura de motor, odómetro real y códigos de falla activos.',
        metricLabel: 'Exactitud de lectura',
        metricValue: '99.2%'
      },
      {
        icon: 'gauge',
        label: 'Ralentí',
        offsetX: 48,
        offsetY: -174,
        eyebrow: 'EFICIENCIA OPERATIVA',
        title: 'Control de ralentí y revoluciones',
        desc: 'Cuantifica los litros desperdiciados con motor encendido sin desplazamiento para corregir operación.',
        metricLabel: 'Reducción de ralentí',
        metricValue: '-28%'
      },
      {
        icon: 'checkFile',
        label: 'Conciliación',
        offsetX: 145,
        offsetY: -174,
        eyebrow: 'AUDITORÍA DE CARGAS',
        title: 'Verificación de cargas de diésel',
        desc: 'Contrasta litros facturados contra litros realmente ingresados al tanque con sello de fecha y lugar.',
        metricLabel: 'Discrepancia detectada',
        metricValue: '± 0.5 L'
      }
    ]
  },
  {
    eyebrow: 'Inteligencia Artificial Predictiva ANIA',
    title: 'Convierte millones de datos en decisiones rentables',
    desc: 'Nuestro copiloto de IA audita continuamente toda tu operación, prioriza alertas críticas y guía el retorno seguro de cada unidad de vuelta al almacén.',
    primaryLabel: 'Conocer ANIA',
    primaryHref: 'ania.html',
    secondaryLabel: 'Configurar mi flota',
    secondaryHref: 'cotizador.html',
    hotspots: [
      {
        icon: 'sparkles',
        label: 'Copiloto ANIA',
        offsetX: -145,
        offsetY: -174,
        eyebrow: 'INTELIGENCIA PREDICTIVA',
        title: 'Correlación operativa en tiempo real',
        desc: 'Cruza telemetría, video, clima y tráfico para anticipar riesgos antes de que impacten la entrega.',
        metricLabel: 'Variables analizadas',
        metricValue: '+120 / seg'
      },
      {
        icon: 'layers',
        label: 'Priorización',
        offsetX: -48,
        offsetY: -174,
        eyebrow: 'TORRE DE CONTROL',
        title: 'Filtrado inteligente de alertas',
        desc: 'Elimina el ruido operativo y escala únicamente eventos críticos con acción recomendada.',
        metricLabel: 'Reducción de ruido',
        metricValue: '-74% alertas'
      },
      {
        icon: 'trending',
        label: 'Rentabilidad',
        offsetX: 48,
        offsetY: -174,
        eyebrow: 'KPIs EJECUTIVOS',
        title: 'Optimización de costo por kilómetro',
        desc: 'Detecta patrones de ahorro en combustible, mantenimiento preventivo y cumplimiento de ventana.',
        metricLabel: 'Cumplimiento puntual',
        metricValue: '98.4%'
      },
      {
        icon: 'refresh',
        label: 'Ciclo patio',
        offsetX: 145,
        offsetY: -174,
        eyebrow: 'CIERRE DE RUTA',
        title: 'Retorno seguro de vuelta al almacén',
        desc: 'Cierra la bitácora integral del viaje al reingresar a patio y deja la unidad lista para su siguiente salida.',
        metricLabel: 'Trazabilidad total',
        metricValue: 'Origen a patio'
      }
    ]
  }
];

let activeSceneIndex = 0;
let selectedHotspotIndex = null;
let isUnitStopped = false;

const SCENE_SPAN = 1620;
const LOOP_LENGTH = SCENE_SPAN * SCENES.length;

const state = {
  worldX: -340,
  startWorldX: -340,
  targetWorldX: 0,
  moveElapsed: 0,
  moveDuration: 2.6,
  isMoving: true,
  velocity: 0,
  wheelAngle: 0,
  cabinPitch: 0,
  time: 0
};

let canvas = null;
let ctx = null;
let hotspotsMount = null;
let popoverEl = null;
let width = 0;
let height = 0;
let lastTimestamp = 0;

/* Recursos fotográficos del tractocamión y llanta independiente (en public/imagenes/) */
const TRUCK_ASSET_PATHS = {
  body: 'imagenes/camion-motum.png',
  wheel: 'imagenes/llanta-motum.png'
};

const truckAssets = {
  bodyImg: new Image(),
  wheelImg: new Image(),
  bodyLoaded: false,
  wheelLoaded: false
};

// Coordenadas normalizadas (0..1) de los 5 ejes sobre Camion..png (2816 x 978)
const TRUCK_AXLES_UV = [
  { u: 0.119, v: 0.801, r: 0.103 }, // Eje trasero 1 (remolque)
  { u: 0.197, v: 0.801, r: 0.103 }, // Eje trasero 2 (remolque)
  { u: 0.631, v: 0.801, r: 0.103 }, // Eje tándem 1 (tracto)
  { u: 0.708, v: 0.801, r: 0.103 }, // Eje tándem 2 (tracto)
  { u: 0.931, v: 0.801, r: 0.103 }  // Eje delantero (dirección)
];

function preloadTruckAssets() {
  truckAssets.bodyImg.onload = () => {
    truckAssets.bodyLoaded = true;
  };
  truckAssets.wheelImg.onload = () => {
    truckAssets.wheelLoaded = true;
  };
  truckAssets.bodyImg.src = TRUCK_ASSET_PATHS.body;
  truckAssets.wheelImg.src = TRUCK_ASSET_PATHS.wheel;
}

function syncHeaderHeightVar() {
  const headerEl = document.getElementById('global-header') || document.querySelector('header');
  if (!headerEl) return;
  const h = Math.round(headerEl.getBoundingClientRect().height);
  if (h > 40) {
    document.documentElement.style.setProperty('--header-total-h', `${h}px`);
  }
}

function setUnitStoppedState(stopped) {
  if (isUnitStopped === stopped || !hotspotsMount) return;
  isUnitStopped = stopped;

  if (stopped) {
    hotspotsMount.classList.add('is-visible');
  } else {
    hotspotsMount.classList.remove('is-visible');
    closeHotspotPopover();
  }
}

function renderSceneHotspots(sceneIdx) {
  if (!hotspotsMount || !popoverEl) return;
  const scene = SCENES[sceneIdx];
  selectedHotspotIndex = null;
  popoverEl.classList.remove('visible');

  hotspotsMount.innerHTML = scene.hotspots
    .map(
      (hp, idx) => `
      <button type="button" class="pure-icon-hotspot" data-hp-idx="${idx}" onclick="toggleHotspotPopover(${idx}, event)" aria-label="${hp.title}">
        ${LINEAR_ICONS[hp.icon]}
        <span class="icon-tag">${hp.label}</span>
      </button>
    `
    )
    .join('');
}

function toggleHotspotPopover(hpIdx, event) {
  if (event) event.stopPropagation();
  if (!popoverEl) return;

  if (selectedHotspotIndex === hpIdx) {
    closeHotspotPopover();
    return;
  }

  selectedHotspotIndex = hpIdx;
  const scene = SCENES[activeSceneIndex];
  const hp = scene.hotspots[hpIdx];

  document.querySelectorAll('.pure-icon-hotspot').forEach((btn, idx) => {
    btn.classList.toggle('is-selected', idx === hpIdx);
  });

  document.getElementById('popover-eyebrow').textContent = hp.eyebrow;
  document.getElementById('popover-title').textContent = hp.title;
  document.getElementById('popover-desc').textContent = hp.desc;
  document.getElementById('popover-metric-label').textContent = hp.metricLabel;
  document.getElementById('popover-metric-value').textContent = hp.metricValue;
  popoverEl.classList.add('visible');
}

function closeHotspotPopover() {
  selectedHotspotIndex = null;
  if (popoverEl) popoverEl.classList.remove('visible');
  document.querySelectorAll('.pure-icon-hotspot').forEach((btn) => {
    btn.classList.remove('is-selected');
  });
}

function updateEditorialUI(index) {
  activeSceneIndex = index;
  const scene = SCENES[index];

  const eyebrowEl = document.getElementById('hero-eyebrow');
  const titleEl = document.getElementById('hero-title');
  const descEl = document.getElementById('hero-desc');
  const primaryBtn = document.getElementById('hero-primary-btn');
  const secondaryBtn = document.getElementById('hero-secondary-btn');

  if (eyebrowEl) {
    eyebrowEl.innerHTML = `<span class="eyebrow-dot"></span>${scene.eyebrow}`;
  }
  if (titleEl) titleEl.textContent = scene.title;
  if (descEl) descEl.textContent = scene.desc;
  if (primaryBtn) {
    primaryBtn.textContent = scene.primaryLabel;
    primaryBtn.setAttribute('href', scene.primaryHref);
  }
  if (secondaryBtn) {
    secondaryBtn.textContent = scene.secondaryLabel;
    secondaryBtn.setAttribute('href', scene.secondaryHref);
  }

  document.querySelectorAll('.dock-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
  });

  renderSceneHotspots(index);
}

function easeSmoothHeavyVehicle(t) {
  // Curva quintic con arranque progresivo y frenado largo ultra sutil
  return t < 0.5
    ? 16 * Math.pow(t, 5)
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function startTravelTo(targetX) {
  const distance = Math.abs(targetX - state.worldX);
  if (distance < 4) {
    state.worldX = targetX;
    state.isMoving = false;
    state.velocity = 0;
    setUnitStoppedState(true);
    return;
  }

  state.startWorldX = state.worldX;
  state.targetWorldX = targetX;
  state.moveElapsed = 0;
  const spans = Math.max(1, distance / SCENE_SPAN);
  state.moveDuration = Math.min(4.2, Math.max(2.95, 2.55 + spans * 0.45));
  state.isMoving = true;
  setUnitStoppedState(false);
}

function selectScene(index) {
  const targetIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  const currentMod = ((state.worldX % LOOP_LENGTH) + LOOP_LENGTH) % LOOP_LENGTH;
  const desiredMod = targetIndex * SCENE_SPAN;

  let forwardDelta = desiredMod - currentMod;
  if (forwardDelta < -10) {
    forwardDelta += LOOP_LENGTH;
  }

  updateEditorialUI(targetIndex);
  startTravelTo(state.worldX + forwardDelta);
}

function nextScene() {
  selectScene((activeSceneIndex + 1) % SCENES.length);
}

function prevScene() {
  const prevIdx = (activeSceneIndex - 1 + SCENES.length) % SCENES.length;
  const currentMod = ((state.worldX % LOOP_LENGTH) + LOOP_LENGTH) % LOOP_LENGTH;
  const desiredMod = prevIdx * SCENE_SPAN;
  let delta = desiredMod - currentMod;
  if (delta > 10) delta -= LOOP_LENGTH;

  updateEditorialUI(prevIdx);
  startTravelTo(state.worldX + delta);
}

function resizeCanvas() {
  const container = document.getElementById('threejs-canvas-container');
  if (!container || !canvas || !ctx) return;
  syncHeaderHeightVar();
  width = container.clientWidth;
  height = container.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function roundRect(context, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + w, y, x + w, y + h, radius);
  context.arcTo(x + w, y + h, x, y + h, radius);
  context.arcTo(x, y + h, x, y, radius);
  context.arcTo(x, y, x + w, y, radius);
  context.closePath();
}

function drawBrandHalfCircle(context, w, h) {
  const radius = Math.min(w * 0.34, h * 0.62);
  const centerX = w + radius * 0.18;
  const centerY = h * 0.46;

  context.save();
  context.beginPath();
  context.arc(centerX, centerY, radius, Math.PI * 0.55, Math.PI * 1.45);
  context.strokeStyle = 'rgba(0, 86, 184, 0.11)';
  context.lineWidth = Math.max(26, radius * 0.11);
  context.lineCap = 'butt';
  context.stroke();

  context.beginPath();
  context.arc(centerX, centerY, radius * 0.78, Math.PI * 0.6, Math.PI * 1.4);
  context.strokeStyle = 'rgba(166, 219, 255, 0.32)';
  context.lineWidth = 2;
  context.stroke();
  context.restore();
}

function drawParallaxLayers(roadY) {
  // 1. Horizonte distante en Niebla (#E6EEF8) con relieve sutil y siluetas industriales
  const farPeriod = 1100;
  const farOffset = (((state.worldX * 0.18) % farPeriod) + farPeriod) % farPeriod;

  ctx.save();
  ctx.fillStyle = 'rgba(220, 233, 248, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, roadY);
  for (let x = -farPeriod; x <= width + farPeriod; x += 275) {
    const px = x - farOffset;
    ctx.lineTo(px, roadY - 58);
    ctx.quadraticCurveTo(px + 137, roadY - 84, px + 275, roadY - 52);
  }
  ctx.lineTo(width + farPeriod, roadY);
  ctx.closePath();
  ctx.fill();

  for (let x = -farPeriod; x < width + farPeriod; x += farPeriod) {
    const bx = x - farOffset;
    ctx.fillStyle = 'rgba(206, 223, 244, 0.52)';
    roundRect(ctx, bx + 180, roadY - 96, 140, 44, 4);
    ctx.fill();
    roundRect(ctx, bx + 620, roadY - 122, 48, 70, 5);
    ctx.fill();
    roundRect(ctx, bx + 676, roadY - 104, 62, 52, 5);
    ctx.fill();
  }
  ctx.restore();

  // 2. Plano medio (0.52x): Luminarias viales y barrera metálica
  const midPeriod = 460;
  const midOffset = (((state.worldX * 0.52) % midPeriod) + midPeriod) % midPeriod;

  ctx.save();
  for (let mx = -midPeriod; mx < width + midPeriod; mx += midPeriod) {
    const px = mx - midOffset;
    ctx.fillStyle = '#C4D4E8';
    ctx.fillRect(px, roadY - 126, 3, 126);
    ctx.beginPath();
    ctx.moveTo(px + 1.5, roadY - 126);
    ctx.quadraticCurveTo(px + 10, roadY - 134, px + 28, roadY - 132);
    ctx.strokeStyle = '#9BB4D4';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    roundRect(ctx, px + 22, roadY - 134, 14, 4, 2);
    ctx.fillStyle = '#081E43';
    ctx.fill();

    const lampGrad = ctx.createLinearGradient(px + 29, roadY - 130, px + 29, roadY);
    lampGrad.addColorStop(0, 'rgba(166, 219, 255, 0.16)');
    lampGrad.addColorStop(1, 'rgba(166, 219, 255, 0)');
    ctx.fillStyle = lampGrad;
    ctx.beginPath();
    ctx.moveTo(px + 24, roadY - 130);
    ctx.lineTo(px + 34, roadY - 130);
    ctx.lineTo(px + 68, roadY);
    ctx.lineTo(px - 10, roadY);
    ctx.closePath();
    ctx.fill();
  }

  const postSpacing = 92;
  const postOffset = (((state.worldX * 0.72) % postSpacing) + postSpacing) % postSpacing;
  for (let gx = -postSpacing; gx < width + postSpacing; gx += postSpacing) {
    ctx.fillStyle = '#9EB3CE';
    ctx.fillRect(gx - postOffset, roadY - 22, 3, 22);
  }
  ctx.fillStyle = '#DCE6F3';
  ctx.fillRect(0, roadY - 21, width, 6);
  ctx.fillStyle = '#B7C9E0';
  ctx.fillRect(0, roadY - 18, width, 2);
  ctx.restore();
}

function drawMilestone(sceneIdx, screenX, roadY, t) {
  ctx.save();
  ctx.translate(screenX, roadY);

  if (sceneIdx === 0) {
    // Escena 1 (Almacén): Pórtico de salida + Centro de distribución completo DELANTE del camión
    ctx.fillStyle = '#081E43';
    ctx.fillRect(158, -184, 7, 184);
    ctx.fillRect(236, -184, 7, 184);
    roundRect(ctx, 150, -194, 101, 15, 5);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(158, -183, 85, 3);

    const pulse = 0.07 + Math.sin(t * 2.5) * 0.03;
    ctx.fillStyle = `rgba(0, 86, 184, ${pulse})`;
    ctx.fillRect(165, -179, 71, 179);

    ctx.save();
    ctx.translate(252, 0);

    ctx.fillStyle = '#CEDDF0';
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(310, 0);
    ctx.lineTo(294, -22);
    ctx.lineTo(0, -22);
    ctx.closePath();
    ctx.fill();

    const wallGrad = ctx.createLinearGradient(0, -192, 0, -20);
    wallGrad.addColorStop(0, '#E2EEFB');
    wallGrad.addColorStop(1, '#C5DAF3');
    roundRect(ctx, 4, -192, 286, 172, 8);
    ctx.fillStyle = wallGrad;
    ctx.fill();
    ctx.strokeStyle = '#97B7DE';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(70, 93, 120, 0.22)';
    ctx.lineWidth = 1;
    for (let vx = 26; vx <= 270; vx += 24) {
      ctx.beginPath();
      ctx.moveTo(vx, -172);
      ctx.lineTo(vx, -22);
      ctx.stroke();
    }

    roundRect(ctx, -2, -200, 298, 20, 5);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(0, -184, 294, 5);

    roundRect(ctx, 18, -166, 112, 20, 4);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 9.5px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALMACÉN LOGÍSTICO', 74, -153);

    for (let i = 0; i < 3; i++) {
      const bx = 24 + i * 86;
      roundRect(ctx, bx - 3, -126, 68, 106, 5);
      ctx.fillStyle = '#6E8EB5';
      ctx.fill();

      roundRect(ctx, bx, -122, 62, 102, 3);
      const doorGrad = ctx.createLinearGradient(0, -122, 0, -20);
      doorGrad.addColorStop(0, '#A9C7EA');
      doorGrad.addColorStop(1, '#8BB1DE');
      ctx.fillStyle = doorGrad;
      ctx.fill();

      for (let l = -112; l < -24; l += 9) {
        ctx.beginPath();
        ctx.moveTo(bx + 3, l);
        ctx.lineTo(bx + 59, l);
        ctx.strokeStyle = 'rgba(8, 30, 67, 0.22)';
        ctx.stroke();
      }

      ctx.fillStyle = '#081E43';
      ctx.fillRect(bx - 5, -36, 4, 16);
      ctx.fillRect(bx + 63, -36, 4, 16);
    }

    ctx.restore();
  } else if (sceneIdx === 1) {
    // Escena 2: Anti-Robo (vehículo utilitario y asaltante despejados delante de la unidad)
    ctx.save();
    ctx.translate(285, 0);

    ctx.fillStyle = 'rgba(8, 30, 67, 0.16)';
    roundRect(ctx, -64, -4, 128, 8, 4);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-58, -14);
    ctx.lineTo(-58, -40);
    ctx.lineTo(-40, -44);
    ctx.lineTo(-22, -64);
    ctx.lineTo(28, -64);
    ctx.lineTo(46, -42);
    ctx.lineTo(58, -38);
    ctx.lineTo(58, -14);
    ctx.closePath();
    ctx.fillStyle = '#102A50';
    ctx.fill();
    ctx.strokeStyle = '#081E43';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-18, -59);
    ctx.lineTo(24, -59);
    ctx.lineTo(38, -43);
    ctx.lineTo(-32, -43);
    ctx.closePath();
    ctx.fillStyle = '#465D78';
    ctx.fill();

    [-36, 36].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -12, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#081E43';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, -12, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#DCE5F0';
      ctx.fill();
    });

    const hazardAlpha = 0.25 + Math.abs(Math.sin(t * 5)) * 0.65;
    ctx.fillStyle = `rgba(0, 86, 184, ${hazardAlpha})`;
    ctx.beginPath();
    ctx.arc(-55, -30, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(-92, 0);
    ctx.fillStyle = 'rgba(8, 30, 67, 0.14)';
    roundRect(ctx, -10, -3, 20, 6, 3);
    ctx.fill();

    ctx.strokeStyle = '#081E43';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(-2, -22);
    ctx.lineTo(4, 0);
    ctx.stroke();

    roundRect(ctx, -6, -44, 12, 23, 5);
    ctx.fillStyle = '#081E43';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-4, -39);
    ctx.lineTo(-20, -35);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -51, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = '#102A50';
    ctx.fill();
    ctx.restore();
  } else if (sceneIdx === 2) {
    // Escena 3: Seguridad Vial IA (percance previo adelante entre otra unidad similar y un auto compacto)
    ctx.save();
    ctx.translate(225, 0);

    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.lineTo(-33, -15);
    ctx.lineTo(-24, 0);
    ctx.closePath();
    ctx.fillStyle = '#0056B8';
    ctx.fill();

    ctx.fillStyle = 'rgba(8, 30, 67, 0.14)';
    roundRect(ctx, -10, -4, 185, 8, 4);
    ctx.fill();

    ctx.save();
    ctx.translate(45, 0);
    roundRect(ctx, -48, -68, 66, 48, 4);
    ctx.fillStyle = '#DCE5F0';
    ctx.fill();
    ctx.strokeStyle = '#9EB2CA';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#465D78';
    ctx.fillRect(-46, -20, 96, 6);

    ctx.save();
    ctx.translate(22, -20);
    ctx.rotate(0.05);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -42);
    ctx.quadraticCurveTo(16, -42, 24, -27);
    ctx.lineTo(36, -22);
    ctx.lineTo(36, 0);
    ctx.closePath();
    ctx.fillStyle = '#465D78';
    ctx.fill();
    ctx.restore();

    [-32, 8, 46].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -9, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#081E43';
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.translate(132, 0);
    ctx.rotate(-0.04);

    ctx.beginPath();
    ctx.moveTo(-34, -10);
    ctx.lineTo(-32, -26);
    ctx.lineTo(-18, -28);
    ctx.lineTo(-8, -42);
    ctx.lineTo(16, -42);
    ctx.lineTo(28, -27);
    ctx.lineTo(36, -24);
    ctx.lineTo(36, -10);
    ctx.closePath();
    ctx.fillStyle = '#BFD2E8';
    ctx.fill();
    ctx.strokeStyle = '#465D78';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-32, -26);
    ctx.lineTo(-20, -35);
    ctx.strokeStyle = '#102A50';
    ctx.lineWidth = 2;
    ctx.stroke();

    [-21, 21].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -9, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#081E43';
      ctx.fill();
    });

    const warnAlpha = 0.25 + Math.abs(Math.sin(t * 5.5)) * 0.7;
    ctx.fillStyle = `rgba(0, 86, 184, ${warnAlpha})`;
    ctx.beginPath();
    ctx.arc(-32, -22, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const scanPulse = 0.08 + Math.sin(t * 3) * 0.04;
    ctx.fillStyle = `rgba(0, 86, 184, ${scanPulse})`;
    ctx.beginPath();
    ctx.moveTo(-90, -52);
    ctx.lineTo(-22, -62);
    ctx.lineTo(-22, -16);
    ctx.lineTo(-90, -36);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  } else if (sceneIdx === 3) {
    // Escena 4: Combustible
    ctx.save();
    ctx.translate(210, 0);

    roundRect(ctx, -88, -162, 176, 20, 6);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(-88, -146, 176, 4);

    ctx.fillStyle = '#CBD8EA';
    ctx.fillRect(-68, -142, 8, 142);
    ctx.fillRect(60, -142, 8, 142);

    roundRect(ctx, -24, -88, 48, 88, 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#BFD2E8';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    roundRect(ctx, -15, -76, 30, 22, 4);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.restore();
  } else if (sceneIdx === 4) {
    // Escena 5: Torre ANIA
    ctx.save();
    ctx.translate(245, 0);

    roundRect(ctx, -82, -198, 164, 198, 12);
    const aniaGrad = ctx.createLinearGradient(0, -198, 0, 0);
    aniaGrad.addColorStop(0, '#003C82');
    aniaGrad.addColorStop(1, '#081E43');
    ctx.fillStyle = aniaGrad;
    ctx.fill();

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        roundRect(ctx, -58 + col * 42, -168 + row * 34, 30, 18, 4);
        ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(166, 219, 255, 0.36)' : 'rgba(255, 255, 255, 0.14)';
        ctx.fill();
      }
    }

    roundRect(ctx, -38, -220, 76, 22, 11);
    ctx.fillStyle = '#0056B8';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ANIA', 0, -205);
    ctx.restore();
  }

  ctx.restore();
}

function drawRoadsideMarkers(roadY) {
  const markerPeriod = 405;
  const markerOffset = ((state.worldX % markerPeriod) + markerPeriod) % markerPeriod;
  for (let mx = -markerPeriod; mx < width + markerPeriod; mx += markerPeriod) {
    const px = mx - markerOffset;
    ctx.fillStyle = '#CBD8EA';
    ctx.fillRect(px, roadY - 38, 2.5, 38);
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(px - 2, roadY - 38, 6.5, 9);
  }
}

function drawMotumTruck(truckX, baseTruckY, wheelAngle, cabinPitch) {
  ctx.save();
  ctx.translate(truckX, baseTruckY);

  // Si ya cargaron las imágenes reales del tractocamión y la llanta
  if (truckAssets.bodyLoaded) {
    const natW = truckAssets.bodyImg.naturalWidth || 2816;
    const natH = truckAssets.bodyImg.naturalHeight || 978;
    const drawW = width < 960 ? 365 : 520;
    const drawH = drawW * (natH / natW);
    const leftX = -drawW * 0.52;
    const topY = -drawH * 0.905;

    // Sombra de contacto doble bajo toda la unidad
    ctx.fillStyle = 'rgba(8, 30, 67, 0.14)';
    roundRect(ctx, leftX + 10, -6, drawW - 18, 12, 6);
    ctx.fill();

    ctx.fillStyle = 'rgba(8, 30, 67, 0.32)';
    roundRect(ctx, leftX + 22, -3, drawW - 42, 6, 3);
    ctx.fill();

    // Haz volumétrico LED delantero
    const frontX = leftX + drawW * 0.985;
    const frontY = topY + drawH * 0.72;
    const beamGrad = ctx.createLinearGradient(frontX, frontY, frontX + 125, frontY + 12);
    beamGrad.addColorStop(0, 'rgba(0, 86, 184, 0.22)');
    beamGrad.addColorStop(0.55, 'rgba(166, 219, 255, 0.10)');
    beamGrad.addColorStop(1, 'rgba(0, 86, 184, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(frontX, frontY - 8);
    ctx.lineTo(frontX + 125, frontY - 34);
    ctx.lineTo(frontX + 125, frontY + 34);
    ctx.lineTo(frontX, frontY + 10);
    ctx.closePath();
    ctx.fill();

    // Carrocería real con cabeceo físico sutil
    ctx.save();
    ctx.rotate(cabinPitch);
    ctx.drawImage(truckAssets.bodyImg, leftX, topY, drawW, drawH);
    ctx.restore();

    // 5 llantas reales rotando independientemente en sus ejes exactos
    TRUCK_AXLES_UV.forEach((axle) => {
      const wx = leftX + drawW * axle.u;
      const wy = topY + drawH * axle.v;
      const radius = drawH * axle.r;

      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(wheelAngle);

      if (truckAssets.wheelLoaded) {
        ctx.drawImage(truckAssets.wheelImg, -radius, -radius, radius * 2, radius * 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#081E43';
        ctx.fill();
      }
      ctx.restore();
    });

    ctx.restore();
    return;
  }

  // Respaldo vectorial mientras cargan las imágenes
  ctx.fillStyle = 'rgba(8, 30, 67, 0.18)';
  roundRect(ctx, -148, -6, 286, 10, 5);
  ctx.fill();

  ctx.save();
  ctx.rotate(cabinPitch);

  const beamGrad = ctx.createLinearGradient(132, -36, 245, -24);
  beamGrad.addColorStop(0, 'rgba(0, 86, 184, 0.20)');
  beamGrad.addColorStop(1, 'rgba(0, 86, 184, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(132, -42);
  ctx.lineTo(245, -70);
  ctx.lineTo(245, -4);
  ctx.lineTo(132, -22);
  ctx.closePath();
  ctx.fill();

  roundRect(ctx, -140, -104, 186, 80, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#C7D6EA';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(199, 214, 234, 0.55)';
  ctx.lineWidth = 1;
  for (let px = -112; px <= 20; px += 26) {
    ctx.beginPath();
    ctx.moveTo(px, -100);
    ctx.lineTo(px, -28);
    ctx.stroke();
  }

  ctx.fillStyle = '#081E43';
  ctx.fillRect(-136, -24, 264, 9);

  roundRect(ctx, 12, -25, 36, 13, 4);
  ctx.fillStyle = '#465D78';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(54, -24);
  ctx.lineTo(54, -96);
  ctx.quadraticCurveTo(84, -96, 100, -69);
  ctx.lineTo(128, -58);
  ctx.quadraticCurveTo(135, -55, 135, -42);
  ctx.lineTo(135, -24);
  ctx.closePath();
  ctx.fillStyle = '#0056B8';
  ctx.fill();
  ctx.strokeStyle = '#081E43';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(82, -84);
  ctx.quadraticCurveTo(93, -82, 100, -67);
  ctx.lineTo(122, -57);
  ctx.lineTo(82, -57);
  ctx.closePath();
  ctx.fillStyle = '#081E43';
  ctx.fill();

  ctx.fillStyle = '#081E43';
  roundRect(ctx, 64, -101, 16, 5, 2.5);
  ctx.fill();

  ctx.restore();

  const wheels = [-110, -76, 22, 108];
  wheels.forEach((wx) => {
    ctx.save();
    ctx.translate(wx, -13);
    ctx.rotate(wheelAngle);
    ctx.beginPath();
    ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#F2F6FB';
    ctx.fill();
    ctx.strokeStyle = '#0056B8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(4, 0);
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 4);
    ctx.stroke();
    ctx.restore();
  });

  ctx.restore();
}

function updateHotspotsScreenPositions(truckX, baseTruckY) {
  if (!hotspotsMount) return;
  const scene = SCENES[activeSceneIndex];
  if (!scene) return;

  const buttons = hotspotsMount.querySelectorAll('.pure-icon-hotspot');
  buttons.forEach((btn, idx) => {
    const hp = scene.hotspots[idx];
    if (!hp) return;
    btn.style.left = `${(truckX + hp.offsetX).toFixed(1)}px`;
    btn.style.top = `${(baseTruckY + hp.offsetY).toFixed(1)}px`;
  });
}

function animate(now) {
  const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
  lastTimestamp = now;
  state.time += dt;

  if (state.isMoving) {
    const prevX = state.worldX;
    const prevVel = state.velocity;

    state.moveElapsed += dt;
    const progress = Math.min(state.moveElapsed / state.moveDuration, 1);
    const eased = easeSmoothHeavyVehicle(progress);

    state.worldX = state.startWorldX + (state.targetWorldX - state.startWorldX) * eased;
    const deltaX = state.worldX - prevX;
    state.velocity = deltaX / Math.max(dt, 0.001);
    state.wheelAngle += deltaX * 0.068;

    const accel = (state.velocity - prevVel) / Math.max(dt, 0.001);
    const targetPitch = Math.max(-0.006, Math.min(0.006, -accel * 0.000005));
    state.cabinPitch += (targetPitch - state.cabinPitch) * Math.min(dt * 5, 1);

    if (progress >= 0.96) {
      setUnitStoppedState(true);
    } else {
      setUnitStoppedState(false);
    }

    if (progress >= 1) {
      state.worldX = state.targetWorldX;
      state.isMoving = false;
      state.velocity = 0;
      setUnitStoppedState(true);
    }
  } else {
    state.velocity = 0;
    state.cabinPitch += (0 - state.cabinPitch) * Math.min(dt * 7, 1);
    setUnitStoppedState(true);
  }

  const cyclePos = ((state.worldX % LOOP_LENGTH) + LOOP_LENGTH) % LOOP_LENGTH;

  ctx.clearRect(0, 0, width, height);

  const skyGrad = ctx.createLinearGradient(width, 0, 0, height);
  skyGrad.addColorStop(0, 'rgba(168, 213, 255, 0.42)');
  skyGrad.addColorStop(0.55, '#F2F6FB');
  skyGrad.addColorStop(1, '#FFFFFF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  drawBrandHalfCircle(ctx, width, height);

  const roadY = Math.min(height - 94, Math.max(height * 0.77, 420));
  const truckScreenX = width < 960 ? width * 0.44 : Math.max(width * 0.47, 520);

  const movingFactor = Math.min(Math.abs(state.velocity) / 480, 1);
  const bounce = Math.sin(state.wheelAngle * 2) * 0.7 * movingFactor;
  const baseTruckY = roadY + 6 + bounce;

  drawParallaxLayers(roadY);

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    for (let i = 0; i < SCENES.length; i++) {
      const milestoneWorldX = i * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
      const relX = milestoneWorldX - cyclePos;
      const screenX = truckScreenX + relX;

      if (screenX > -420 && screenX < width + 420) {
        drawMilestone(i, screenX, roadY, state.time);
      }
    }
  }

  ctx.fillStyle = '#D5E1F0';
  ctx.fillRect(0, roadY, width, 6);

  ctx.fillStyle = '#081E43';
  ctx.fillRect(0, roadY + 6, width, height - roadY);

  const dashPeriod = 88;
  const dashOffset = ((state.worldX % dashPeriod) + dashPeriod) % dashPeriod;
  ctx.fillStyle = '#A6DBFF';
  for (let dx = -dashPeriod; dx < width + dashPeriod; dx += dashPeriod) {
    roundRect(ctx, dx - dashOffset, roadY + 32, 34, 4, 2);
    ctx.fill();
  }

  drawMotumTruck(truckScreenX, baseTruckY, state.wheelAngle, state.cabinPitch);
  updateHotspotsScreenPositions(truckScreenX, baseTruckY);

  requestAnimationFrame(animate);
}

function initHomeScene() {
  canvas = document.getElementById('motum-linear-canvas');
  hotspotsMount = document.getElementById('hotspot-buttons-mount');
  popoverEl = document.getElementById('hotspot-popover');

  if (!canvas) return;
  ctx = canvas.getContext('2d');
  preloadTruckAssets();

  // Exposición global para los botones del dock e íconos interactivos
  window.selectScene = selectScene;
  window.nextScene = nextScene;
  window.prevScene = prevScene;
  window.toggleHotspotPopover = toggleHotspotPopover;
  window.closeHotspotPopover = closeHotspotPopover;

  canvas.addEventListener('click', () => {
    if (selectedHotspotIndex !== null) {
      closeHotspotPopover();
    }
  });

  // Observa cambios de altura del encabezado (modo estándar vs compacto en scroll)
  const headerEl = document.getElementById('global-header') || document.querySelector('header');
  if (headerEl && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(headerEl);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  updateEditorialUI(0);
  startTravelTo(0);

  lastTimestamp = performance.now();
  requestAnimationFrame(animate);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHomeScene);
} else {
  initHomeScene();
}