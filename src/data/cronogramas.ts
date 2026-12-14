import { CloudRain, Cylinder, Factory, Footprints, Layers, Shovel, Timer, Truck, Users, Volume2, type LucideIcon } from 'lucide-react';
import { MEDIA_BASE } from '../config';

// Cronogramas de UN sitio (subestación Bodega Palacio), tomados del documento comparativo.
// Convencional: punto medio del rango de 19–28 semanas de obra en el sitio.
// Shelter: 5,5 semanas de trabajo en el sitio (≈1,3 meses); la fabricación y el FAT van en planta.

// Semanas por mes calendario (365,25 / 12 / 7).
export const SEMANAS_POR_MES = 365.25 / 12 / 7;

export interface Etapa {
  id: string;
  nombre: string;
  hito: string;
  ini: number;
  fin: number;
}

export interface Contador {
  id: string;
  icon: LucideIcon;
  label: string;
  detalle: string;
  unidad: string;
  total: number;
  // [semana, valor acumulado]; entre nudos el valor avanza de forma lineal.
  tramos: [number, number][];
}

export interface Cronograma {
  id: string;
  rotulo: string;
  titulo: string;
  texto: string;
  video: { desktop: string; movil: string; poster: string };
  videoAria: string;
  // [segundo del video, semana de obra]; cada nudo es el final de una etapa en el video.
  videoNudos: [number, number][];
  etapas: Etapa[];
  semanaFin: number;
  mesesEscala: number;
  marcasMeses: number[];
  // Franja rayada tras el fin (alargue posible), en semanas.
  franjaHasta?: number;
  leyenda: { texto: string; icono?: LucideIcon };
  fin: { titulo: string; nota: string; icono: LucideIcon };
  acento: string;
  chip: string;
  contadores: Contador[];
  nota: string;
}

export const CRONO_CONVENCIONAL: Cronograma = {
  id: 'convencional',
  rotulo: '10.5 / La obra convencional, semana a semana',
  titulo: 'Más de cinco meses de obra en cada sitio.',
  texto:
    'Un sitio, del páramo intacto a la energización. La escala corre sola; arrástrala o toca un hito para recorrer la obra y ver cómo se acumula su huella.',
  video: {
    desktop: `${MEDIA_BASE}/obra-convencional-cronograma.mp4`,
    movil: `${MEDIA_BASE}/obra-convencional-cronograma-720.mp4`,
    poster: `${MEDIA_BASE}/obra-convencional-cronograma-poster.webp`,
  },
  videoAria: 'Obra convencional de una subestación en el páramo, del terreno intacto a la energización',
  // páramo → descapote → placa → estructura → obra gris → pintura → entrega
  videoNudos: [
    [0, 0],
    [7.8125, 1.5],
    [15.4375, 5],
    [23.0625, 10],
    [30.6875, 13.5],
    [38.3125, 16],
    [46.125, 23.5],
  ],
  etapas: [
    { id: 'descapote', nombre: 'Movilización y descapote', hito: 'Descapote', ini: 0, fin: 1.5 },
    { id: 'cimentacion', nombre: 'Excavación y cimentación', hito: 'Cimentación', ini: 1.5, fin: 5 },
    { id: 'estructura', nombre: 'Estructura y curado', hito: 'Estructura', ini: 5, fin: 10 },
    { id: 'mamposteria', nombre: 'Mampostería y cubierta', hito: 'Cubierta', ini: 10, fin: 13.5 },
    { id: 'acabados', nombre: 'Acabados y puertas', hito: 'Acabados', ini: 13.5, fin: 16 },
    { id: 'montaje', nombre: 'Montaje electromecánico', hito: 'Montaje', ini: 16, fin: 21 },
    { id: 'pruebas', nombre: 'Pruebas y energización', hito: 'Energización', ini: 21, fin: 23.5 },
  ],
  semanaFin: 23.5,
  mesesEscala: 7,
  marcasMeses: [0, 1, 2, 3, 4, 5, 6, 7],
  franjaHasta: 28,
  leyenda: { texto: 'Lluvia y frío: hasta la semana 28 (≈6,4 meses)' },
  fin: { titulo: 'Sitio energizado', nota: 'Con lluvia y frío, la obra puede llegar a la semana 28.', icono: CloudRain },
  acento: '#F26B4F',
  chip: 'Render conceptual · obra convencional',
  contadores: [
    { id: 'descapote', icon: Layers, label: 'Descapote', detalle: 'Capa vegetal de 0,40 m', unidad: 'm³', total: 28, tramos: [[0, 0], [1.5, 28]] },
    { id: 'excavacion', icon: Shovel, label: 'Excavación total', detalle: 'Incluye el descapote', unidad: 'm³', total: 77, tramos: [[0, 0], [1.5, 28], [5, 77]] },
    { id: 'dias-persona', icon: Users, label: 'Días-persona', detalle: 'Cuadrilla de 8–10 personas', unidad: '', total: 1230, tramos: [[0, 0], [23.5, 1230]] },
    { id: 'viajes', icon: Truck, label: 'Viajes pesados', detalle: 'Volquetas, mixer y materiales', unidad: '', total: 32, tramos: [[0, 0], [23.5, 32]] },
    { id: 'concreto', icon: Cylinder, label: 'Concreto vaciado', detalle: 'En 5 vaciados', unidad: 'm³', total: 29, tramos: [[1.5, 0], [16, 29]] },
    { id: 'suelo', icon: Footprints, label: 'Suelo intervenido', detalle: 'Permanente', unidad: 'm²', total: 94, tramos: [[0, 0], [1.5, 70], [5, 94]] },
    { id: 'ruido', icon: Volume2, label: 'Días con ruido', detalle: '5,5 días por semana', unidad: '', total: 129, tramos: [[0, 0], [23.5, 129]] },
  ],
  nota:
    'Cronograma estimado de un sitio con obra convencional (Bodega Palacio): punto medio del rango de 19–28 semanas. Los contadores avanzan de forma lineal dentro de las etapas en que ocurre cada actividad y terminan en las cifras por sitio de la tabla. Video: render conceptual.',
};

