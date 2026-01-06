export type TipoCultivo = 'papa' | 'cebolla' | 'maiz' | 'brocoli';

export interface Cultivo {
  id: string;
  nombre: string;
  direccion: string;
  tipo: TipoCultivo;
  icon?: string;
  lat?: number;
  lng?: number;
}

export type TipoNotificacion = 'alerta' | 'cultivo' | 'noticia';

export interface Notificacion {
  id: string;
  titulo: string;
  mensaje: string;
  tipo: TipoNotificacion;
  hora: string;
  leido: boolean;
}

export interface Noticia {
  id: string;
  title: string;
  image: string;
  source: string;
  category: string;
  date: string;
  url: string;
}

export interface AlertaHelada {
  title: string;
  time: string;
  temp: string;
}

export interface Usuario {
  username: string;
  email: string;
  joined: string;
  photo: string;
}

export interface Permisos {
  push: boolean;
  location: boolean;
  camera: boolean;
}

export interface NuevoCultivo {
  nombre: string;
  tipo: string;
  lat: number;
  lng: number;
}

export interface TipoCultivoOption {
  id: string;
  label: string;
  icon: string;
}

export interface Coordenadas {
  latitude: number;
  longitude: number;
}

export interface RegionMapa {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}
