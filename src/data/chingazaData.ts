import { MEDIA_BASE } from '../config';

export type AppPage = 'inicio' | 'estandar';

export interface RenderAsset {
  id: string;
  fig: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  captionLeft?: string;
  captionRight?: string;
  notes?: string;
}

export const LOGOS = {
  onLight: `${MEDIA_BASE}/logo-sem.png`,
  onDark: `${MEDIA_BASE}/logo-sem-blanco.png`,
} as const;

export const IMAGES = {
  maestra: `${MEDIA_BASE}/maestra.jpg`,
  dron: `${MEDIA_BASE}/aerea-frontal.jpg`,
  cenital: `${MEDIA_BASE}/cenital.jpg`,
  corteLongitudinal: `${MEDIA_BASE}/corte-longitudinal.jpg`,
  corteMT: `${MEDIA_BASE}/corte-mt.jpg`,
  corteTR: `${MEDIA_BASE}/corte-transformador.jpg`,
  corteBT: `${MEDIA_BASE}/corte-bt.jpg`,
  corteConjunto: `${MEDIA_BASE}/seccion-conjunto.jpg`,
  otraUbicacion: `${MEDIA_BASE}/otro-sitio.jpg`,
  portada: `${MEDIA_BASE}/portada-aerea.jpg`,
} as const;

export const VIDEOS = {
  dron: {
    src: `${MEDIA_BASE}/video-dron.mp4`,
    poster: `${MEDIA_BASE}/poster-video-dron.jpg`,
  },
  recorrido: {
    src: `${MEDIA_BASE}/video-recorrido.mp4`,
    poster: `${MEDIA_BASE}/poster-video-recorrido.jpg`,
  },
  escalera: {
    src: `${MEDIA_BASE}/video-escalera.mp4`,
    poster: `${MEDIA_BASE}/poster-video-escalera.jpg`,
  },
  salaBt: {
    src: `${MEDIA_BASE}/video-sala-bt.mp4`,
    poster: `${MEDIA_BASE}/poster-video-sala-bt.jpg`,
  },
} as const;

export const TRANSITION_RENDERS: RenderAsset[] = [
  {
    id: 'fig-4-2',
    fig: 'FIG. 4-2 / AÉREA',
    title: 'Vista Aérea Frontal con Dron',
    subtitle: 'Emplazamiento en explanada de gravilla con acceso lateral',
    src: IMAGES.dron,
    alt: 'Vista aérea frontal con dron del shelter modular en el páramo',
    notes: 'Estructura metálica galvanizada elevada 1,50 m sobre 6 pedestales puntuales de concreto armado.',
  },
  {
    id: 'fig-4-3',
    fig: 'FIG. 4-3 / CENITAL',
    title: 'Vista Cenital sin Cubierta',
    subtitle: 'Distribución tripartita de 24,00 m² en planta (8,00 × 3,00 m)',
    src: IMAGES.cenital,
    alt: 'Vista cenital sin cubierta mostrando las tres salas interiores',
    notes: 'Separación física estanca entre Media Tensión (izquierda), Cámara Transformador (centro) y Baja Tensión (derecha).',
  },
  {
    id: 'fig-4-10',
    fig: 'FIG. 4-10 / PORTADA',
    title: 'Integración en Corredor Lagunar',
    subtitle: 'Despliegue escalonado a lo largo de la vía interna de servicio',
    src: IMAGES.portada,
    alt: 'Vista aérea del Páramo de Chingaza con tres shelters, vía y lagunas',
    notes: 'Programa de 19 nodos eléctricos interconectados preservando los cuerpos de agua y turberas altoandinas.',
  },
  {
    id: 'fig-4-9',
    fig: 'FIG. 4-9 / SITIO ALT.',
    title: 'Emplazamiento Alterno de Alta Montaña',
    subtitle: 'Adaptación sobre ladera rocosa con frailejones intactos',
    src: IMAGES.otraUbicacion,
    alt: 'Shelter en emplazamiento alterno rodeado de frailejones',
    notes: 'Mismo volumen estándar replicable en topografías variables sin excavación masiva ni losas continuas.',
  },
  {
    id: 'fig-4-1',
    fig: 'FIG. 4-1 / MAESTRA',
    title: 'Elevación Maestra del Conjunto',
    subtitle: 'Acabado exterior RAL 9002 y barandas de seguridad RAL 1021',
    src: IMAGES.maestra,
    alt: 'Elevación maestra destacada del shelter en el Páramo de Chingaza',
    notes: 'Cubierta a una sola agua con pendiente 7° diseñada para evacuación pluvial y cargas de viento de 120 km/h.',
  },
];