export const CRONO_SHELTER: Cronograma = {
  id: 'shelter',
  rotulo: '10.6 / El shelter, semana a semana',
  titulo: 'Poco más de un mes de obra en cada sitio.',
  texto:
    'Un sitio, del páramo intacto a la energización. El shelter llega fabricado y probado en planta; en el sitio quedan los pedestales, el izaje y el conexionado. Arrastra la escala o toca un hito para recorrer la obra.',
  video: {
    desktop: `${MEDIA_BASE}/shelter-cronograma.mp4`,
    movil: `${MEDIA_BASE}/shelter-cronograma-720.mp4`,
    poster: `${MEDIA_BASE}/shelter-cronograma-poster.webp`,
  },
  videoAria: 'Montaje de un shelter en el páramo, del terreno intacto a la energización',
  // páramo → pedestales curados → shelter izado sobre la estructura → pruebas y entrega
  videoNudos: [
    [0, 0],
    [23.0625, 3.5],
    [53.1875, 4],
    [68.625, 5.5],
  ],
  etapas: [
    { id: 'base', nombre: 'Pedestales, ductos y malla SPT', hito: 'Pedestales', ini: 0, fin: 3.5 },
    { id: 'izaje', nombre: 'Transporte e izaje', hito: 'Izaje', ini: 3.5, fin: 4 },
    { id: 'conexion', nombre: 'Conexionado, SAT y energización', hito: 'Energización', ini: 4, fin: 5.5 },
  ],
  semanaFin: 5.5,
  mesesEscala: 1.3,
  marcasMeses: [0, 0.5, 1, 1.3],
  leyenda: { texto: 'Fabricación y FAT en planta SEM: 14 semanas, fuera del parque', icono: Factory },
  fin: { titulo: 'Sitio energizado', nota: 'La obra convencional necesita 23,5 semanas en el sitio.', icono: Timer },
  acento: '#34C77B',
  chip: 'Render conceptual · shelter',
  contadores: [
    { id: 'pozos', icon: Layers, label: 'Pozos de pedestales', detalle: 'Solo ahí se descapota', unidad: 'm³', total: 15, tramos: [[0, 0], [3.5, 15]] },
    { id: 'excavacion', icon: Shovel, label: 'Excavación total', detalle: 'Pozos, zanjas de malla y ductos', unidad: 'm³', total: 31, tramos: [[0, 0], [3.5, 31]] },
    { id: 'dias-persona', icon: Users, label: 'Días-persona', detalle: 'Cuadrilla de 5–7 personas', unidad: '', total: 200, tramos: [[0, 0], [5.5, 200]] },
    { id: 'viajes', icon: Truck, label: 'Viajes pesados', detalle: 'Incluye cama baja y grúa', unidad: '', total: 11, tramos: [[0, 0], [5.5, 11]] },
    { id: 'concreto', icon: Cylinder, label: 'Concreto vaciado', detalle: 'En 1 vaciado, solo pedestales', unidad: 'm³', total: 5, tramos: [[0, 0], [3.5, 5]] },
    { id: 'suelo', icon: Footprints, label: 'Suelo intervenido', detalle: 'Permanente', unidad: 'm²', total: 36, tramos: [[0, 0], [3.5, 36]] },
    { id: 'ruido', icon: Volume2, label: 'Días con ruido', detalle: '5,5 días por semana', unidad: '', total: 30, tramos: [[0, 0], [5.5, 30]] },
  ],
  nota:
    'Cronograma estimado de un sitio con shelter: 5,5 semanas de trabajo en el sitio (≈1,3 meses), contadas seguidas; en el programa real hay una espera entre los pedestales y el izaje mientras el shelter termina su FAT. La fabricación, la integración y el FAT (14 semanas) se hacen en la planta SEM. Los contadores avanzan de forma lineal dentro de las etapas en que ocurre cada actividad y terminan en las cifras por sitio de la tabla. Video: render conceptual.',
};

// Interpolación lineal por tramos; antes del primer nudo y después del último se mantiene el extremo.
export function interpolar(nudos: [number, number][], x: number): number {
  if (x <= nudos[0][0]) return nudos[0][1];
  for (let i = 1; i < nudos.length; i++) {
    const [x1, y1] = nudos[i];
    if (x <= x1) {
      const [x0, y0] = nudos[i - 1];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return nudos[nudos.length - 1][1];
}
