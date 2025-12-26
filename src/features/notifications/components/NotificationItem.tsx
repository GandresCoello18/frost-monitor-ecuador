import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface NotificationProps {
  item: {
    id: string;
    titulo: string;
    mensaje: string;
    tipo: string;
    hora: string;
    leido: boolean;
  };
}

export const NotificationItem = ({ item }: NotificationProps) => {
  const config = {
    alerta: { icon: 'warning', color: '#ef4444', bg: 'bg-red-50' },
    cultivo: { icon: 'leaf', color: '#10b981', bg: 'bg-green-50' },
    noticia: { icon: 'newspaper', color: '#0ea5e9', bg: 'bg-frost-50' },
  };

  type NotificationType = keyof typeof config;

  const notificationType = item.tipo as NotificationType;

  const { icon, color, bg } = config[notificationType] ?? { icon: 'alert', color: '#6b7280', bg: 'bg-gray-50' };

  return (
    <TouchableOpacity 
      className={`flex-row p-4 mb-3 rounded-[28px] border border-gray-100 ${item.leido ? 'bg-white' : bg}`}
      activeOpacity={0.7}
    >
      {/* Icono circular */}
      <View 
        style={{ backgroundColor: `${color}20` }} 
        className="w-12 h-12 rounded-full items-center justify-center"
      >
        <Ionicons name={icon as any} size={22} color={color} />
      </View>

      <View className="flex-1 ml-4">
        <View className="flex-row justify-between items-start">
          <Text className={`flex-1 font-bold text-frost-900 ${item.leido ? 'opacity-70' : ''}`}>
            {item.titulo}
          </Text>
          <Text className="text-[10px] text-gray-400 font-medium ml-2">
            {item.hora}
          </Text>
        </View>
        <Text 
          numberOfLines={2} 
          className={`text-sm mt-1 ${item.leido ? 'text-gray-400' : 'text-gray-600'}`}
        >
          {item.mensaje}
        </Text>
      </View>
    </TouchableOpacity>
  );
};