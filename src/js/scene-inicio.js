/**
 * MOTUM - Escenario Lineal 2D Interactivo (Inicio)
 * - Edificio del almacén asentado (+64) y gasolinera en +88 sobre la carretera.
 * - Conjunto SUV + ratero separado un poco del camión, manteniendo su distancia entre sí.
 * - Escena del accidente desplazada un poco más a la derecha.
 * - Unidad con sus 5 llantas apenas arriba de la línea punteada central.
 * - Montañas con claros/valles abiertos (oscuros atrás, claros adelante) y variedad de árboles en tonos Motum.
 */

const NIGHT_MODE = false;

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

const SCENE_SPAN = 3100;
const LOOP_LENGTH = SCENE_SPAN * SCENES.length;

const state = {
  worldX: 0,
  startWorldX: 0,
  targetWorldX: 0,
  moveElapsed: 0,
  moveDuration: 4.4,
  isMoving: false,
  velocity: 0,
  wheelAngle: 0,
  cabinPitch: 0,
  arrivalProgress: 1,
  time: 0
};

let canvas = null;
let ctx = null;
let hotspotsMount = null;
let popoverEl = null;
let width = 0;
let height = 0;
let lastTimestamp = performance.now();

const TRUCK_ASSET_PATHS = {
  body: 'imagenes/camion-motum.png',
  wheel: 'imagenes/llanta-motum.png',
  warehouse: 'imagenes/almacen-motum.png',
  suv: 'imagenes/suv-interceptor.png',
  thief: 'imagenes/ladron-interceptor.png',
  accident: 'imagenes/accidente-pipa.png',
  gasStation: 'imagenes/gasolinera-motum.png',
  aniaTower: 'imagenes/torre-ania.png'
};

const truckAssets = {
  bodyImg: new Image(),
  wheelImg: new Image(),
  warehouseImg: new Image(),
  suvImg: new Image(),
  thiefImg: new Image(),
  accidentImg: new Image(),
  gasStationImg: new Image(),
  aniaTowerImg: new Image(),
  bodyLoaded: false,
  wheelLoaded: false,
  warehouseLoaded: false,
  suvLoaded: false,
  thiefLoaded: false,
  accidentLoaded: false,
  gasStationLoaded: false,
  aniaTowerLoaded: false
};

const TRUCK_AXLES_UV = [
  { u: 0.119, v: 0.801, r: 0.103 },
  { u: 0.197, v: 0.801, r: 0.103 },
  { u: 0.631, v: 0.801, r: 0.103 },
  { u: 0.708, v: 0.801, r: 0.103 },
  { u: 0.931, v: 0.801, r: 0.103 }
];

function preloadTruckAssets() {
  truckAssets.bodyImg.onload = () => {
    truckAssets.bodyLoaded = true;
  };
  truckAssets.wheelImg.onload = () => {
    truckAssets.wheelLoaded = true;
  };
  truckAssets.warehouseImg.onload = () => {
    truckAssets.warehouseLoaded = true;
  };
  truckAssets.suvImg.onload = () => {
    truckAssets.suvLoaded = true;
  };
  truckAssets.thiefImg.onload = () => {
    truckAssets.thiefLoaded = true;
  };
  truckAssets.accidentImg.onload = () => {
    truckAssets.accidentLoaded = true;
  };
  truckAssets.gasStationImg.onload = () => {
    truckAssets.gasStationLoaded = true;
  };
  truckAssets.aniaTowerImg.onload = () => {
    truckAssets.aniaTowerLoaded = true;
  };

  truckAssets.bodyImg.src = TRUCK_ASSET_PATHS.body;
  truckAssets.wheelImg.src = TRUCK_ASSET_PATHS.wheel;
  truckAssets.warehouseImg.src = TRUCK_ASSET_PATHS.warehouse;
  truckAssets.suvImg.src = TRUCK_ASSET_PATHS.suv;
  truckAssets.thiefImg.src = TRUCK_ASSET_PATHS.thief;
  truckAssets.accidentImg.src = TRUCK_ASSET_PATHS.accident;
  truckAssets.gasStationImg.src = TRUCK_ASSET_PATHS.gasStation;
  truckAssets.aniaTowerImg.src = TRUCK_ASSET_PATHS.aniaTower;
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
    state.arrivalProgress = 1;
    setUnitStoppedState(true);
    return;
  }

  state.startWorldX = state.worldX;
  state.targetWorldX = targetX;
  state.moveElapsed = 0;
  state.arrivalProgress = 0;
  const spans = Math.max(1, distance / SCENE_SPAN);
  state.moveDuration = Math.min(6.0, Math.max(4.0, 3.5 + spans * 0.55));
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
  if (!canvas || !ctx) return;
  const container =
    document.getElementById('threejs-canvas-container') || canvas.parentElement;

  const rect = container ? container.getBoundingClientRect() : canvas.getBoundingClientRect();
  width = Math.max(
    320,
    Math.floor((container && container.clientWidth) || rect.width || window.innerWidth || 1280)
  );
  height = Math.max(
    360,
    Math.floor(
      (container && container.clientHeight) || rect.height || window.innerHeight || 680
    )
  );

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/* ==========================================================================
   4. MONTAÑAS CON CLAROS (OSCUROS ATRÁS, CLAROS ADELANTE) + ÁRBOLES VARIADOS
   ========================================================================== */
