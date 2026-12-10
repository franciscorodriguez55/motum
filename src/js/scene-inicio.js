/**
 * MOTUM - Escenario Lineal 2D Interactivo (Inicio)
 * Recorrido controlado por tramos con bucle continuo, íconos lineales 1.5px
 * y fotografía real del tractocamión con rotación independiente en los 5 ejes.
 */

/* ==========================================================================
   1. ICONOGRAFÍA LINEAL PURA 1.5px (RETÍCULA 24x24, SIN CÍRCULOS)
   ========================================================================== */
const LINEAR_ICONS = {
  radar:
    '<svg viewBox="0 0 24 24"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48 -.01a6 6 0 0 1 0 -8.49m11.31 -2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0 -14.14"/></svg>',
  satellite:
    '<svg viewBox="0 0 24 24"><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4Z"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>',
  video:
    '<svg viewBox="0 0 24 24"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
  smartphone:
    '<svg viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  door:
    '<svg viewBox="0 0 24 24"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>',
  pin:
    '<svg viewBox="0 0 24 24"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
  eye:
    '<svg viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  cloud:
    '<svg viewBox="0 0 24 24"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>',
  award:
    '<svg viewBox="0 0 24 24"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>',
  fuel:
    '<svg viewBox="0 0 24 24"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>',
  cpu:
    '<svg viewBox="0 0 24 24"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
  gauge:
    '<svg viewBox="0 0 24 24"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  checkFile:
    '<svg viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>',
  sparkles:
    '<svg viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
  trending:
    '<svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  refresh:
    '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>'
};

/* ==========================================================================
   2. DATOS DE LAS 5 ESCENAS Y SUS 4 ÍCONOS INTERACTIVOS
   ========================================================================== */
const SCENES = [
  {
    eyebrow: '+30,000 dispositivos conectados en México',
    title: 'Tu flota más segura, protegida y controlada',
    desc: 'Motum es el ecosistema más completo para el rastreo satelital y monitoreo de unidades pesadas, vehículos y carga desde que salen de tu almacén y regresan a patio.',
    primaryLabel: 'Configurar mi flota',
    primaryHref: 'cotizador.html',
    secondaryLabel: 'Ver soluciones',
    secondaryAction: 'next',
    hotspots: [
      {
        icon: 'radar',
        label: 'Rastreo vivo',
        offsetX: -165,
        offsetY: -222,
        eyebrow: 'TELEMETRÍA CONTINUA',
        title: 'Ubicación satelital segundo a segundo',
        desc: 'Trazabilidad precisa desde la salida de andén, tránsito en carretera y arribo de regreso a patio.',
        metricLabel: 'Frecuencia de reporte',
        metricValue: 'Cada 15 seg'
      },
      {
        icon: 'satellite',
        label: 'Telemática 4G',
        offsetX: -55,
        offsetY: -222,
        eyebrow: 'DOBLE CONECTIVIDAD',
        title: 'Respaldo satelital y red celular 4G',
        desc: 'Transmisión ininterrumpida incluso en tramos carreteros sin cobertura celular tradicional.',
        metricLabel: 'Disponibilidad enlace',
        metricValue: '99.9%'
      },
      {
        icon: 'video',
        label: 'Video con IA',
        offsetX: 55,
        offsetY: -222,
        eyebrow: 'AUDITORÍA VISUAL',
        title: 'Verificación de carga y maniobras',
        desc: 'Evidencia visual en tiempo real al salir del almacén y durante entregas en puntos críticos.',
        metricLabel: 'Resolución en nube',
        metricValue: '1080p HD'
      },
      {
        icon: 'smartphone',
        label: 'Apps móviles',
        offsetX: 165,
        offsetY: -222,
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
        offsetX: -165,
        offsetY: -222,
        eyebrow: 'ESCUDO RF AUTÓNOMO',
        title: 'Detección activa de inhibidores',
        desc: 'Identifica bloqueadores de señal GPS/celular y ejecuta protocolos locales de inmovilización preventiva.',
        metricLabel: 'Tiempo de detección',
        metricValue: '< 3 seg'
      },
      {
        icon: 'door',
        label: 'Sensores caja',
        offsetX: -55,
        offsetY: -222,
        eyebrow: 'SEGURIDAD DE CARGA',
        title: 'Apertura de puertas y desenganche',
        desc: 'Alerta inmediata ante apertura de remolque o desenganche de quinta rueda fuera de geocerca autorizada.',
        metricLabel: 'Cobertura remolque',
        metricValue: '100% sellado'
      },
      {
        icon: 'lock',
        label: 'Paro seguro',
        offsetX: 55,
        offsetY: -222,
        eyebrow: 'REACCIÓN CONTROLADA',
        title: 'Paro de motor gradual y seguro',
        desc: 'Desaceleración progresiva activada desde centro de monitoreo sin comprometer la integridad vial.',
        metricLabel: 'Tasa de recuperación',
        metricValue: '98.6%'
      },
      {
        icon: 'pin',
        label: 'Geocercas',
        offsetX: 165,
        offsetY: -222,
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
        offsetX: -165,
        offsetY: -222,
        eyebrow: 'SENSOR EN CABINA',
        title: 'Detección de fatiga y distracción',
        desc: 'Reconoce microsueños, bostezos o uso de celular en tiempo real con alerta sonora inmediata al operador.',
        metricLabel: 'Reducción de siniestros',
        metricValue: '-45%'
      },
      {
        icon: 'alert',
        label: 'Colisión ADAS',
        offsetX: -55,
        offsetY: -222,
        eyebrow: 'VISIÓN FRONTAL',
        title: 'Alerta de colisión y cambio de carril',
        desc: 'Calcula distancia de seguimiento y advierte riesgo de impacto frontal o salida involuntaria de carril.',
        metricLabel: 'Anticipación de riesgo',
        metricValue: '2.7 seg'
      },
      {
        icon: 'cloud',
        label: 'Evidencia nube',
        offsetX: 55,
        offsetY: -222,
        eyebrow: 'RESPALDO AUTOMÁTICO',
        title: 'Clips HD en nube ante eventos',
        desc: 'Sube automáticamente 10 segundos previos y posteriores a cada evento crítico para análisis y deslinde.',
        metricLabel: 'Retención segura',
        metricValue: 'Nube cifrada'
      },
      {
        icon: 'award',
        label: 'Coaching',
        offsetX: 165,
        offsetY: -222,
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
        offsetX: -165,
        offsetY: -222,
        eyebrow: 'SENSOR CAPACITIVO',
        title: 'Detección de ordeña y extracciones',
        desc: 'Medición milimétrica del nivel de diésel con alerta inmediata ante descensos anormales en ruta o parada.',
        metricLabel: 'Ahorro en consumo',
        metricValue: '-12%'
      },
      {
        icon: 'cpu',
        label: 'CAN Bus',
        offsetX: -55,
        offsetY: -222,
        eyebrow: 'DIAGNÓSTICO ECU',
        title: 'Lectura directa de computadora',
        desc: 'Obtiene consumo acumulado, RPM, temperatura de motor, odómetro real y códigos de falla activos.',
        metricLabel: 'Exactitud de lectura',
        metricValue: '99.2%'
      },
      {
        icon: 'gauge',
        label: 'Ralentí',
        offsetX: 55,
        offsetY: -222,
        eyebrow: 'EFICIENCIA OPERATIVA',
        title: 'Control de ralentí y revoluciones',
        desc: 'Cuantifica los litros desperdiciados con motor encendido sin desplazamiento para corregir operación.',
        metricLabel: 'Reducción de ralentí',
        metricValue: '-28%'
      },
      {
        icon: 'checkFile',
        label: 'Conciliación',
        offsetX: 165,
        offsetY: -222,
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
        offsetX: -165,
        offsetY: -222,
        eyebrow: 'INTELIGENCIA PREDICTIVA',
        title: 'Correlación operativa en tiempo real',
        desc: 'Cruza telemetría, video, clima y tráfico para anticipar riesgos antes de que impacten la entrega.',
        metricLabel: 'Variables analizadas',
        metricValue: '+120 / seg'
      },
      {
        icon: 'layers',
        label: 'Priorización',
        offsetX: -55,
        offsetY: -222,
        eyebrow: 'TORRE DE CONTROL',
        title: 'Filtrado inteligente de alertas',
        desc: 'Elimina el ruido operativo y escala únicamente eventos críticos con acción recomendada.',
        metricLabel: 'Reducción de ruido',
        metricValue: '-74% alertas'
      },
      {
        icon: 'trending',
        label: 'Rentabilidad',
        offsetX: 55,
        offsetY: -222,
        eyebrow: 'KPIs EJECUTIVOS',
        title: 'Optimización de costo por kilómetro',
        desc: 'Detecta patrones de ahorro en combustible, mantenimiento preventivo y cumplimiento de ventana.',
        metricLabel: 'Cumplimiento puntual',
        metricValue: '98.4%'
      },
      {
        icon: 'refresh',
        label: 'Ciclo patio',
        offsetX: 165,
        offsetY: -222,
        eyebrow: 'CIERRE DE RUTA',
        title: 'Retorno seguro de vuelta al almacén',
        desc: 'Cierra la bitácora integral del viaje al reingresar a patio y deja la unidad lista para su siguiente salida.',
        metricLabel: 'Trazabilidad total',
        metricValue: 'Origen a patio'
      }
    ]
  }
];

