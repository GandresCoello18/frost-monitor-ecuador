import React from 'react';
import { View, FlatList } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { NotificationItem } from '../components/NotificationItem';
import { NotificationsListEmpty } from '../components/NotificationsListEmpty';

const NOTIFICACIONES_MOCK = [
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

export default function NotificationsScreen() {
  return (
    <MainLayout screenName="Notificaciones">
      <View className="flex-1 bg-white">
        <FlatList
          data={NOTIFICACIONES_MOCK}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NotificationItem item={item} />}
          contentContainerStyle={{ 
            paddingHorizontal: 20, 
            paddingTop: 24, 
            paddingBottom: 40 
          }}
          ListEmptyComponent={<NotificationsListEmpty />}
        />
      </View>
    </MainLayout>
  );
}