import {
  BrickWall,
  Boxes,
  CalendarClock,
  ClipboardCheck,
  Clock,
  Cylinder,
  Footprints,
  LandPlot,
  Mountain,
  Package,
  Recycle,
  Shovel,
  Trash2,
  Truck,
  Users,
  Volume2,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';
import { MEDIA_BASE } from '../config';

// Cifras: estimaciones de orden de magnitud por sitio (subestación Bodega Palacio) y su total para 19 sitios.

export const COMPARATIVA_IMG = {
  logisticaConvencional: `${MEDIA_BASE}/vista-aerea-logistica-obra-convencional.webp`,
  obraConvencional: `${MEDIA_BASE}/obra-convencional-en-construccion.webp`,
  convoy: `${MEDIA_BASE}/convoy-en-vista-aerea.webp`,
  izaje: `${MEDIA_BASE}/izaje-y-montaje.webp`,
};

export interface Kpi {
  icon: LucideIcon;
  label: string;
  conv: number;
  shel: number;
  convTxt: string;
  shelTxt: string;
}

export const KPIS: Kpi[] = [
  { icon: CalendarClock, label: 'Plazo del programa', conv: 7, shel: 2, convTxt: '~7 años', shelTxt: '~2 años' },
  { icon: Users, label: 'Días-persona en el parque', conv: 23400, shel: 3900, convTxt: '~23.400', shelTxt: '~3.900' },
  { icon: Truck, label: 'Viajes de vehículos pesados', conv: 610, shel: 210, convTxt: '~610', shelTxt: '~210' },
  { icon: Shovel, label: 'Excavación en el páramo', conv: 1460, shel: 590, convTxt: '~1.460 m³', shelTxt: '~590 m³' },
  { icon: Cylinder, label: 'Concreto vaciado en el sitio', conv: 550, shel: 100, convTxt: '~550 m³', shelTxt: '~100 m³' },
  { icon: Footprints, label: 'Suelo intervenido permanente', conv: 1790, shel: 675, convTxt: '~1.790 m²', shelTxt: '~675 m²' },
  { icon: Volume2, label: 'Días con ruido de obra', conv: 2450, shel: 575, convTxt: '~2.450', shelTxt: '~575' },
];

export interface Row {
  icon: LucideIcon;
  label: string;
  conv: [string, string];
  shel: [string, string];
}

export interface Group {
  title: string;
  rows: Row[];
}

export const GROUPS: Group[] = [
  {
    title: 'Huella y terreno',
    rows: [
      { icon: LandPlot, label: 'Área construida', conv: ['40,2 m²', '~764 m²'], shel: ['24,0 m²', '~456 m²'] },
      {
        icon: Footprints,
        label: 'Contacto con el suelo',
        conv: ['Losa y cimentación en toda la huella', '19 losas'],
        shel: ['8 pedestales; el terreno bajo el shelter queda libre', '152 pedestales'],
      },
      { icon: Mountain, label: 'Suelo intervenido permanente', conv: ['~94 m²', '~1.790 m²'], shel: ['~36 m²', '~675 m²'] },
      { icon: Shovel, label: 'Excavación', conv: ['~77 m³', '~1.460 m³'], shel: ['~31 m³', '~590 m³'] },
      { icon: Truck, label: 'Sobrante a retirar del parque', conv: ['~54 m³', '~1.030 m³'], shel: ['~14 m³', '~270 m³'] },
      {
        icon: Warehouse,
        label: 'Ocupación temporal',
        conv: ['Acopio de materiales y mezcla durante 19–28 semanas', '19 acopios durante toda la obra'],
        shel: ['Plataforma de grúa de 1–2 días, sobre esteras', '19 plataformas temporales, retirables'],
      },
    ],
  },
  {
    title: 'Materiales que entran al parque',
    rows: [
      {
        icon: Cylinder,
        label: 'Concreto en el sitio',
        conv: ['~29 m³ en 5 vaciados', '~550 m³ en 95 vaciados'],
        shel: ['~5 m³ en 1 vaciado; 0 con base prefabricada', '~100 m³ en 19 vaciados'],
      },
      { icon: Boxes, label: 'Agregados', conv: ['~44 m³', '~840 m³'], shel: ['~7 m³', '~130 m³'] },
      { icon: Package, label: 'Cemento', conv: ['~12 t', '~230 t'], shel: ['~2 t', '~36 t'] },
      {
        icon: BrickWall,
        label: 'Mampostería',
        conv: ['~100 m² de muro', '~1.900 m² de muro'],
        shel: ['Paneles fabricados en planta', 'Paneles fabricados en planta'],
      },
      { icon: Truck, label: 'Viajes de vehículos pesados', conv: ['32', '~610'], shel: ['11', '~210'] },
    ],
  },
  {
    title: 'Personas, tiempo y ruido',
    rows: [
      {
        icon: Clock,
        label: 'Obra en el sitio',
        conv: ['19–28 semanas', '~446 semanas sumadas'],
        shel: ['5–7 semanas', '~104 semanas sumadas'],
      },
      { icon: Users, label: 'Días-persona en el parque', conv: ['~1.230', '~23.400'], shel: ['~200', '~3.900'] },
      { icon: Volume2, label: 'Días con ruido de obra', conv: ['~129', '~2.450'], shel: ['~30', '~575'] },
    ],
  },
  {
    title: 'Pruebas y fin de vida',
    rows: [
      {
        icon: ClipboardCheck,
        label: 'Pruebas del sistema integrado',
        conv: ['En el sitio, ~2,5 semanas', '19 veces en el páramo'],
        shel: ['FAT en planta, con testigo de la EAAB', '19 FAT en planta'],
      },
      {
        icon: Trash2,
        label: 'Residuos de construcción',
        conv: ['Escombros, empaques de cemento y formaleta en el sitio', 'Escombros, empaques de cemento y formaleta en 19 sitios'],
        shel: ['Se generan y gestionan en la planta de SEM', 'Se generan y gestionan en la planta de SEM'],
      },
      {
        icon: Recycle,
        label: 'Fin de vida útil',
        conv: ['Demolición y escombros', '19 demoliciones'],
        shel: ['Se desmonta y se retira', '19 retiros sin demolición'],
      },
    ],
  },
];

export const PROS_CONS = [
  {
    id: 'convencional',
    title: 'Obra convencional en mampostería',
    pros: [
      'Diseño ya aprobado por la EAAB y la interventoría.',
      'No depende de cama baja ni de grúa: los materiales llegan en camiones pequeños, incluso donde la vía no admite 3 m de ancho.',
      'La mampostería tiene masa térmica: hay menos condensación y menos cambio de temperatura dentro del cuarto.',
      'Envolvente durable y de poco mantenimiento.',
      'Emplea mano de obra de los municipios vecinos.',
      'Admite ajustes en obra y no ocupa la capacidad de pintura de SEM.',
    ],
    cons: [
      'Unos 7 años para los 19 sitios.',
      'Unos 23.400 días-persona dentro del parque, con 8–10 personas por sitio durante meses.',
      'Concreto atado a la ventana de 1,5 h: planta fuera del parque, 95 vaciados y riesgo de cargas rechazadas.',
      'La lluvia y el frío del páramo detienen vaciados y alargan el curado.',
      'Más huella, excavación, sobrantes, escombros y lechadas alcalinas.',
      'El sistema integrado se prueba por primera vez en el páramo, y los hallazgos se corrigen allí.',
      'Ruido durante meses en cada sitio.',
      'Al final de su vida útil hay que demolerla.',
    ],
  },
  {
    id: 'shelter',
    title: 'Shelter prefabricado',
    pros: [
      'Unos 2 años para los 19 sitios, al ritmo de SEM de uno por mes.',
      'Fabricación, integración y FAT en planta, con testigo de la EAAB. En el sitio queda un SAT corto.',
      'Entre 60 % y 83 % menos excavación, concreto, viajes pesados y días-persona.',
      'El ruido en cada sitio se concentra en pocos días.',
      'La calidad se controla en planta y no depende del clima.',
      'Los 19 shelters son iguales, con repuestos y mantenimiento comunes.',
      'Al estar elevado 1,5 m, queda por encima del suelo saturado del páramo.',
      'Se puede desmontar, retirar o reubicar.',
    ],
    cons: [
      'Cada sitio necesita acceso para una cama baja de 3 m de ancho y para la grúa todo terreno, con estudio de ruta y permisos.',
      'El izaje concentra el riesgo en una sola maniobra y depende de una ventana de viento y visibilidad.',
      'El ritmo está limitado por la entrega de equipos y por la pintura, que se comparte con otros proyectos.',
      'Exige rediseño y nueva aprobación de la EAAB y la interventoría, incluido el apantallamiento.',
      'La envolvente metálica necesita aislamiento, calefacción anticondensación y una pintura acorde con la corrosividad del sitio.',
      'El espacio para la media tensión de 36 kV es ajustado: hay que redistribuir equipos y verificar el pasillo de operación.',
      'Genera menos empleo local en la obra.',
    ],
  },
];
