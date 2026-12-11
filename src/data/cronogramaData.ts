import { Cylinder, Footprints, Layers, Shovel, Truck, Users, Volume2, type LucideIcon } from 'lucide-react';
import { MEDIA_BASE } from '../config';

// Cronograma de UN sitio con obra convencional en mampostería (subestación Bodega Palacio).
// Fuente: documento comparativo. Es el punto medio del rango de 19–28 semanas de obra en el sitio;
// el clima del páramo es el principal riesgo de alargue (hasta 28 semanas).

export const CRONO_VIDEO = {
  desktop: `${MEDIA_BASE}/obra-convencional-cronograma.mp4`,
  movil: `${MEDIA_BASE}/obra-convencional-cronograma-720.mp4`,
  poster: `${MEDIA_BASE}/obra-convencional-cronograma-poster.webp`,
};

// Semanas por mes calendario (365,25 / 12 / 7).
export const SEMANAS_POR_MES = 365.25 / 12 / 7;
export const MESES_ESCALA = 7;
export const SEMANA_FIN = 23.5;
export const SEMANA_FIN_CLIMA = 28;

export interface Etapa {
  id: string;
  nombre: string;
  hito: string;
  ini: number;
  fin: number;
}

// Semanas desde el inicio de la obra en el sitio.
export const ETAPAS: Etapa[] = [
  { id: 'descapote', nombre: 'Movilización y descapote', hito: 'Descapote', ini: 0, fin: 1.5 },
  { id: 'cimentacion', nombre: 'Excavación y cimentación', hito: 'Cimentación', ini: 1.5, fin: 5 },
  { id: 'estructura', nombre: 'Estructura y curado', hito: 'Estructura', ini: 5, fin: 10 },
  { id: 'mamposteria', nombre: 'Mampostería y cubierta', hito: 'Cubierta', ini: 10, fin: 13.5 },
  { id: 'acabados', nombre: 'Acabados y puertas', hito: 'Acabados', ini: 13.5, fin: 16 },
  { id: 'montaje', nombre: 'Montaje electromecánico', hito: 'Montaje', ini: 16, fin: 21 },
  { id: 'pruebas', nombre: 'Pruebas y energización', hito: 'Energización', ini: 21, fin: 23.5 },
];

// Correspondencia entre el video (segundos) y el cronograma (semanas).
// Cada clip termina en la imagen de una etapa: páramo → descapote → placa → estructura → obra gris → pintura → entrega.
export const VIDEO_NUDOS: [number, number][] = [
  [0, 0],
  [7.8125, 1.5],
  [15.4375, 5],
  [23.0625, 10],
  [30.6875, 13.5],
  [38.3125, 16],
  [46.125, 23.5],
];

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

// Cifras por sitio de la obra convencional (documento comparativo).
export const CONTADORES: Contador[] = [
  { id: 'descapote', icon: Layers, label: 'Descapote', detalle: 'Capa vegetal de 0,40 m', unidad: 'm³', total: 28, tramos: [[0, 0], [1.5, 28]] },
  { id: 'excavacion', icon: Shovel, label: 'Excavación total', detalle: 'Incluye el descapote', unidad: 'm³', total: 77, tramos: [[0, 0], [1.5, 28], [5, 77]] },
  { id: 'dias-persona', icon: Users, label: 'Días-persona', detalle: 'Cuadrilla de 8–10 personas', unidad: '', total: 1230, tramos: [[0, 0], [23.5, 1230]] },
  { id: 'viajes', icon: Truck, label: 'Viajes pesados', detalle: 'Volquetas, mixer y materiales', unidad: '', total: 32, tramos: [[0, 0], [23.5, 32]] },
  { id: 'concreto', icon: Cylinder, label: 'Concreto vaciado', detalle: 'En 5 vaciados', unidad: 'm³', total: 29, tramos: [[1.5, 0], [16, 29]] },
  { id: 'suelo', icon: Footprints, label: 'Suelo intervenido', detalle: 'Permanente', unidad: 'm²', total: 94, tramos: [[0, 0], [1.5, 70], [5, 94]] },
  { id: 'ruido', icon: Volume2, label: 'Días con ruido', detalle: '5,5 días por semana', unidad: '', total: 129, tramos: [[0, 0], [23.5, 129]] },
];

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

export const semanaDeVideo = (seg: number) => interpolar(VIDEO_NUDOS, seg);
export const videoDeSemana = (sem: number) => interpolar(VIDEO_NUDOS.map(([s, w]) => [w, s] as [number, number]), sem);