/* ==========================================================================
   3. ESTADO Y CONTROLES DEL CORREDOR LINEAL 2D
   ========================================================================== */
let activeSceneIndex = 0;
let selectedHotspotIndex = null;
let isUnitStopped = false;

const SCENE_SPAN = 2600;
const LOOP_LENGTH = SCENE_SPAN * SCENES.length;

const state = {
  worldX: 0,
  startWorldX: 0,
  targetWorldX: 0,
  moveElapsed: 0,
  moveDuration: 2.6,
  isMoving: false,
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
let lastTimestamp = performance.now();

/* Recursos fotográficos del tractocamión, llanta independiente, SUV y escenarios (en public/imagenes/) */
const TRUCK_ASSET_PATHS = {
  body: 'imagenes/camion-motum.png',
  wheel: 'imagenes/llanta-motum.png',
  roadBg: 'imagenes/fondo-carretera.png',
  warehouse: 'imagenes/almacen-motum.png',
  suv: 'imagenes/suv-interceptor.png'
};

const truckAssets = {
  bodyImg: new Image(),
  wheelImg: new Image(),
  roadBgImg: new Image(),
  warehouseImg: new Image(),
  suvImg: new Image(),
  bodyLoaded: false,
  wheelLoaded: false,
  roadBgLoaded: false,
  warehouseLoaded: false,
  suvLoaded: false
};

/* Coordenadas normalizadas (u, v) de los 5 ejes en camion-motum.png (2816 x 978) */
const TRUCK_AXLES_UV = [
  { u: 0.119, v: 0.801, r: 0.103 }, // Eje trasero 2 remolque
  { u: 0.197, v: 0.801, r: 0.103 }, // Eje trasero 1 remolque
  { u: 0.631, v: 0.801, r: 0.103 }, // Eje tándem trasero tracto
  { u: 0.708, v: 0.801, r: 0.103 }, // Eje tándem delantero tracto
  { u: 0.931, v: 0.801, r: 0.103 }  // Eje direccional delantero
];

function preloadTruckAssets() {
  truckAssets.bodyImg.onload = () => {
    truckAssets.bodyLoaded = true;
  };
  truckAssets.wheelImg.onload = () => {
    truckAssets.wheelLoaded = true;
  };
  truckAssets.roadBgImg.onload = () => {
    truckAssets.roadBgLoaded = true;
  };
  truckAssets.warehouseImg.onload = () => {
    truckAssets.warehouseLoaded = true;
  };
  truckAssets.suvImg.onload = () => {
    truckAssets.suvLoaded = true;
  };

  truckAssets.bodyImg.src = TRUCK_ASSET_PATHS.body;
  truckAssets.wheelImg.src = TRUCK_ASSET_PATHS.wheel;
  truckAssets.roadBgImg.src = TRUCK_ASSET_PATHS.roadBg;
  truckAssets.warehouseImg.src = TRUCK_ASSET_PATHS.warehouse;
  truckAssets.suvImg.src = TRUCK_ASSET_PATHS.suv;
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
  const scene = SCENES[sceneIdx];
  selectedHotspotIndex = null;
  if (popoverEl) popoverEl.classList.remove('visible');
  if (!hotspotsMount) return;

  hotspotsMount.innerHTML = scene.hotspots
    .map(
      (hp, idx) =>
        `<button type="button" class="pure-icon-hotspot" data-hp-idx="${idx}" onclick="toggleHotspotPopover(${idx}, event)" aria-label="${hp.title}">${LINEAR_ICONS[hp.icon]}<span class="icon-tag">${hp.label}</span></button>`
    )
    .join('');
}

function toggleHotspotPopover(hpIdx, event) {
  if (event) event.stopPropagation();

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

  const eyebrowEl = document.getElementById('popover-eyebrow');
  const titleEl = document.getElementById('popover-title');
  const descEl = document.getElementById('popover-desc');
  const metricLabelEl = document.getElementById('popover-metric-label');
  const metricValueEl = document.getElementById('popover-metric-value');

  if (eyebrowEl) eyebrowEl.textContent = hp.eyebrow;
  if (titleEl) titleEl.textContent = hp.title;
  if (descEl) descEl.textContent = hp.desc;
  if (metricLabelEl) metricLabelEl.textContent = hp.metricLabel;
  if (metricValueEl) metricValueEl.textContent = hp.metricValue;
  if (popoverEl) popoverEl.classList.add('visible');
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
    eyebrowEl.innerHTML = `<span style="width:7px; height:7px; border-radius:50%; background:#0056B8; display:inline-block;"></span>${scene.eyebrow}`;
  }
  if (titleEl) titleEl.textContent = scene.title;
  if (descEl) descEl.textContent = scene.desc;
  if (primaryBtn) {
    primaryBtn.textContent = scene.primaryLabel;
    primaryBtn.setAttribute('href', scene.primaryHref);
  }
  if (secondaryBtn) {
    secondaryBtn.textContent = scene.secondaryLabel;
    if (scene.secondaryAction === 'next') {
      secondaryBtn.setAttribute('href', '#soluciones-home');
      secondaryBtn.onclick = (e) => {
        e.preventDefault();
        nextScene();
      };
    } else {
      secondaryBtn.setAttribute('href', scene.secondaryHref);
      secondaryBtn.onclick = null;
    }
  }

  document.querySelectorAll('.dock-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
  });

  renderSceneHotspots(index);
}