export interface CompartmentCard {
  index: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  specLeft: string;
  specRight: string;
  fig: string;
}

export const COMPARTMENTS: CompartmentCard[] = [
  {
    index: '01',
    title: 'Media tensión',
    description: '4 celdas CHINT 12 kV AIS, acometida enterrada desde la caja CS276-1 del poste;',
    src: IMAGES.corteMT,
    alt: 'Corte transversal sala de media tensión con celdas 12 kV',
    specLeft: 'VOLTAJE: 12 kV',
    specRight: 'TECNOLOGÍA: AIS',
    fig: 'CORTE A-A’ / MEDIA TENSIÓN',
  },
  {
    index: '02',
    title: 'Transformador',
    description: '630 kVA en sala propia, con puertas dobles de celosía;',
    src: IMAGES.corteTR,
    alt: 'Corte transversal cámara del transformador de 630 kVA',
    specLeft: 'POTENCIA: 630 kVA',
    specRight: 'VENTILACIÓN NATURAL',
    fig: 'CORTE B-B’ / TRANSFORMADOR',
  },
  {
    index: '03',
    title: 'Baja tensión',
    description: '4 tableros de 2,0 × 0,8 × 0,8 m, salida por canaleta vertical a la caja CS276-1.',
    src: IMAGES.corteBT,
    alt: 'Corte transversal sala de baja tensión con cuatro tableros',
    specLeft: 'DIMENSIONES: 2.0×0.8×0.8 m',
    specRight: 'SALIDA SUBTERRÁNEA',
    fig: 'CORTE C-C’ / BAJA TENSIÓN',
  },
];

export interface ProgramMetric {
  label: string;
  value: string;
  unit?: string;
  sublabel?: string;
}

export const PROGRAM_METRICS: ProgramMetric[] = [
  { label: 'Shelters', value: '19' },
  { label: 'Capacidad Total', value: '11,97', sublabel: 'MVA (19 × 630 kVA)' },
  { label: 'Por Shelter', value: '630', unit: 'kVA' },
  { label: 'Media Tensión', value: '12', unit: 'kV' },
  { label: 'Planta', value: '8 × 3', unit: 'm' },
  { label: 'Elevación', value: '1,5', unit: 'm' },
];

export interface ConnectionPin {
  id: string;
  title: string;
  description: string;
  shortTag: string;
  top: string;
  left: string;
}

export const CONNECTION_PINS: ConnectionPin[] = [
  {
    id: '01',
    title: 'Poste y caja CS276-1',
    description: 'Llegada de la red al pie del poste, a la izquierda del shelter; acometida primaria protegida.',
    shortTag: 'ACOMETIDA PRIMARIA 12 kV',
    top: '74%',
    left: '15%',
  },
  {
    id: '02',
    title: 'Ductos de media tensión',
    description: 'Enterrados bajo gravilla, afloran bajo el extremo izquierdo directamente en la sala de MT.',
    shortTag: 'BANCO DE DUCTOS SUBTERRÁNEO',
    top: '74%',
    left: '25%',
  },
  {
    id: '03',
    title: 'Pedestales de concreto',
    description: 'Soportan la estructura metálica elevada 1,5 m minimizando la compactación del suelo natural.',
    shortTag: 'CIMENTACIÓN PUNTUAL +1,50 M',
    top: '76%',
    left: '47%',
  },
  {
    id: '04',
    title: 'Canaleta vertical de BT',
    description: 'Baja desde el piso de la sala de baja tensión acoplada limpiamente a la subestructura metálica.',
    shortTag: 'BAJANTE ESTANCA DE BT',
    top: '65%',
    left: '80%',
  },
  {
    id: '05',
    title: 'Caja CS276-1 de BT',
    description: 'Ubicada en el costado derecho, dispuesta a ras del terreno para salida hacia usuarios finales.',
    shortTag: 'CAJA DE INSPECCIÓN DERECHA',
    top: '78%',
    left: '89%',
  },
];