function drawIllustratedMountains(roadLineY) {
  ctx.save();

  const period = 1680;

  // 1) Capa trasera oscura con claros/valles abiertos (no todo lleno de montaña)
  const darkOffset = (((state.worldX * 0.42) % period) + period) % period;
  ctx.fillStyle = '#123561';
  ctx.beginPath();
  ctx.moveTo(-period, roadLineY);
  for (let x = -period; x <= width + period * 2; x += period) {
    const dx = x - darkOffset;
    ctx.lineTo(dx, roadLineY - 8);
    ctx.bezierCurveTo(dx + 140, roadLineY - 78, dx + 260, roadLineY - 168, dx + 410, roadLineY - 135);
    ctx.bezierCurveTo(dx + 540, roadLineY - 105, dx + 620, roadLineY - 6, dx + 820, roadLineY - 4);
    ctx.bezierCurveTo(dx + 1010, roadLineY - 4, dx + 1140, roadLineY - 155, dx + 1290, roadLineY - 122);
    ctx.bezierCurveTo(dx + 1420, roadLineY - 94, dx + 1500, roadLineY - 8, dx + 1680, roadLineY - 8);
  }
  ctx.lineTo(width + period * 2, roadLineY);
  ctx.closePath();
  ctx.fill();

  // 2) Capa media azul intermedio con claros amplios
  const midOffset = (((state.worldX * 0.30) % period) + period) % period;
  ctx.fillStyle = '#5B8DC2';
  ctx.beginPath();
  ctx.moveTo(-period, roadLineY);
  for (let x = -period; x <= width + period * 2; x += period) {
    const px = x - midOffset;
    ctx.lineTo(px, roadLineY - 4);
    ctx.bezierCurveTo(px + 130, roadLineY - 46, px + 240, roadLineY - 104, px + 375, roadLineY - 82);
    ctx.bezierCurveTo(px + 490, roadLineY - 64, px + 570, roadLineY - 3, dxToZero(px + 780), roadLineY - 3);
    ctx.bezierCurveTo(px + 990, roadLineY - 3, px + 1120, roadLineY - 98, px + 1265, roadLineY - 76);
    ctx.bezierCurveTo(px + 1390, roadLineY - 56, px + 1475, roadLineY - 4, px + 1680, roadLineY - 4);
  }
  ctx.lineTo(width + period * 2, roadLineY);
  ctx.closePath();
  ctx.fill();

  // 3) Capa frontal clara con lomeríos suaves y claros abiertos
  const lightOffset = (((state.worldX * 0.24) % period) + period) % period;
  ctx.fillStyle = '#CFE2F3';
  ctx.beginPath();
  ctx.moveTo(-period, roadLineY);
  for (let x = -period; x <= width + period * 2; x += period) {
    const lx = x - lightOffset;
    ctx.lineTo(lx, roadLineY - 2);
    ctx.bezierCurveTo(lx + 150, roadLineY - 22, lx + 265, roadLineY - 66, lx + 390, roadLineY - 52);
    ctx.bezierCurveTo(lx + 495, roadLineY - 40, lx + 565, roadLineY - 2, lx + 770, roadLineY - 2);
    ctx.bezierCurveTo(lx + 980, roadLineY - 2, lx + 1115, roadLineY - 62, lx + 1255, roadLineY - 48);
    ctx.bezierCurveTo(lx + 1380, roadLineY - 36, lx + 1465, roadLineY - 2, lx + 1680, roadLineY - 2);
  }
  ctx.lineTo(width + period * 2, roadLineY);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function dxToZero(v) {
  return v;
}

function drawVariedTree(tx, ty, scale, type, colorMain, colorDark) {
  const s = scale;
  ctx.save();
  ctx.translate(tx, ty);

  // Tronco en tono azul oscuro de Motum
  ctx.fillStyle = colorDark;
  ctx.fillRect(-2.4 * s, -13 * s, 4.8 * s, 13 * s);

  if (type === 'tallPine') {
    // Pino alto y esbelto
    ctx.fillStyle = colorMain;
    ctx.beginPath();
    ctx.moveTo(0, -42 * s);
    ctx.lineTo(-9 * s, -26 * s);
    ctx.lineTo(-4.5 * s, -26 * s);
    ctx.lineTo(-12 * s, -11 * s);
    ctx.lineTo(12 * s, -11 * s);
    ctx.lineTo(4.5 * s, -26 * s);
    ctx.lineTo(9 * s, -26 * s);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'widePine') {
    // Pino ancho de ramas marcadas
    ctx.fillStyle = colorMain;
    ctx.beginPath();
    ctx.moveTo(0, -34 * s);
    ctx.lineTo(-13 * s, -22 * s);
    ctx.lineTo(-7 * s, -22 * s);
    ctx.lineTo(-16 * s, -10 * s);
    ctx.lineTo(16 * s, -10 * s);
    ctx.lineTo(7 * s, -22 * s);
    ctx.lineTo(13 * s, -22 * s);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'branchy') {
    // Árbol de copa abierta con ramas y huecos
    ctx.strokeStyle = colorDark;
    ctx.lineWidth = 2.3 * s;
    ctx.beginPath();
    ctx.moveTo(0, -10 * s);
    ctx.lineTo(-8 * s, -19 * s);
    ctx.moveTo(0, -12 * s);
    ctx.lineTo(8.5 * s, -20 * s);
    ctx.moveTo(0, -14 * s);
    ctx.lineTo(0, -24 * s);
    ctx.stroke();

    ctx.fillStyle = colorMain;
    ctx.beginPath();
    ctx.arc(-9 * s, -20 * s, 6.8 * s, 0, Math.PI * 2);
    ctx.arc(9 * s, -21 * s, 6.5 * s, 0, Math.PI * 2);
    ctx.arc(0, -27 * s, 8.5 * s, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Árbol de copa redondeada con contraste lateral
    ctx.fillStyle = colorMain;
    ctx.beginPath();
    ctx.arc(-7.5 * s, -19 * s, 7.5 * s, 0, Math.PI * 2);
    ctx.arc(7.5 * s, -19 * s, 7.2 * s, 0, Math.PI * 2);
    ctx.arc(0, -25 * s, 9.8 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colorDark;
    ctx.beginPath();
    ctx.arc(3.5 * s, -17 * s, 6 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawRoadsideTrees(roadLineY) {
  const treePeriod = 1680;
  const treeOffset = (((state.worldX * 0.24) % treePeriod) + treePeriod) % treePeriod;

  // Varios tipos de árboles distribuidos con espacios abiertos
  const treeList = [
    { dx: 190, yOffset: -12, scale: 1.12, type: 'tallPine', main: '#7FA8D4', dark: '#4A79AC' },
    { dx: 255, yOffset: -18, scale: 1.05, type: 'branchy', main: '#95BCE4', dark: '#5B8DC2' },
    { dx: 430, yOffset: -14, scale: 1.20, type: 'round', main: '#7FA8D4', dark: '#4A79AC' },
    { dx: 790, yOffset: -4, scale: 1.08, type: 'widePine', main: '#95BCE4', dark: '#5B8DC2' },
    { dx: 1090, yOffset: -12, scale: 1.16, type: 'branchy', main: '#7FA8D4', dark: '#4A79AC' },
    { dx: 1270, yOffset: -16, scale: 1.22, type: 'tallPine', main: '#95BCE4', dark: '#5B8DC2' },
    { dx: 1335, yOffset: -10, scale: 1.06, type: 'round', main: '#7FA8D4', dark: '#4A79AC' }
  ];

  ctx.save();
  for (let base = -treePeriod; base <= width + treePeriod * 2; base += treePeriod) {
    treeList.forEach((t) => {
      const tx = base + t.dx - treeOffset;
      if (tx < -90 || tx > width + 90) return;
      drawVariedTree(tx, roadLineY + t.yOffset, t.scale, t.type, t.main, t.dark);
    });
  }
  ctx.restore();
}

function drawHighwayLamps(roadLineY) {
  const lampPeriod = 720;
  const lampOffset = (((state.worldX * 0.85) % lampPeriod) + lampPeriod) % lampPeriod;
  const poleTopY = roadLineY - 168;

  ctx.save();
  for (let lx = -lampPeriod; lx <= width + lampPeriod; lx += lampPeriod) {
    const px = lx - lampOffset;
    if (px < -100 || px > width + 100) continue;

    ctx.fillStyle = 'rgba(62, 82, 108, 0.88)';
    ctx.fillRect(px - 6, roadLineY - 4, 12, 4);

    ctx.strokeStyle = 'rgba(62, 82, 108, 0.88)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, roadLineY - 2);
    ctx.lineTo(px, poleTopY);
    ctx.lineTo(px + 32, poleTopY - 6);
    ctx.stroke();

    const glow = ctx.createRadialGradient(px + 32, poleTopY - 3, 1, px + 32, poleTopY - 3, 18);
    glow.addColorStop(0, 'rgba(255, 244, 198, 0.85)');
    glow.addColorStop(1, 'rgba(255, 244, 198, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(px + 32, poleTopY - 3, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 248, 220, 0.98)';
    ctx.beginPath();
    ctx.ellipse(px + 32, poleTopY - 3, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRoadAndLeftGradient(roadLineY, dashY) {
  const roadBottom = height;
  const roadGrad = ctx.createLinearGradient(0, roadLineY, 0, roadBottom);
  roadGrad.addColorStop(0, '#D6DFEA');
  roadGrad.addColorStop(0.22, '#C7D1DE');
  roadGrad.addColorStop(0.7, '#B8C4D4');
  roadGrad.addColorStop(1, '#AAB7C8');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, roadLineY, width, roadBottom - roadLineY);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(0, roadLineY, width, 2);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.fillRect(0, roadLineY + 18, width, 1.5);

  const dashPeriod = 140;
  const dashOffset = (((state.worldX * 0.85) % dashPeriod) + dashPeriod) % dashPeriod;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  for (let dx = -dashPeriod; dx <= width + dashPeriod; dx += dashPeriod) {
    ctx.fillRect(dx - dashOffset, dashY, 68, 3);
  }

  drawIllustratedMountains(roadLineY);
  drawRoadsideTrees(roadLineY);
  drawHighwayLamps(roadLineY);
}

function drawLeftTextOverlayVeil(roadLineY) {
  const leftEditorialWash = ctx.createLinearGradient(0, 0, width * 0.68, 0);
  leftEditorialWash.addColorStop(0, 'rgba(255, 255, 255, 0.97)');
  leftEditorialWash.addColorStop(0.42, 'rgba(255, 255, 255, 0.76)');
  leftEditorialWash.addColorStop(0.74, 'rgba(255, 255, 255, 0.24)');
  leftEditorialWash.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = leftEditorialWash;
  ctx.fillRect(0, 0, width * 0.68, height);

  const leftTextHalo = ctx.createRadialGradient(
    width * 0.19,
    height * 0.28,
    30,
    width * 0.21,
    height * 0.30,
    width * 0.42
  );
  leftTextHalo.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  leftTextHalo.addColorStop(0.68, 'rgba(255, 255, 255, 0.45)');
  leftTextHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = leftTextHalo;
  ctx.fillRect(0, 0, width * 0.62, roadLineY);
}

/* Almacén bajado (+64) para asentarse justo en el borde superior de la carretera */
function drawWarehouseDepartureYard(screenX, roadLineY) {
  const img = truckAssets.warehouseImg;
  if (!img || !img.complete || img.naturalWidth <= 0) return;

  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const drawH = Math.min(height * 0.36, 300);
  const drawW = drawH * (natW / natH);
  const xPos = screenX + (width < 960 ? 130 : 240);
  const yPos = roadLineY - drawH + 64;

  if (xPos > width + 420 || xPos + drawW < -420) return;
  ctx.drawImage(img, 0, 0, natW, natH, xPos, yPos, drawW, drawH);
}

function drawRealisticRobberyIntercept(screenX, laneY) {
  if (screenX < -520 || screenX > width + 520) return;
  const scale = width < 960 ? 0.92 : 1.15;

  ctx.save();
  ctx.translate(screenX, laneY);
  ctx.scale(scale, scale);

  ctx.save();
  ctx.translate(48, 0);
  if (truckAssets.suvLoaded && truckAssets.suvImg.naturalWidth > 0) {
    const natW = truckAssets.suvImg.naturalWidth;
    const natH = truckAssets.suvImg.naturalHeight;
    const drawW = 305;
    const drawH = drawW * (natH / natW);
    ctx.drawImage(truckAssets.suvImg, -drawW * 0.5, -drawH * 0.785, drawW, drawH);
  }
  ctx.restore();

  ctx.save();
  ctx.translate(-118, 2);
  if (truckAssets.thiefLoaded && truckAssets.thiefImg.naturalWidth > 0) {
    const natW = truckAssets.thiefImg.naturalWidth;
    const natH = truckAssets.thiefImg.naturalHeight;
    const drawH = 116;
    const drawW = drawH * (natW / natH);
    ctx.drawImage(truckAssets.thiefImg, -drawW * 0.5, -drawH * 0.95, drawW, drawH);
  }
  ctx.restore();

  ctx.restore();
}

function drawForegroundAccident(screenX, truckLaneY) {
  if (screenX < -720 || screenX > width + 720) return;
  if (!truckAssets.accidentLoaded || truckAssets.accidentImg.naturalWidth <= 0) return;

  const targetBottomY = height - 54;
  const lowerLaneY = Math.min(height - 46, Math.max(truckLaneY + 36, targetBottomY));
  const natW = truckAssets.accidentImg.naturalWidth;
  const natH = truckAssets.accidentImg.naturalHeight;
  const drawW = width < 960 ? 540 : 720;
  const drawH = drawW * (natH / natW);

  ctx.save();
  ctx.translate(screenX, lowerLaneY);
  ctx.drawImage(truckAssets.accidentImg, -drawW * 0.5, -drawH * 0.90, drawW, drawH);
  ctx.restore();
}

function drawMilestone(sceneIdx, screenX, roadLineY) {
  if (sceneIdx !== 3 && sceneIdx !== 4) return;

  ctx.save();
  ctx.translate(screenX, roadLineY);

  if (sceneIdx === 3 && truckAssets.gasStationLoaded && truckAssets.gasStationImg.naturalWidth > 0) {
    const stationOffsetX = width < 960 ? 390 : 540;
    const natW = truckAssets.gasStationImg.naturalWidth;
    const natH = truckAssets.gasStationImg.naturalHeight;
    const drawW = width < 960 ? 480 : 620;
    const drawH = drawW * (natH / natW);
    ctx.save();
    ctx.translate(stationOffsetX, 88);
    ctx.drawImage(truckAssets.gasStationImg, -drawW * 0.5, -drawH, drawW, drawH);
    ctx.restore();
  } else if (sceneIdx === 4 && truckAssets.aniaTowerLoaded && truckAssets.aniaTowerImg.naturalWidth > 0) {
    const towerOffsetX = width < 960 ? 340 : 480;
    const natW = truckAssets.aniaTowerImg.naturalWidth;
    const natH = truckAssets.aniaTowerImg.naturalHeight;
    const drawW = width < 960 ? 210 : 280;
    const drawH = drawW * (natH / natW);
    ctx.save();
    ctx.translate(towerOffsetX, 0);
    ctx.drawImage(truckAssets.aniaTowerImg, -drawW * 0.5, -drawH * 0.96, drawW, drawH);
    ctx.restore();
  }

  ctx.restore();
}

function drawMotumTruck(truckX, baseTruckY, wheelAngle, cabinPitch) {
  if (!truckAssets.bodyLoaded) return;

  const natW = truckAssets.bodyImg.naturalWidth || 2816;
  const natH = truckAssets.bodyImg.naturalHeight || 978;
  const drawW = width < 960 ? 440 : 680;
  const drawH = drawW * (natH / natW);
  const leftX = -drawW * 0.52;
  const topY = -drawH * 0.905;

  ctx.save();
  ctx.translate(truckX, baseTruckY);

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
    }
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

  if (width === 0 || height === 0) {
    resizeCanvas();
  }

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
    state.arrivalProgress = eased;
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
      state.arrivalProgress = 1;
      setUnitStoppedState(true);
    }
  } else {
    state.velocity = 0;
    state.cabinPitch += (0 - state.cabinPitch) * Math.min(dt * 7, 1);
    state.arrivalProgress = 1;
    setUnitStoppedState(true);
  }

  const cyclePos = ((state.worldX % LOOP_LENGTH) + LOOP_LENGTH) % LOOP_LENGTH;

  ctx.clearRect(0, 0, width, height);

  const roadLineY = Math.min(height - 125, Math.max(height * 0.67, 360));

  const skyGrad = ctx.createLinearGradient(0, 0, 0, roadLineY);
  skyGrad.addColorStop(0, '#BFD8F2');
  skyGrad.addColorStop(0.55, '#E4EFFA');
  skyGrad.addColorStop(1, '#F6F9FC');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  const baseTruckX = width < 960 ? width * 0.44 : Math.max(width * 0.47, 520);

  const travelOffset = state.isMoving
    ? Math.sin(state.arrivalProgress * Math.PI) * (width < 960 ? 85 : 140)
    : 0;
  const truckScreenX = baseTruckX + travelOffset;

  const movingFactor = Math.min(Math.abs(state.velocity) / 480, 1);
  const bounce = Math.sin(state.wheelAngle * 2) * 0.7 * movingFactor;

  const baseTruckY = roadLineY + 78 + bounce;
  const dashY = baseTruckY + 12;

  drawRoadAndLeftGradient(roadLineY, dashY);

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    for (let i = 3; i < SCENES.length; i++) {
      const milestoneWorldX = i * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
      const relX = milestoneWorldX - cyclePos;
      const screenX = baseTruckX + relX;

      if (screenX > -780 && screenX < width + 780) {
        drawMilestone(i, screenX, roadLineY);
      }
    }
  }

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const warehouseWorldX = cycleOffset * LOOP_LENGTH;
    const relX = warehouseWorldX - cyclePos;
    const screenX = baseTruckX + relX;
    drawWarehouseDepartureYard(screenX, roadLineY);
  }

  drawLeftTextOverlayVeil(roadLineY);

  drawMotumTruck(truckScreenX, baseTruckY, state.wheelAngle, state.cabinPitch);

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const robberyWorldX = 1 * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
    const relX = robberyWorldX - cyclePos;
    const screenX = baseTruckX + relX + (width < 960 ? 395 : 545);
    drawRealisticRobberyIntercept(screenX, baseTruckY);
  }

  for (let cycleOffset = -1; cycleOffset <= 1; cycleOffset++) {
    const accidentWorldX = 2 * SCENE_SPAN + cycleOffset * LOOP_LENGTH;
    const relX = accidentWorldX - cyclePos;
    const screenX = baseTruckX + relX + (width < 960 ? 350 : 510);
    drawForegroundAccident(screenX, baseTruckY);
  }

  updateHotspotsScreenPositions(truckScreenX, baseTruckY);

  requestAnimationFrame(animate);
}

let homeSceneInitialized = false;

function initHomeScene() {
  if (homeSceneInitialized) return;
  canvas =
    document.getElementById('motum-linear-canvas') ||
    document.querySelector('#threejs-canvas-container canvas') ||
    document.querySelector('canvas');
  hotspotsMount = document.getElementById('hotspot-buttons-mount');
  popoverEl = document.getElementById('hotspot-popover');

  if (!canvas) return;
  homeSceneInitialized = true;
  ctx = canvas.getContext('2d');
  if (!ctx) return;

  window.selectScene = selectScene;
  window.nextScene = nextScene;
  window.prevScene = prevScene;
  window.toggleHotspotPopover = toggleHotspotPopover;
  window.closeHotspotPopover = closeHotspotPopover;
  window.initHomeScene = initHomeScene;

  canvas.addEventListener('click', () => {
    if (selectedHotspotIndex !== null) {
      closeHotspotPopover();
    }
  });

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('load', resizeCanvas);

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