function easeSmoothHeavyVehicle(t) {
  return t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2;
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
  width = container.clientWidth;
  height = container.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/* ==========================================================================
   4. DIBUJO VECTORIAL Y COMPOSICIÓN DE ALTA PRECISIÓN (BRAND BOARD MOTUM)
   ========================================================================== */
function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

let cachedAsphaltPattern = null;
function getAsphaltPattern() {
  if (cachedAsphaltPattern) return cachedAsphaltPattern;
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 160;
  pCanvas.height = 160;
  const pctx = pCanvas.getContext('2d');
  pctx.fillStyle = '#142033';
  pctx.fillRect(0, 0, 160, 160);
  for (let i = 0; i < 1900; i++) {
    const x = (i * 73) % 160;
    const y = (i * 137) % 160;
    pctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(5,12,24,0.22)';
    pctx.fillRect(x, y, 1.5, 1.5);
  }
  cachedAsphaltPattern = ctx.createPattern(pCanvas, 'repeat');
  return cachedAsphaltPattern;
}

function drawRealisticCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const puffs = [
    { dx: -52, dy: 8, r: 26 },
    { dx: -24, dy: -4, r: 36 },
    { dx: 12, dy: -10, r: 42 },
    { dx: 48, dy: -1, r: 33 },
    { dx: 76, dy: 10, r: 24 }
  ];
  puffs.forEach((p) => {
    const g = ctx.createRadialGradient(p.dx, p.dy + 6, 4, p.dx, p.dy + 6, p.r * 1.15);
    g.addColorStop(0, 'rgba(182, 204, 230, 0.34)');
    g.addColorStop(1, 'rgba(182, 204, 230, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.dx, p.dy + 6, p.r * 1.15, 0, Math.PI * 2);
    ctx.fill();
  });
  puffs.forEach((p) => {
    const g = ctx.createRadialGradient(p.dx - 4, p.dy - 6, 3, p.dx, p.dy, p.r);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
    g.addColorStop(0.65, 'rgba(248, 251, 255, 0.45)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.dx, p.dy, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawOrganicTree(x, y, scale, tint) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(72, 88, 108, 0.55)';
  ctx.fillRect(-1.5, -10, 3, 10);
  const clusters = [
    { dx: -6, dy: -13, r: 7.5 },
    { dx: 6, dy: -12, r: 7 },
    { dx: 0, dy: -19, r: 8.5 },
    { dx: -3, dy: -24, r: 6 }
  ];
  ctx.fillStyle = tint;
  clusters.forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.dx, c.dy, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawRoadsideProps(roadY) {
  const propPeriod = 560;
  const propOffset = (((state.worldX * 1.0) % propPeriod) + propPeriod) % propPeriod;
  ctx.save();
  for (let mx = -propPeriod; mx < width + propPeriod; mx += propPeriod) {
    const px = mx - propOffset;

    ctx.fillStyle = '#8FA7C4';
    ctx.fillRect(px, roadY - 138, 3.2, 138);
    ctx.beginPath();
    ctx.moveTo(px + 1.5, roadY - 138);
    ctx.quadraticCurveTo(px + 12, roadY - 147, px + 34, roadY - 144);
    ctx.strokeStyle = '#6E88A8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    roundRect(ctx, px + 24, roadY - 146, 17, 4.8, 2.2);
    ctx.fillStyle = '#081E43';
    ctx.fill();

    const lampGlow = ctx.createLinearGradient(px + 32, roadY - 141, px + 32, roadY);
    lampGlow.addColorStop(0, 'rgba(166, 219, 255, 0.20)');
    lampGlow.addColorStop(1, 'rgba(166, 219, 255, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.moveTo(px + 25, roadY - 141);
    ctx.lineTo(px + 39, roadY - 141);
    ctx.lineTo(px + 68, roadY);
    ctx.lineTo(px - 4, roadY);
    ctx.closePath();
    ctx.fill();

    const kmX = px + 265;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(kmX - 4, roadY - 30, 8, 30);
    ctx.strokeStyle = '#8EA6C4';
    ctx.lineWidth = 1;
    ctx.strokeRect(kmX - 4, roadY - 30, 8, 30);
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(kmX - 4, roadY - 30, 8, 8);
  }
  ctx.restore();
}

function drawMirroredPhotoStrip(img, drawW, drawH, speedFactor, clipTopRatio, clipBottomRatio, featherPx) {
  const pairW = drawW * 2;
  const scrollOffset = (((state.worldX * speedFactor) % pairW) + pairW) % pairW;
  const startIdx = Math.floor((scrollOffset - drawW) / drawW);
  const endIdx = Math.ceil((scrollOffset + width + drawW) / drawW);

  const topY = Math.max(0, height * clipTopRatio - featherPx);
  const bottomY = height * clipBottomRatio;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, topY, width, bottomY - topY);
  ctx.clip();

  for (let idx = startIdx; idx <= endIdx; idx++) {
    const screenX = idx * drawW - scrollOffset;
    const isMirrored = Math.abs(idx) % 2 === 1;

    ctx.save();
    if (isMirrored) {
      ctx.translate(screenX + drawW, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, drawW, drawH);
    } else {
      ctx.drawImage(img, screenX, 0, drawW, drawH);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawParallaxLayers(roadY) {
  if (truckAssets.roadBgLoaded && truckAssets.roadBgImg.naturalWidth > 0) {
    const img = truckAssets.roadBgImg;
    const drawH = height;
    const drawW = Math.max(width, drawH * (img.naturalWidth / img.naturalHeight));
    const guardrailRatio = 0.695;

    drawMirroredPhotoStrip(img, drawW, drawH, 0.22, 0.0, guardrailRatio + 0.015, 0);
    drawMirroredPhotoStrip(img, drawW, drawH, 1.0, guardrailRatio, 1.0, 0);

    const topSkyBlend = ctx.createLinearGradient(0, 0, 0, roadY * 0.48);
    topSkyBlend.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    topSkyBlend.addColorStop(0.55, 'rgba(255, 255, 255, 0.40)');
    topSkyBlend.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = topSkyBlend;
    ctx.fillRect(0, 0, width, roadY * 0.48);

    const leftTextHalo = ctx.createRadialGradient(width * 0.18, height * 0.34, 40, width * 0.22, height * 0.36, width * 0.42);
    leftTextHalo.addColorStop(0, 'rgba(255, 255, 255, 0.86)');
    leftTextHalo.addColorStop(0.6, 'rgba(255, 255, 255, 0.42)');
    leftTextHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = leftTextHalo;
    ctx.fillRect(0, 0, width * 0.65, roadY);

    drawRoadsideProps(height * guardrailRatio);
    return;
  }

  const cloudPeriod = 1550;
  const cloudOffset = (((state.worldX * 0.035) % cloudPeriod) + cloudPeriod) % cloudPeriod;
  for (let cx = -cloudPeriod; cx < width + cloudPeriod; cx += cloudPeriod) {
    const px = cx - cloudOffset;
    drawRealisticCloud(px + 560, roadY - 290, 0.95);
    drawRealisticCloud(px + 1090, roadY - 255, 1.12);
  }

  const mountainPeriod = 1600;
  const mountainOffset = (((state.worldX * 0.08) % mountainPeriod) + mountainPeriod) % mountainPeriod;
  ctx.save();
  const farMtnGrad = ctx.createLinearGradient(0, roadY - 205, 0, roadY - 25);
  farMtnGrad.addColorStop(0, 'rgba(162, 189, 219, 0.52)');
  farMtnGrad.addColorStop(0.65, 'rgba(198, 217, 238, 0.36)');
  farMtnGrad.addColorStop(1, 'rgba(235, 243, 252, 0.14)');
  ctx.fillStyle = farMtnGrad;
  ctx.beginPath();
  ctx.moveTo(0, roadY);
  for (let x = -mountainPeriod; x <= width + mountainPeriod; x += mountainPeriod) {
    const mx = x - mountainOffset;
    ctx.lineTo(mx, roadY - 76);
    ctx.bezierCurveTo(mx + 95, roadY - 122, mx + 165, roadY - 156, mx + 235, roadY - 148);
    ctx.bezierCurveTo(mx + 305, roadY - 140, mx + 345, roadY - 102, mx + 415, roadY - 108);
    ctx.bezierCurveTo(mx + 505, roadY - 116, mx + 575, roadY - 188, mx + 665, roadY - 178);
    ctx.bezierCurveTo(mx + 745, roadY - 168, mx + 815, roadY - 118, mx + 895, roadY - 122);
    ctx.bezierCurveTo(mx + 995, roadY - 128, mx + 1075, roadY - 172, mx + 1165, roadY - 160);
    ctx.bezierCurveTo(mx + 1265, roadY - 146, mx + 1345, roadY - 96, mx + 1445, roadY - 92);
    ctx.bezierCurveTo(mx + 1515, roadY - 88, mx + 1560, roadY - 78, mx + 1600, roadY - 76);
  }
  ctx.lineTo(width + mountainPeriod, roadY);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const hillPeriod = 1200;
  const hillOffset = (((state.worldX * 0.19) % hillPeriod) + hillPeriod) % hillPeriod;
  ctx.save();
  const midHillGrad = ctx.createLinearGradient(0, roadY - 108, 0, roadY - 8);
  midHillGrad.addColorStop(0, 'rgba(146, 174, 201, 0.45)');
  midHillGrad.addColorStop(1, 'rgba(214, 227, 241, 0.26)');
  ctx.fillStyle = midHillGrad;
  ctx.beginPath();
  ctx.moveTo(0, roadY);
  for (let x = -hillPeriod; x <= width + hillPeriod; x += hillPeriod) {
    const hx = x - hillOffset;
    ctx.lineTo(hx, roadY - 42);
    ctx.bezierCurveTo(hx + 140, roadY - 88, hx + 270, roadY - 94, hx + 410, roadY - 56);
    ctx.bezierCurveTo(hx + 540, roadY - 24, hx + 690, roadY - 34, hx + 835, roadY - 82);
    ctx.bezierCurveTo(hx + 965, roadY - 106, hx + 1090, roadY - 68, hx + 1200, roadY - 42);
  }
  ctx.lineTo(width + hillPeriod, roadY);
  ctx.closePath();
  ctx.fill();

  for (let x = -hillPeriod; x < width + hillPeriod; x += hillPeriod) {
    const tx = x - hillOffset;
    drawOrganicTree(tx + 195, roadY - 78, 0.95, 'rgba(116, 146, 173, 0.46)');
    drawOrganicTree(tx + 216, roadY - 81, 1.12, 'rgba(104, 134, 162, 0.50)');
    drawOrganicTree(tx + 238, roadY - 76, 0.85, 'rgba(122, 152, 178, 0.42)');
    drawOrganicTree(tx + 845, roadY - 76, 1.05, 'rgba(108, 138, 166, 0.48)');
    drawOrganicTree(tx + 868, roadY - 73, 0.88, 'rgba(120, 150, 176, 0.42)');
  }
  ctx.restore();

  const nearPeriod = 920;
  const nearOffset = (((state.worldX * 0.38) % nearPeriod) + nearPeriod) % nearPeriod;
  ctx.save();
  const shoulderEarthGrad = ctx.createLinearGradient(0, roadY - 26, 0, roadY);
  shoulderEarthGrad.addColorStop(0, 'rgba(176, 193, 212, 0.42)');
  shoulderEarthGrad.addColorStop(1, 'rgba(148, 166, 188, 0.58)');
  ctx.fillStyle = shoulderEarthGrad;
  ctx.beginPath();
  ctx.moveTo(0, roadY);
  for (let x = -nearPeriod; x <= width + nearPeriod; x += 230) {
    const nx = x - nearOffset;
    ctx.lineTo(nx, roadY - 15);
    ctx.quadraticCurveTo(nx + 115, roadY - 24, nx + 230, roadY - 14);
  }
  ctx.lineTo(width + nearPeriod, roadY);
  ctx.closePath();
  ctx.fill();

  drawRoadsideProps(roadY);

  const postSpacing = 88;
  const postOffset = (((state.worldX * 0.78) % postSpacing) + postSpacing) % postSpacing;
  for (let gx = -postSpacing; gx < width + postSpacing; gx += postSpacing) {
    ctx.fillStyle = '#7C93B2';
    ctx.fillRect(gx - postOffset, roadY - 23, 3.5, 23);
  }
  const beamMetalGrad = ctx.createLinearGradient(0, roadY - 22, 0, roadY - 15);
  beamMetalGrad.addColorStop(0, '#EDF3FA');
  beamMetalGrad.addColorStop(0.5, '#C8D6E8');
  beamMetalGrad.addColorStop(1, '#94AAC6');
  ctx.fillStyle = beamMetalGrad;
  ctx.fillRect(0, roadY - 22, width, 7);
  ctx.restore();
}

/* Encuadre calibrado para que el almacén y su caseta salgan totalmente antes de llegar a 2. Anti-Robo */
function getWarehouseLayout(screenX, roadY) {
  const img = truckAssets.warehouseImg;
  const isReady = img && img.complete && img.naturalWidth > 0;
  const drawH = roadY + 2;
  const natW = isReady ? img.naturalWidth : 2816;
  const natH = isReady ? Math.round(img.naturalHeight * 0.755) : 900;
  const drawW = Math.max(width * 1.38, drawH * (natW / natH));
  const xPos = screenX - drawW * 0.42;
  return { img, isReady, drawH, natW, natH, drawW, xPos, rightEdge: xPos + drawW };
}

/* Puente / Caseta de Control en los límites del almacén */
function drawWarehouseOverpassPortal(portalX, groundY, isExit, layer) {
  if (portalX < -340 || portalX > width + 340) return;

  ctx.save();
  ctx.translate(portalX, groundY);

  if (layer === 'back') {
    ctx.fillStyle = 'rgba(8, 30, 67, 0.22)';
    roundRect(ctx, -95, -5, 190, 12, 6);
    ctx.fill();

    const backColGrad = ctx.createLinearGradient(-22, -groundY, 22, 0);
    backColGrad.addColorStop(0, '#102A50');
    backColGrad.addColorStop(1, '#081E43');
    ctx.fillStyle = backColGrad;
    ctx.fillRect(-22, -groundY, 44, groundY);

    const boothW = 82;
    const boothH = 138;
    const boothX = isExit ? -108 : 26;
    roundRect(ctx, boothX, -boothH, boothW, boothH, 6);
    ctx.fillStyle = '#F2F6FB';
    ctx.fill();
    ctx.strokeStyle = '#9FB4CE';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    roundRect(ctx, boothX - 7, -boothH - 10, boothW + 14, 14, 4);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(boothX - 5, -boothH + 3, boothW + 10, 5);

    roundRect(ctx, boothX + 10, -boothH + 22, boothW - 20, 46, 4);
    ctx.fillStyle = '#102A50';
    ctx.fill();
    ctx.fillStyle = '#465D78';
    ctx.fillRect(boothX + boothW / 2 - 1.5, -boothH + 22, 3, 46);

    ctx.fillStyle = 'rgba(166, 219, 255, 0.36)';
    ctx.beginPath();
    ctx.moveTo(boothX + 13, -boothH + 25);
    ctx.lineTo(boothX + 34, -boothH + 25);
    ctx.lineTo(boothX + 20, -boothH + 65);
    ctx.lineTo(boothX + 13, -boothH + 65);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#081E43';
    ctx.fillRect(boothX + 1, -24, boothW - 2, 24);
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(boothX + 1, -28, boothW - 2, 4);
  } else {
    const deckY = -282;
    const deckH = 48;

    const shadowGrad = ctx.createLinearGradient(0, 0, 0, height - groundY);
    shadowGrad.addColorStop(0, 'rgba(8, 30, 67, 0.16)');
    shadowGrad.addColorStop(1, 'rgba(8, 30, 67, 0.03)');
    ctx.fillStyle = shadowGrad;
    ctx.fillRect(-38, 0, 76, height - groundY);

    const beamW = 320;
    const beamGrad = ctx.createLinearGradient(0, deckY, 0, deckY + deckH);
    beamGrad.addColorStop(0, '#081E43');
    beamGrad.addColorStop(0.76, '#102A50');
    beamGrad.addColorStop(1, '#081E43');
    roundRect(ctx, -beamW / 2, deckY, beamW, deckH, 6);
    ctx.fillStyle = beamGrad;
    ctx.fill();

    ctx.fillStyle = '#0056B8';
    ctx.fillRect(-beamW / 2 + 2, deckY + deckH - 10, beamW - 4, 6);
    ctx.fillStyle = '#A6DBFF';
    ctx.fillRect(-beamW / 2 + 2, deckY + 4, beamW - 4, 2.5);

    roundRect(ctx, -102, deckY + 9, 204, 24, 5);
    ctx.fillStyle = '#0056B8';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 11px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isExit ? 'SALIDA CEDIS · RUTA' : 'ACCESO PATIO · MOTUM', 0, deckY + 25);

    [-36, 36].forEach((sx) => {
      roundRect(ctx, sx - 11, deckY + deckH, 22, 10, 2.5);
      ctx.fillStyle = '#465D78';
      ctx.fill();
      ctx.fillStyle = '#A6DBFF';
      ctx.beginPath();
      ctx.arc(sx, deckY + deckH + 6, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.restore();
}

function drawWarehouseDepartureYard(screenX, roadY) {
  const { img, isReady, drawH, natW, natH, drawW, xPos, rightEdge } = getWarehouseLayout(screenX, roadY);

  if (xPos > width + 340 || rightEdge < -340) return;

  ctx.save();
  if (isReady) {
    ctx.drawImage(img, 0, 0, natW, natH, xPos, 0, drawW, drawH);
  } else {
    ctx.fillStyle = '#D5DFEB';
    ctx.fillRect(xPos, roadY - 42, drawW, 48);
    roundRect(ctx, screenX - 280, roadY - 230, 480, 192, 6);
    ctx.fillStyle = '#EDF3FA';
    ctx.fill();
    ctx.strokeStyle = '#8FA7C4';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#081E43';
    ctx.fillRect(screenX - 280, roadY - 230, 480, 26);
    for (let d = 0; d < 3; d++) {
      roundRect(ctx, screenX - 225 + d * 105, roadY - 115, 64, 77, 3);
      ctx.fillStyle = '#102A50';
      ctx.fill();
    }
  }

  const topSkyBlend = ctx.createLinearGradient(0, 0, 0, roadY * 0.46);
  topSkyBlend.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
  topSkyBlend.addColorStop(0.55, 'rgba(255, 255, 255, 0.42)');
  topSkyBlend.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topSkyBlend;
  ctx.fillRect(xPos, 0, drawW, roadY * 0.46);

  const leftTextHalo = ctx.createRadialGradient(
    width * 0.18,
    height * 0.34,
    40,
    width * 0.22,
    height * 0.36,
    width * 0.42
  );
  leftTextHalo.addColorStop(0, 'rgba(255, 255, 255, 0.90)');
  leftTextHalo.addColorStop(0.62, 'rgba(255, 255, 255, 0.46)');
  leftTextHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = leftTextHalo;
  ctx.fillRect(0, 0, width * 0.65, roadY);

  ctx.restore();

  drawWarehouseOverpassPortal(xPos, roadY, false, 'back');
  drawWarehouseOverpassPortal(rightEdge, roadY, true, 'back');
}

/* ==========================================================================
   ESCENA 2 (ANTI-ROBO) EN PRIMER PLANO FRENTE A LA CABINA DEL TRACTOCAMIÓN
   ========================================================================== */
function drawRealisticRobberyIntercept(screenX, laneY, t) {
  // Separación calibrada frente a la defensa delantera del tractocamión
  const interceptX = screenX + (width < 960 ? 395 : 575);
  if (interceptX < -420 || interceptX > width + 420) return;

  const scale = width < 960 ? 0.92 : 1.15;

  ctx.save();
  ctx.translate(interceptX, laneY);
  ctx.scale(scale, scale);

  // 1. SUV Interceptador (imagen real suv-interceptor.png a escala real de Suburban full-size)
  ctx.save();
  ctx.translate(145, 0);

  if (truckAssets.suvLoaded && truckAssets.suvImg.naturalWidth > 0) {
    const natW = truckAssets.suvImg.naturalWidth;
    const natH = truckAssets.suvImg.naturalHeight;
    // Escala real de SUV full-size frente al tractocamión y el individuo
    const drawW = 305;
    const drawH = drawW * (natH / natW);
    const leftX = -drawW * 0.5;
    // Compensamos el margen inferior transparente de suv-interceptor.png para que las llantas pisen el asfalto
    const topY = -drawH * 0.785;

    // Sombra de contacto difusa y natural pegada a las llantas sobre el asfalto
    ctx.save();
    ctx.translate(0, 1);
    ctx.scale(1, 0.085);
    const softShadow = ctx.createRadialGradient(0, 0, 16, 0, 0, drawW * 0.46);
    softShadow.addColorStop(0, 'rgba(5, 11, 22, 0.58)');
    softShadow.addColorStop(0.65, 'rgba(5, 11, 22, 0.28)');
    softShadow.addColorStop(1, 'rgba(5, 11, 22, 0)');
    ctx.fillStyle = softShadow;
    ctx.beginPath();
    ctx.arc(0, 0, drawW * 0.46, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Contacto puntual oscuro bajo cada neumático
    [-drawW * 0.28, drawW * 0.29].forEach((tireX) => {
      ctx.fillStyle = 'rgba(4, 9, 18, 0.65)';
      ctx.beginPath();
      ctx.ellipse(tireX, 1, 28, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Dibujo de suv-interceptor.png
    ctx.drawImage(truckAssets.suvImg, leftX, topY, drawW, drawH);

    // Intermitentes sutiles destellando sobre faro y calavera
    const blink = Math.abs(Math.sin(t * 6.5));
    ctx.fillStyle = `rgba(255, 176, 32, ${0.22 + blink * 0.72})`;
    ctx.beginPath();
    ctx.arc(leftX + drawW * 0.93, topY + drawH * 0.48, 3.2, 0, Math.PI * 2);
    ctx.arc(leftX + drawW * 0.06, topY + drawH * 0.45, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Respaldo vectorial mientras carga suv-interceptor.png
    ctx.save();
    ctx.translate(0, 1);
    ctx.scale(1, 0.085);
    const fallbackShadow = ctx.createRadialGradient(0, 0, 14, 0, 0, 145);
    fallbackShadow.addColorStop(0, 'rgba(5, 11, 22, 0.58)');
    fallbackShadow.addColorStop(1, 'rgba(5, 11, 22, 0)');
    ctx.fillStyle = fallbackShadow;
    ctx.beginPath();
    ctx.arc(0, 0, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const bodyGrad = ctx.createLinearGradient(0, -104, 0, -18);
    bodyGrad.addColorStop(0, '#1E2D42');
    bodyGrad.addColorStop(0.32, '#0B1626');
    bodyGrad.addColorStop(0.68, '#16263D');
    bodyGrad.addColorStop(1, '#060D18');

    ctx.beginPath();
    ctx.moveTo(-124, -22);
    ctx.lineTo(-124, -62);
    ctx.lineTo(-112, -72);
    ctx.lineTo(-76, -104);
    ctx.lineTo(42, -104);
    ctx.lineTo(76, -70);
    ctx.lineTo(114, -62);
    ctx.lineTo(126, -52);
    ctx.lineTo(124, -22);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    [-72, 72].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -19, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#11161F';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, -19, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#C8D6E8';
      ctx.fill();
    });
  }

  ctx.restore();

  // 2. Individuo / Asaltante realista parado entre la SUV y el tractocamión (x = -105)
  ctx.save();
  ctx.translate(-105, 2);

  // Sombra realista del individuo proyectada en el asfalto
  ctx.fillStyle = 'rgba(4, 12, 26, 0.38)';
  ctx.beginPath();
  ctx.ellipse(2, 0, 20, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pierna trasera (apoyo firme)
  ctx.fillStyle = '#141E2E';
  ctx.beginPath();
  ctx.moveTo(2, -34);
  ctx.lineTo(11, -34);
  ctx.lineTo(15, -4);
  ctx.lineTo(5, -4);
  ctx.closePath();
  ctx.fill();

  // Bota trasera
  roundRect(ctx, 3, -6, 14, 6, 2.5);
  ctx.fillStyle = '#080D16';
  ctx.fill();

  // Pierna delantera (adelantada hacia el camión)
  ctx.fillStyle = '#1B283C';
  ctx.beginPath();
  ctx.moveTo(-7, -34);
  ctx.lineTo(3, -34);
  ctx.lineTo(-4, -4);
  ctx.lineTo(-14, -4);
  ctx.closePath();
  ctx.fill();

  // Bota delantera
  roundRect(ctx, -18, -6, 15, 6, 2.5);
  ctx.fillStyle = '#080D16';
  ctx.fill();

  // Torso con chamarra / sudadera oscura estructurada
  const jacketGrad = ctx.createLinearGradient(-12, -66, 12, -32);
  jacketGrad.addColorStop(0, '#1D2C42');
  jacketGrad.addColorStop(0.5, '#0F1A2B');
  jacketGrad.addColorStop(1, '#08101C');
  ctx.beginPath();
  ctx.moveTo(-11, -32);
  ctx.lineTo(-13, -60);
  ctx.quadraticCurveTo(-8, -67, 0, -67);
  ctx.quadraticCurveTo(9, -67, 13, -59);
  ctx.lineTo(11, -32);
  ctx.closePath();
  ctx.fillStyle = jacketGrad;
  ctx.fill();

  // Brazo derecho detrás (sosteniendo inhibidor RF / radio portátil)
  ctx.strokeStyle = '#0F1A2B';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10, -58);
  ctx.lineTo(16, -42);
  ctx.lineTo(11, -34);
  ctx.stroke();

  // Inhibidor portátil con LED de pulso RF (Jammer detectado por MOTUM)
  roundRect(ctx, 5, -39, 9, 13, 2);
  ctx.fillStyle = '#081E43';
  ctx.fill();
  ctx.strokeStyle = '#465D78';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Antenas del inhibidor
  ctx.strokeStyle = '#081E43';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(7, -39);
  ctx.lineTo(6, -48);
  ctx.moveTo(12, -39);
  ctx.lineTo(13, -48);
  ctx.stroke();

  // Ondas RF sutiles en Azul Motum (#0056B8) indicando detección Anti-Jamming
  const rfPhase = (t * 2.2) % 1;
  ctx.strokeStyle = `rgba(0, 86, 184, ${(1 - rfPhase) * 0.55})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(9, -45, 8 + rfPhase * 22, -Math.PI * 0.85, -Math.PI * 0.15);
  ctx.stroke();

  // Brazo izquierdo extendido hacia adelante ordenando alto al operador
  ctx.strokeStyle = '#18263B';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -59);
  ctx.lineTo(-25, -55);
  ctx.lineTo(-37, -53);
  ctx.stroke();

  // Mano / guante oscuro
  ctx.fillStyle = '#0B1320';
  ctx.beginPath();
  ctx.arc(-39, -53, 3.6, 0, Math.PI * 2);
  ctx.fill();

  // Cabeza con capucha y pasamontañas oscuro
  ctx.fillStyle = '#0D1726';
  ctx.beginPath();
  ctx.arc(-1, -75, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Contorno de capucha
  ctx.strokeStyle = '#243652';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1, -75, 9, -Math.PI * 0.45, Math.PI * 0.55);
  ctx.stroke();

  // Franja facial mirando hacia el tractocamión (izquierda)
  ctx.fillStyle = '#C9A88E';
  roundRect(ctx, -8.5, -77.5, 6.5, 3.8, 1.5);
  ctx.fill();
  ctx.fillStyle = '#08101C';
  ctx.fillRect(-7, -76.5, 2, 1.8);

  ctx.restore();
  ctx.restore();
}

function drawMilestone(sceneIdx, screenX, roadY, t) {
  // Escena 0 se dibuja en drawWarehouseDepartureYard;
  // Escena 1 (Anti-Robo) se dibuja en primer plano en drawRealisticRobberyIntercept para que la unidad nunca la tape.
  if (sceneIdx === 0 || sceneIdx === 1) return;

  ctx.save();
  ctx.translate(screenX, roadY);

  if (sceneIdx === 2) {
    ctx.save();
    ctx.translate(225, 0);

    ctx.beginPath();
    ctx.moveTo(-44, 0);
    ctx.lineTo(-34, -17);
    ctx.lineTo(-24, 0);
    ctx.closePath();
    ctx.fillStyle = '#0056B8';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-39, -3);
    ctx.lineTo(-34, -12);
    ctx.lineTo(-29, -3);
    ctx.closePath();
    ctx.fillStyle = '#A6DBFF';
    ctx.fill();

    ctx.fillStyle = 'rgba(8, 30, 67, 0.16)';
    roundRect(ctx, -12, -4, 190, 9, 4.5);
    ctx.fill();

    ctx.save();
    ctx.translate(45, 0);
    const otherBoxGrad = ctx.createLinearGradient(0, -70, 0, -20);
    otherBoxGrad.addColorStop(0, '#EBF2FA');
    otherBoxGrad.addColorStop(1, '#CEDDF0');
    roundRect(ctx, -50, -70, 68, 50, 4);
    ctx.fillStyle = otherBoxGrad;
    ctx.fill();
    ctx.strokeStyle = '#9EB2CA';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#102A50';
    ctx.fillRect(-48, -20, 98, 6);

    ctx.save();
    ctx.translate(22, -20);
    ctx.rotate(0.05);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -43);
    ctx.quadraticCurveTo(16, -43, 25, -28);
    ctx.lineTo(37, -23);
    ctx.lineTo(37, 0);
    ctx.closePath();
    ctx.fillStyle = '#465D78';
    ctx.fill();
    ctx.restore();

    [-34, 8, 47].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -9, 8.8, 0, Math.PI * 2);
      ctx.fillStyle = '#081E43';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, -9, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#DCE5F0';
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.translate(135, 0);
    ctx.rotate(-0.045);

    ctx.beginPath();
    ctx.moveTo(-35, -10);
    ctx.lineTo(-33, -27);
    ctx.lineTo(-19, -29);
    ctx.lineTo(-8, -43);
    ctx.lineTo(17, -43);
    ctx.lineTo(29, -28);
    ctx.lineTo(37, -25);
    ctx.lineTo(37, -10);
    ctx.closePath();
    ctx.fillStyle = '#B8CDE6';
    ctx.fill();
    ctx.strokeStyle = '#465D78';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-33, -27);
    ctx.lineTo(-19, -37);
    ctx.strokeStyle = '#081E43';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    [-21, 21].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, -9, 8.2, 0, Math.PI * 2);
      ctx.fillStyle = '#081E43';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, -9, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#DCE5F0';
      ctx.fill();
    });

    const warnAlpha = 0.25 + Math.abs(Math.sin(t * 5.5)) * 0.7;
    ctx.fillStyle = `rgba(0, 86, 184, ${warnAlpha})`;
    ctx.beginPath();
    ctx.arc(-33, -22, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const adasGrad = ctx.createLinearGradient(-90, -45, -20, -45);
    adasGrad.addColorStop(0, 'rgba(0, 86, 184, 0.20)');
    adasGrad.addColorStop(1, 'rgba(0, 86, 184, 0.02)');
    ctx.fillStyle = adasGrad;
    ctx.beginPath();
    ctx.moveTo(-90, -52);
    ctx.lineTo(-20, -66);
    ctx.lineTo(-20, -14);
    ctx.lineTo(-90, -34);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  } else if (sceneIdx === 3) {
    ctx.save();
    ctx.translate(435, 0);

    ctx.fillStyle = 'rgba(8, 30, 67, 0.14)';
    roundRect(ctx, -64, -4, 128, 8, 4);
    ctx.fill();

    roundRect(ctx, -94, -172, 188, 22, 6);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(-94, -155, 188, 5);

    ctx.fillStyle = '#CBD8EA';
    ctx.fillRect(-72, -150, 9, 150);
    ctx.fillRect(63, -150, 9, 150);

    roundRect(ctx, -26, -94, 52, 94, 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#B4CCE8';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    roundRect(ctx, -17, -82, 34, 24, 4);
    ctx.fillStyle = '#081E43';
    ctx.fill();

    ctx.fillStyle = '#A6DBFF';
    ctx.fillRect(-12, -75, 24, 3);
    ctx.fillStyle = '#0056B8';
    ctx.fillRect(-12, -68, 17, 3);

    ctx.beginPath();
    ctx.moveTo(26, -64);
    ctx.quadraticCurveTo(38, -42, 26, -24);
    ctx.strokeStyle = '#081E43';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.restore();
  } else if (sceneIdx === 4) {
    ctx.save();
    ctx.translate(250, 0);

    ctx.fillStyle = 'rgba(8, 30, 67, 0.18)';
    roundRect(ctx, -92, -5, 184, 10, 5);
    ctx.fill();

    roundRect(ctx, -84, -206, 168, 206, 12);
    const aniaGrad = ctx.createLinearGradient(-84, -206, 84, 0);
    aniaGrad.addColorStop(0, '#003C82');
    aniaGrad.addColorStop(1, '#081E43');
    ctx.fillStyle = aniaGrad;
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.beginPath();
    ctx.moveTo(-84, -206);
    ctx.lineTo(15, -206);
    ctx.lineTo(-45, 0);
    ctx.lineTo(-84, 0);
    ctx.closePath();
    ctx.fill();

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        roundRect(ctx, -60 + col * 43, -174 + row * 35, 31, 19, 4);
        ctx.fillStyle =
          (row + col) % 2 === 0 ? 'rgba(166, 219, 255, 0.36)' : 'rgba(255, 255, 255, 0.14)';
        ctx.fill();
      }
    }

    roundRect(ctx, -38, -228, 76, 22, 11);
    ctx.fillStyle = '#0056B8';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ANIA', 0, -213);
    ctx.restore();
  }

  ctx.restore();
}

/* Tractocamión fotográfico real + rotación independiente de sus 5 llantas */
function drawMotumTruck(truckX, baseTruckY, wheelAngle, cabinPitch) {
  if (truckAssets.bodyLoaded) {
    const natW = truckAssets.bodyImg.naturalWidth || 2816;
    const natH = truckAssets.bodyImg.naturalHeight || 978;
    const drawW = width < 960 ? 440 : 680;
    const drawH = drawW * (natH / natW);
    const leftX = -drawW * 0.52;
    const topY = -drawH * 0.905;

    ctx.save();
    ctx.translate(truckX, baseTruckY);

    ctx.fillStyle = 'rgba(8, 30, 67, 0.14)';
    roundRect(ctx, leftX + 10, -6, drawW - 18, 12, 6);
    ctx.fill();
    ctx.fillStyle = 'rgba(8, 30, 67, 0.32)';
    roundRect(ctx, leftX + 22, -3, drawW - 42, 6, 3);
    ctx.fill();

    ctx.save();
    ctx.rotate(cabinPitch);
    ctx.drawImage(truckAssets.bodyImg, leftX, topY, drawW, drawH);
    ctx.restore();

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
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = '#DCE6F3';
        ctx.fill();
      }
      ctx.restore();
    });

    ctx.restore();
    return;
  }

  const scale = width < 960 ? 1.25 : 1.72;
  ctx.save();
  ctx.translate(truckX, baseTruckY);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(8, 30, 67, 0.12)';
  roundRect(ctx, -158, -7, 306, 13, 6.5);
  ctx.fill();

  ctx.fillStyle = 'rgba(8, 30, 67, 0.32)';
  roundRect(ctx, -142, -3, 276, 6, 3);
  ctx.fill();

  ctx.save();
  ctx.rotate(cabinPitch);

  const trailerGrad = ctx.createLinearGradient(0, -106, 0, -24);
  trailerGrad.addColorStop(0, '#FFFFFF');
  trailerGrad.addColorStop(0.75, '#F4F8FD');
  trailerGrad.addColorStop(1, '#E2ECF8');
  roundRect(ctx, -142, -106, 188, 82, 6);
  ctx.fillStyle = trailerGrad;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#BFD0E6';
  ctx.stroke();

  ctx.fillStyle = '#081E43';
  ctx.fillRect(-138, -24, 268, 8);

  const cabGrad = ctx.createLinearGradient(54, -98, 136, -24);
  cabGrad.addColorStop(0, '#0063D1');
  cabGrad.addColorStop(0.55, '#0056B8');
  cabGrad.addColorStop(1, '#003C82');
  ctx.beginPath();
  ctx.moveTo(54, -24);
  ctx.lineTo(54, -98);
  ctx.quadraticCurveTo(85, -98, 102, -70);
  ctx.lineTo(130, -58);
  ctx.quadraticCurveTo(137, -55, 137, -41);
  ctx.lineTo(137, -24);
  ctx.closePath();
  ctx.fillStyle = cabGrad;
  ctx.fill();
  ctx.strokeStyle = '#081E43';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();

  [-112, -78, 22, 110].forEach((wx) => {
    ctx.save();
    ctx.translate(wx, -13);
    ctx.rotate(wheelAngle);
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#081E43';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#DCE6F3';
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

function updateHotspotsScreenPositions(truckX, baseTruckY) {
  const scene = SCENES[activeSceneIndex];
  if (!scene || !hotspotsMount) return;

  const buttons = hotspotsMount.querySelectorAll('.pure-icon-hotspot');
  buttons.forEach((btn, idx) => {
    const hp = scene.hotspots[idx];
    if (!hp) return;
    const x = truckX + hp.offsetX;
    const y = baseTruckY + hp.offsetY;
    btn.style.left = `${x.toFixed(1)}px`;
    btn.style.top = `${y.toFixed(1)}px`;
  });
}

function animate(now) {
  if (!canvas || !ctx) return;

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

  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#CBE0F6');
  skyGrad.addColorStop(0.48, '#EAF2FB');
  skyGrad.addColorStop(0.78, '#F8FAFD');
  skyGrad.addColorStop(1, '#FFFFFF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  const roadY = Math.min(height - 94, Math.max(height * 0.77, 420));
  const truckScreenX = width < 960 ? width * 0.44 : Math.max(width * 0.47, 520);

  const movingFactor = Math.min(Math.abs(state.velocity) / 480, 1);
  const bounce = Math.sin(state.wheelAngle * 2) * 0.7 * movingFactor;
  const baseTruckY = roadY + 6 + bounce;

  const leftEditorialWash = ctx.createLinearGradient(0, 0, width * 0.56, 0);
  leftEditorialWash.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
  leftEditorialWash.addColorStop(0.65, 'rgba(255, 255, 255, 0.65)');
  leftEditorialWash.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = leftEditorialWash;
  ctx.fillRect(0, 0, width * 0.56, roadY);

  drawParallaxLayers(roadY);

  const hasPhotoRoad = truckAssets.roadBgLoaded && truckAssets.roadBgImg.naturalWidth > 0;
  const milestoneGroundY = hasPhotoRoad ? height * 0.695 : roadY;
  const truckLaneY = hasPhotoRoad ? height * 0.775 : roadY;

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    for (let i = 2; i < SCENES.length; i++) {
      const milestoneWorldX = i * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
      const relX = milestoneWorldX - cyclePos;
      const screenX = truckScreenX + relX;

      if (screenX > -680 && screenX < width + 680) {
        drawMilestone(i, screenX, milestoneGroundY, state.time);
      }
    }
  }

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const warehouseWorldX = cycleOffset * LOOP_LENGTH;
    const relX = warehouseWorldX - cyclePos;
    const screenX = truckScreenX + relX;
    drawWarehouseDepartureYard(screenX, milestoneGroundY);
  }

  if (!hasPhotoRoad) {
    ctx.fillStyle = '#D6E1EF';
    ctx.fillRect(0, roadY, width, 5);
    ctx.fillStyle = '#9FB3CC';
    ctx.fillRect(0, roadY + 5, width, 2);

    const asphaltPat = getAsphaltPattern();
    if (asphaltPat) {
      ctx.save();
      const texShift = -(((state.worldX) % 160) + 160) % 160;
      ctx.translate(texShift, roadY + 7);
      ctx.fillStyle = asphaltPat;
      ctx.fillRect(-160, 0, width + 320, height - roadY);
      ctx.restore();
    }

    const roadGrad = ctx.createLinearGradient(0, roadY + 7, 0, height);
    roadGrad.addColorStop(0, 'rgba(27, 43, 68, 0.55)');
    roadGrad.addColorStop(0.35, 'rgba(13, 25, 45, 0.62)');
    roadGrad.addColorStop(1, 'rgba(6, 14, 28, 0.85)');
    ctx.fillStyle = roadGrad;
    ctx.fillRect(0, roadY + 7, width, height - roadY);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.fillRect(0, roadY + 10, width, 1.8);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fillRect(0, roadY + 14, width, 14);

    const grainPeriod = 140;
    const grainOffset = ((state.worldX % grainPeriod) + grainPeriod) % grainPeriod;
    ctx.fillStyle = 'rgba(166, 219, 255, 0.08)';
    for (let gx = -grainPeriod; gx < width + grainPeriod; gx += grainPeriod) {
      const baseGx = gx - grainOffset;
      ctx.fillRect(baseGx + 18, roadY + 18, 2, 1.5);
      ctx.fillRect(baseGx + 64, roadY + 26, 2.5, 1.5);
      ctx.fillRect(baseGx + 102, roadY + 46, 2, 1.5);
      ctx.fillRect(baseGx + 42, roadY + 56, 3, 1.5);
    }

    const dashPeriod = 96;
    const dashOffset = ((state.worldX % dashPeriod) + dashPeriod) % dashPeriod;
    ctx.fillStyle = '#A6DBFF';
    for (let dx = -dashPeriod; dx < width + dashPeriod; dx += dashPeriod) {
      roundRect(ctx, dx - dashOffset, roadY + 35, 38, 4.5, 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(166, 219, 255, 0.22)';
    ctx.fillRect(0, roadY + 64, width, 2);
  }

  const effectiveTruckY = hasPhotoRoad ? truckLaneY + bounce : baseTruckY;

  // Dibujamos primero el tractocamión
  drawMotumTruck(truckScreenX, effectiveTruckY, state.wheelAngle, state.cabinPitch);

  // Escena 2 (Anti-Robo) en primer plano frente al tractocamión para que nunca sea tapada por la unidad
  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const robberyWorldX = 1 * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
    const relX = robberyWorldX - cyclePos;
    const screenX = truckScreenX + relX;
    drawRealisticRobberyIntercept(screenX, hasPhotoRoad ? truckLaneY : baseTruckY, state.time);
  }

  // Capa frontal del tablero superior en los límites del almacén: el tractocamión pasa limpio por debajo
  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const warehouseWorldX = cycleOffset * LOOP_LENGTH;
    const relX = warehouseWorldX - cyclePos;
    const screenX = truckScreenX + relX;
    const { xPos, rightEdge } = getWarehouseLayout(screenX, milestoneGroundY);
    drawWarehouseOverpassPortal(xPos, milestoneGroundY, false, 'front');
    drawWarehouseOverpassPortal(rightEdge, milestoneGroundY, true, 'front');
  }

  updateHotspotsScreenPositions(truckScreenX, effectiveTruckY);

  requestAnimationFrame(animate);
}

let homeSceneInitialized = false;

export function initHomeScene() {
  if (homeSceneInitialized) return;
  canvas = document.getElementById('motum-linear-canvas');
  hotspotsMount = document.getElementById('hotspot-buttons-mount');
  popoverEl = document.getElementById('hotspot-popover');

  if (!canvas) return;
  homeSceneInitialized = true;
  ctx = canvas.getContext('2d');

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

  window.addEventListener('resize', resizeCanvas);

  preloadTruckAssets();
  resizeCanvas();
  updateEditorialUI(0);
  startTravelTo(0);
  lastTimestamp = performance.now();
  requestAnimationFrame(animate);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeScene);
  } else {
    initHomeScene();
  }
}