export interface WalkthroughVideoCard {
  id: string;
  index: string;
  title: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

export const WALKTHROUGH_CARDS: WalkthroughVideoCard[] = [
  {
    id: 'recorrido-lateral',
    index: '01 / SECUENCIA',
    title: 'Recorrido lateral',
    description: 'De la acometida de media tensión a la salida de baja tensión;',
    videoSrc: VIDEOS.recorrido.src,
    posterSrc: VIDEOS.recorrido.poster,
    alt: 'Recorrido transversal desde media tensión hasta baja tensión',
  },
  {
    id: 'llegada',
    index: '02 / ACCESO',
    title: 'Llegada',
    description: 'Plataforma de grating negro de 8 m con barandas amarillas y escalera paralela a la fachada;',
    videoSrc: VIDEOS.escalera.src,
    posterSrc: VIDEOS.escalera.poster,
    alt: 'Plataforma de llegada con grating negro y barandas amarillas',
  },
  {
    id: 'sala-bt',
    index: '03 / OPERACIÓN',
    title: 'Sala de baja tensión',
    description: 'Cuatro tableros con puerta doble y puerta de personal para maniobras seguras.',
    videoSrc: VIDEOS.salaBt.src,
    posterSrc: VIDEOS.salaBt.poster,
    alt: 'Sala de baja tensión con cuatro tableros y acceso de personal',
  },
];

export type ShelterSector = 'Todos' | 'Norte' | 'Central' | 'Sur';

export interface ShelterSite {
  code: string;
  name: string;
  sector: Exclude<ShelterSector, 'Todos'>;
  altitudeM: number;
  coordinates: string;
  capacityKva: number;
  voltageKv: string;
  environmentNote: string;
  previewImg: string;
}

export const SHELTER_SITES: ShelterSite[] = [
  { code: 'S-01', name: 'Chingaza Norte · Siecha', sector: 'Norte', altitudeM: 3420, coordinates: "04°45'18\"N 73°51'04\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Zona de bosque altoandino y transición a pajonal.', previewImg: IMAGES.maestra },
  { code: 'S-02', name: 'Paso de La Calera', sector: 'Norte', altitudeM: 3390, coordinates: "04°44'02\"N 73°50'12\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Explanada adyacente a vía de servicio existente.', previewImg: IMAGES.dron },
  { code: 'S-03', name: 'Sector Palacios', sector: 'Norte', altitudeM: 3455, coordinates: "04°42'49\"N 73°49'30\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Alta exposición eólica; anclaje reforzado 120 km/h.', previewImg: IMAGES.otraUbicacion },
  { code: 'S-04', name: 'Chingaza Central', sector: 'Central', altitudeM: 3480, coordinates: "04°31'12\"N 73°45'22\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Nodo principal de interconexión frente al valle lagunar.', previewImg: IMAGES.maestra },
  { code: 'S-05', name: 'Embalse Chuza Norte', sector: 'Central', altitudeM: 3510, coordinates: "04°32'40\"N 73°44'15\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Borde perimetral con drenaje natural hacia escorrentía.', previewImg: IMAGES.portada },
  { code: 'S-06', name: 'Bocatoma Chuza', sector: 'Central', altitudeM: 3495, coordinates: "04°33'05\"N 73°43'51\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Cimentación sobre sustrato rocoso con 6 pedestales.', previewImg: IMAGES.dron },
  { code: 'S-07', name: 'Valle de los Frailejones', sector: 'Central', altitudeM: 3540, coordinates: "04°34'18\"N 73°43'10\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Aislamiento perimetral estricto para flora endémica.', previewImg: IMAGES.otraUbicacion },
  { code: 'S-08', name: 'Laguna Seca', sector: 'Central', altitudeM: 3585, coordinates: "04°35'01\"N 73°42'38\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Neblina densa permanente; sellado hermético IP65.', previewImg: IMAGES.portada },
  { code: 'S-09', name: 'Quebrada La Playa', sector: 'Norte', altitudeM: 3360, coordinates: "04°41'14\"N 73°48'44\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Desnivel lateral compensado en columnas metálicas.', previewImg: IMAGES.otraUbicacion },
  { code: 'S-10', name: 'Monterredondo Acceso', sector: 'Central', altitudeM: 3340, coordinates: "04°37'52\"N 73°43'19\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Punto de control operativo y telemetría centralizada.', previewImg: IMAGES.maestra },
  { code: 'S-11', name: 'Lagunas de Buitrago', sector: 'Norte', altitudeM: 3610, coordinates: "04°40'31\"N 73°47'05\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Cota superior con protección anticondensación activa.', previewImg: IMAGES.portada },
  { code: 'S-12', name: 'Alto de Piedras Gordas', sector: 'Central', altitudeM: 3640, coordinates: "04°36'27\"N 73°41'58\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Plataforma elevada 1,5 m sobre lecho de grava.', previewImg: IMAGES.dron },
  { code: 'S-13', name: 'Cuchilla de San Juanito', sector: 'Sur', altitudeM: 3470, coordinates: "04°29'11\"N 73°40'42\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Vertiente hacia el departamento del Meta.', previewImg: IMAGES.otraUbicacion },
  { code: 'S-14', name: 'Río Blanco Alto', sector: 'Sur', altitudeM: 3380, coordinates: "04°28'44\"N 73°39'50\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Cunetas perimetrales de grava sin concreto continuo.', previewImg: IMAGES.maestra },
  { code: 'S-15', name: 'Laguna de Chingaza Sur', sector: 'Sur', altitudeM: 3520, coordinates: "04°27'19\"N 73°44'02\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Acometida subterránea de 12 kV bajo sendero técnico.', previewImg: IMAGES.portada },
  { code: 'S-16', name: 'Páramo de San Luis', sector: 'Sur', altitudeM: 3560, coordinates: "04°26'50\"N 73°42'18\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Montaje 100% en seco con piezas preensambladas.', previewImg: IMAGES.dron },
  { code: 'S-17', name: 'Sector Fómeque', sector: 'Sur', altitudeM: 3320, coordinates: "04°29'58\"N 73°46'11\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Transición de subpáramo; mínima huella constructiva.', previewImg: IMAGES.otraUbicacion },
  { code: 'S-18', name: 'Cordillera de los Órganos', sector: 'Central', altitudeM: 3675, coordinates: "04°34'55\"N 73°41'12\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Cota máxima del programa; estructura atornillada.', previewImg: IMAGES.maestra },
  { code: 'S-19', name: 'Subestación Terminal Meta', sector: 'Sur', altitudeM: 3350, coordinates: "04°25'33\"N 73°38'29\"W", capacityKva: 630, voltageKv: '12 kV / 440 V', environmentNote: 'Cierre de anillo eléctrico del Parque Nacional Natural.', previewImg: IMAGES.portada },
];

export const ENVIRONMENT_POINTS = [
  {
    code: '01 / DRENAJE',
    text: 'Explanada de gravilla del tamaño justo, con cunetas de drenaje;',
  },
  {
    code: '02 / ESTRUCTURA',
    text: 'Estructura elevada 1,5 m sobre pedestales de concreto;',
  },
  {
    code: '03 / CANALIZACIONES',
    text: 'Ductos de media tensión enterrados y cajas a ras del terreno;',
  },
  {
    code: '04 / CONSERVACIÓN',
    text: 'Fuera de la explanada, el páramo queda intacto.',
  },
];

export interface CenitalMarker {
  id: string;
  tag: string;
  title: string;
  moduleLabel: string;
  moduleTitle: string;
  moduleDescription: string;
  top: string;
  left: string;
  accentSquare: 'dark' | 'yellow';
}

export const CENITAL_MARKERS: CenitalMarker[] = [
  {
    id: '01',
    tag: 'SALA 01 · MT',
    title: '4 Celdas CHINT 12 kV AIS',
    moduleLabel: 'MÓDULO 01',
    moduleTitle: 'Media Tensión',
    moduleDescription:
      'Alojamiento de 4 celdas CHINT de 12 kV en configuración AIS. Canalizaciones protegidas y acceso independiente sellado contra condensación y vientos páramo.',
    top: '38%',
    left: '29%',
    accentSquare: 'dark',
  },
  {
    id: '02',
    tag: 'CÁMARA 02 · TR',
    title: 'Transformador 630 kVA',
    moduleLabel: 'MÓDULO 02',
    moduleTitle: 'Cámara Transformador',
    moduleDescription:
      'Unidad encapsulada de 630 kVA aislada por mamparas cortafuego. Sistema de ventilación cruzada con filtros de partículas para retención de neblina húmeda.',
    top: '44%',
    left: '49%',
    accentSquare: 'yellow',
  },
  {
    id: '03',
    tag: 'SALA 03 · BT',
    title: '4 Tableros Modulares BT',
    moduleLabel: 'MÓDULO 03',
    moduleTitle: 'Baja Tensión',
    moduleDescription:
      'Conjunto de 4 tableros modulares con salida subterránea vertical directa. Compuerta de servicio y acceso ergonómico para cuadrillas de mantenimiento.',
    top: '38%',
    left: '68%',
    accentSquare: 'dark',
  },
];

export interface SpecRow {
  label: string;
  value: string;
  column: 'left' | 'right';
}

export const TECHNICAL_SPECS: SpecRow[] = [
  { label: 'Dimensiones en planta', value: '8,00 m (largo) × 3,00 m (ancho)', column: 'left' },
  { label: 'Configuración de techo', value: 'Cubierta a una sola agua con pendiente 7°', column: 'left' },
  { label: 'Elevación de plataforma', value: '1,50 m sobre pedestales de hormigón armado', column: 'left' },
  { label: 'Acabado exterior / Color', value: 'Pintura electrostática RAL 9002 (Blanco grisáceo)', column: 'left' },
  { label: 'Celdas de Media Tensión', value: '4 Celdas CHINT 12 kV aisladas en aire (AIS)', column: 'left' },
  { label: 'Capacidad Transformación', value: '630 kVA trifásico en cámara ventilada', column: 'right' },
  { label: 'Tableros de Baja Tensión', value: '4 Tableros 2,0 × 0,8 × 0,8 m (Puerta doble)', column: 'right' },
  { label: 'Acceso de personal', value: 'Puerta peatonal estanca con barra antipánico', column: 'right' },
  { label: 'Plataforma perimetral', value: 'Grating antideslizante negro 8 m + Baranda RAL 1021', column: 'right' },
  { label: 'Escalera de maniobra', value: 'Paralela a fachada, ascenso Der → Izq', column: 'right' },
];

export interface CrossSectionItem {
  id: string;
  cutCode: string;
  title: string;
  shortSpec: string;
  description: string;
  src: string;
  alt: string;
}

export const CROSS_SECTIONS: CrossSectionItem[] = [
  {
    id: 'corte-aa',
    cutCode: "CORTE A-A'",
    title: 'Sala de Media Tensión',
    shortSpec: '12 kV AIS',
    description:
      'Acometida subterránea canalizada tipo CS276-1 hacia caja de inspección de ladrillo vitrificado. Separación física completa de las celdas AIS para seguridad en maniobra de línea.',
    src: IMAGES.corteMT,
    alt: 'Corte transversal de la sala de media tensión con celdas de 12 kV y acometida subterránea CS276-1',
  },
  {
    id: 'corte-bb',
    cutCode: "CORTE B-B'",
    title: 'Cámara de Transformación',
    shortSpec: '630 kVA',
    description:
      'Ventilación perimetral con laberinto de retención pluvial. La unidad de 630 kVA reposa sobre bancada antivibratoria desacoplada de la estructura exterior de soporte.',
    src: IMAGES.corteTR,
    alt: 'Corte transversal de la cámara de transformación de 630 kVA con ventilación natural',
  },
  {
    id: 'corte-cc',
    cutCode: "CORTE C-C'",
    title: 'Distribución Baja Tensión',
    shortSpec: '4 TABLEROS',
    description:
      'Salida vertical mediante canalización estanca hacia fosa de distribución. Tableros con puertas dobles de apertura a 180° y pasillo reglamentario de 1,20 m libres.',
    src: IMAGES.corteBT,
    alt: 'Corte transversal de la sala de distribución de baja tensión y fosa de cables vertical',
  },
];

export interface StandardVideoItem {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

export const STANDARD_VIDEOS: StandardVideoItem[] = [
  {
    id: 'vid-escalera',
    title: 'Escalera y Plataforma Exterior',
    description:
      'Acceso lateral por escalera metálica paralela y recorrido completo sobre plataforma de grating galvanizado negro con baranda de seguridad RAL 1021.',
    videoSrc: VIDEOS.escalera.src,
    posterSrc: VIDEOS.escalera.poster,
    alt: 'Recorrido sobre la plataforma y escaleras de acceso al shelter',
  },
  {
    id: 'vid-bt',
    title: 'Operación Sala de Baja Tensión',
    description:
      'Operación de compuertas dobles y acceso de personal para inspección y maniobra de los 4 tableros de baja tensión en condiciones climáticas adversas.',
    videoSrc: VIDEOS.salaBt.src,
    posterSrc: VIDEOS.salaBt.poster,
    alt: 'Recorrido interior en la sala de baja tensión',
  },
];
