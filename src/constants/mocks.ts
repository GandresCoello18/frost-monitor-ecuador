import { Cultivo, Notificacion, Noticia, AlertaHelada, TipoCultivoOption } from '@/types';

export const CULTIVOS_MOCK: Cultivo[] = [
  {
    id: '1',
    nombre: 'Lote Norte - Papas',
    direccion: 'Páramo de Papallacta, sector 4',
    tipo: 'papa',
  },
  {
    id: '2',
    nombre: 'Huerto Familiar',
    direccion: 'Cerca de la Iglesia Central, Machachi',
    tipo: 'cebolla',
  },
  { id: '3', nombre: 'Finca El Rocío', direccion: 'Vía a Guaranda, Km 12', tipo: 'papa' },
  { id: '4', nombre: 'Sector Bajo - Maíz', direccion: 'Valle de los Chillos', tipo: 'maiz' },
];

export const CULTIVOS_MAPA: Cultivo[] = [
  { id: '1', nombre: 'Lote Norte - Papas', tipo: 'papa', lat: -0.22985, lng: -78.52495 },
  { id: '2', nombre: 'Huerto Familiar', tipo: 'cebolla', lat: -0.50985, lng: -78.58495 },
];

export const NOTIFICACIONES_MOCK: Notificacion[] = [
  {
    id: '1',
    titulo: '¡Alerta de Helada!',
    mensaje: 'Se pronostica una caída de temperatura a -2°C para las 03:00 AM en tu zona.',
    tipo: 'alerta',
    hora: '2h ago',
    leido: false,
  },
  {
    id: '2',
    titulo: 'Riego Completado',
    mensaje: 'El sistema de riego en "Lote Norte - Papas" se ejecutó correctamente.',
    tipo: 'cultivo',
    hora: '5h ago',
    leido: true,
  },
  {
    id: '3',
    titulo: 'Nueva Variedad de Semilla',
    mensaje: 'Conoce las nuevas técnicas de cultivo para cebolla roja en climas fríos.',
    tipo: 'noticia',
    hora: '1d ago',
    leido: true,
  },
];

export const NEWS_MOCK: Noticia[] = [
  {
    id: '1',
    title: 'Heladas en la Sierra Central afectan producción de papa',
    image: 'https://picsum.photos/400/300',
    source: 'El Comercio',
    category: 'Clima',
    date: 'Hoy',
    url: 'https://www.elcomercio.com/actualidad/ecuador/altas-temperaturas-provincias-ecuador-viernes-26-de-diciembre/',
  },
  {
    id: '2',
    title: 'Nuevas técnicas de riego para prevenir congelación',
    image: 'https://picsum.photos/401/300',
    source: 'INAMHI',
    category: 'Cultivo',
    date: 'Ayer',
    url: 'https://www.primicias.ec/sociedad/clima-frio-temperatura-sierra-pronostico-inamhi-ecuador-110773/',
  },
];

export const ALERTS_FROS: AlertaHelada[] = [
  {
    title: 'Riesgo de Helada Negra',
    time: 'Hoy • 03:00 AM',
    temp: '-2°C',
  },
  {
    title: 'Riesgo de Helada Leve',
    time: 'Hoy • 02:00 AM',
    temp: '3°C',
  },
];

export const TIPOS_CULTIVO: TipoCultivoOption[] = [
  { id: 'papa', label: 'Papa', icon: '🥔' },
  { id: 'cebolla', label: 'Cebolla', icon: '🧅' },
  { id: 'maiz', label: 'Maíz', icon: '🌽' },
  { id: 'brocoli', label: 'Brócoli', icon: '🥦' },
];
