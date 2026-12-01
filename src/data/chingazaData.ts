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
    subtitle: 'Emplazamiento en explanada de gravilla con cunetas',
    src: IMAGES.dron,
    alt: 'Vista aérea frontal con dron del shelter en el páramo',
    notes: 'Estructura metálica elevada 1,5 m sobre pedestales de concreto.',
  },
  {
    id: 'fig-4-3',
    fig: 'FIG. 4-3 / CENITAL',
    title: 'Vista Cenital sin Cubierta',
    subtitle: 'Distribución en planta de 8 × 3 m (24 m²)',
    src: IMAGES.cenital,
    alt: 'Vista cenital sin cubierta mostrando las tres salas interiores',
    notes: 'Separación física entre media tensión (izquierda), transformador (centro) y baja tensión (derecha).',
  },
  {
    id: 'fig-4-10',
    fig: 'FIG. 4-10 / PORTADA',
    title: 'Vista Aérea de Portada',
    subtitle: 'Tres shelters sobre explanada de gravilla junto a la vía y las lagunas',
    src: IMAGES.portada,
    alt: 'Vista aérea del Páramo de Chingaza con tres shelters, vía y lagunas',
    notes: 'Programa de 19 shelters idénticos instalados en distintos sitios del páramo de Chingaza.',
  },
  {
    id: 'fig-4-9',
    fig: 'FIG. 4-9 / OTRO SITIO',
    title: 'Emplazamiento Alterno',
    subtitle: 'Mismo shelter estándar sobre otro punto del páramo',
    src: IMAGES.otraUbicacion,
    alt: 'Shelter en otro emplazamiento del páramo rodeado de vegetación',
    notes: 'Mismo volumen de 8 × 3 m sobre estructura metálica elevada 1,5 m y pedestales de concreto.',
  },
  {
    id: 'fig-4-1',
    fig: 'FIG. 4-1 / MAESTRA',
    title: 'Elevación Maestra del Conjunto',
    subtitle: 'Color RAL 9002 y plataforma de grating negro de 8 m con barandas amarillas',
    src: IMAGES.maestra,
    alt: 'Elevación maestra del shelter en el Páramo de Chingaza',
    notes: 'Techo a una agua, escalera paralela a la fachada y elevación de 1,5 m sobre estructura metálica y pedestales de concreto.',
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
    description: '4 celdas CHINT 12 kV AIS, con ductos de media tensión enterrados desde el poste con caja CS276-1.',
    src: IMAGES.corteMT,
    alt: 'Corte transversal sala de media tensión con 4 celdas CHINT 12 kV AIS',
    specLeft: 'VOLTAJE: 12 kV',
    specRight: '4 CELDAS CHINT AIS',
    fig: 'CORTE A-A’ / MEDIA TENSIÓN',
  },
  {
    index: '02',
    title: 'Transformador',
    description: 'Transformador de 630 kVA en sala propia dentro del módulo central.',
    src: IMAGES.corteTR,
    alt: 'Corte transversal cámara del transformador de 630 kVA',
    specLeft: 'POTENCIA: 630 kVA',
    specRight: 'SALA PROPIA',
    fig: 'CORTE B-B’ / TRANSFORMADOR',
  },
  {
    index: '03',
    title: 'Baja tensión',
    description: '4 tableros de 2,0 × 0,8 × 0,8 m con puerta doble, puerta de personal y salida por canaleta vertical a la caja CS276-1.',
    src: IMAGES.corteBT,
    alt: 'Corte transversal sala de baja tensión con cuatro tableros',
    specLeft: 'DIMENSIONES: 2,0 × 0,8 × 0,8 m',
    specRight: 'CANALETA VERTICAL A CAJA CS276-1',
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
    description: 'Poste con caja CS276-1 para llegada de la acometida de media tensión.',
    shortTag: 'POSTE CON CAJA CS276-1',
    top: '74%',
    left: '15%',
  },
  {
    id: '02',
    title: 'Ductos de media tensión',
    description: 'Ductos de media tensión enterrados bajo la explanada de gravilla hasta la sala de MT.',
    shortTag: 'DUCTOS DE MT ENTERRADOS',
    top: '74%',
    left: '25%',
  },
  {
    id: '03',
    title: 'Pedestales de concreto',
    description: 'Soportan la estructura metálica elevada 1,5 m sobre la explanada de gravilla con cunetas.',
    shortTag: 'ESTRUCTURA ELEVADA 1,5 M',
    top: '76%',
    left: '47%',
  },
  {
    id: '04',
    title: 'Canaleta vertical de BT',
    description: 'Canaleta vertical de baja tensión que baja desde la sala de BT junto a la estructura metálica.',
    shortTag: 'CANALETA VERTICAL DE BT',
    top: '65%',
    left: '80%',
  },
  {
    id: '05',
    title: 'Caja CS276-1 de BT',
    description: 'Caja CS276-1 de baja tensión ubicada a ras del terreno en el costado derecho.',
    shortTag: 'CAJA CS276-1 A RAS DEL TERRENO',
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
    description: 'De la acometida de media tensión a la salida de baja tensión.',
    videoSrc: VIDEOS.recorrido.src,
    posterSrc: VIDEOS.recorrido.poster,
    alt: 'Recorrido lateral desde media tensión hasta baja tensión',
  },
  {
    id: 'llegada',
    index: '02 / ACCESO',
    title: 'Llegada',
    description: 'Plataforma de grating negro de 8 m con barandas amarillas y escalera paralela a la fachada.',
    videoSrc: VIDEOS.escalera.src,
    posterSrc: VIDEOS.escalera.poster,
    alt: 'Plataforma de grating negro de 8 m con barandas amarillas y escalera paralela a la fachada',
  },
  {
    id: 'sala-bt',
    index: '03 / OPERACIÓN',
    title: 'Sala de baja tensión',
    description: '4 tableros de 2,0 × 0,8 × 0,8 m con puerta doble y puerta de personal.',
    videoSrc: VIDEOS.salaBt.src,
    posterSrc: VIDEOS.salaBt.poster,
    alt: 'Sala de baja tensión con cuatro tableros y puerta de personal',
  },
];

export const ENVIRONMENT_POINTS = [
  {
    code: '01 / EXPLANADA',
    text: 'Explanada de gravilla con cunetas.',
  },
  {
    code: '02 / ESTRUCTURA',
    text: 'Elevado 1,5 m sobre estructura metálica y pedestales de concreto.',
  },
  {
    code: '03 / CANALIZACIONES',
    text: 'Ductos de media tensión enterrados y caja CS276-1 de BT a ras del terreno.',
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
      '4 celdas CHINT 12 kV AIS conectadas mediante ductos de media tensión enterrados desde el poste con caja CS276-1.',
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
      'Transformador de 630 kVA ubicado en el compartimento central del shelter de 8 × 3 m.',
    top: '44%',
    left: '49%',
    accentSquare: 'yellow',
  },
  {
    id: '03',
    tag: 'SALA 03 · BT',
    title: '4 Tableros de BT',
    moduleLabel: 'MÓDULO 03',
    moduleTitle: 'Baja Tensión',
    moduleDescription:
      '4 tableros de BT de 2,0 × 0,8 × 0,8 m con puerta doble, puerta de personal y salida por canaleta vertical hacia la caja CS276-1 a ras del terreno.',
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
  { label: 'Programa', value: '19 shelters idénticos', column: 'left' },
  { label: 'Dimensiones en planta', value: '8 × 3 m', column: 'left' },
  { label: 'Techo', value: 'Techo a una agua', column: 'left' },
  { label: 'Elevación y soporte', value: '1,5 m sobre estructura metálica y pedestales de concreto', column: 'left' },
  { label: 'Color exterior', value: 'RAL 9002', column: 'left' },
  { label: 'Media tensión', value: '4 celdas CHINT 12 kV AIS', column: 'right' },
  { label: 'Transformación', value: 'Transformador de 630 kVA', column: 'right' },
  { label: 'Baja tensión', value: '4 tableros de 2,0 × 0,8 × 0,8 m con puerta doble + puerta de personal', column: 'right' },
  { label: 'Plataforma y escalera', value: 'Grating negro de 8 m con barandas amarillas · Escalera paralela a la fachada', column: 'right' },
  { label: 'Conexiones y sitio', value: 'Poste con caja CS276-1 · Ductos MT enterrados · Canaleta vertical BT · Caja CS276-1 a ras · Explanada de gravilla con cunetas', column: 'right' },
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
      '4 celdas CHINT 12 kV AIS alimentadas por ductos de media tensión enterrados desde el poste con caja CS276-1.',
    src: IMAGES.corteMT,
    alt: 'Corte transversal de la sala de media tensión con 4 celdas CHINT 12 kV AIS',
  },
  {
    id: 'corte-bb',
    cutCode: "CORTE B-B'",
    title: 'Cámara de Transformación',
    shortSpec: '630 kVA',
    description:
      'Transformador de 630 kVA instalado en el compartimento central del shelter, elevado 1,5 m sobre estructura metálica y pedestales de concreto.',
    src: IMAGES.corteTR,
    alt: 'Corte transversal de la cámara del transformador de 630 kVA',
  },
  {
    id: 'corte-cc',
    cutCode: "CORTE C-C'",
    title: 'Distribución Baja Tensión',
    shortSpec: '4 TABLEROS',
    description:
      '4 tableros de BT de 2,0 × 0,8 × 0,8 m con puerta doble, puerta de personal y salida por canaleta vertical hacia la caja CS276-1 de BT a ras del terreno.',
    src: IMAGES.corteBT,
    alt: 'Corte transversal de la sala de baja tensión con cuatro tableros y canaleta vertical',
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
      'Escalera paralela a la fachada y plataforma de grating negro de 8 m con barandas amarillas.',
    videoSrc: VIDEOS.escalera.src,
    posterSrc: VIDEOS.escalera.poster,
    alt: 'Recorrido por la escalera paralela a la fachada y la plataforma de grating negro con barandas amarillas',
  },
  {
    id: 'vid-bt',
    title: 'Operación Sala de Baja Tensión',
    description:
      '4 tableros de BT de 2,0 × 0,8 × 0,8 m con puerta doble y puerta de personal.',
    videoSrc: VIDEOS.salaBt.src,
    posterSrc: VIDEOS.salaBt.poster,
    alt: 'Recorrido interior en la sala de baja tensión con cuatro tableros y puerta de personal',
  },
];

export interface RayosXCallout {
  id: string;
  label: string;
  x: number;
  y: number;
}

export const RAYOS_X_CALLOUTS: RayosXCallout[] = [
  {
    id: 'celdas-mt',
    label: '4 celdas CHINT 12 kV AIS',
    x: 34,
    y: 45,
  },
  {
    id: 'transformador',
    label: 'Transformador 630 kVA',
    x: 51,
    y: 46,
  },
  {
    id: 'tableros-bt',
    label: '4 tableros de BT · 2,0 × 0,8 × 0,8 m',
    x: 63,
    y: 44,
  },
];

