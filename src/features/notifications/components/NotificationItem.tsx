import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Notificacion, TipoNotificacion } from '@/types';

interface NotificationProps {
  item: Notificacion;
}

const config: Record<TipoNotificacion, { icon: string; color: string; bg: string }> = {
  alerta: { icon: 'warning', color: '#ef4444', bg: 'bg-red-50' },
  cultivo: { icon: 'leaf', color: '#10b981', bg: 'bg-green-50' },
  noticia: { icon: 'newspaper', color: '#0ea5e9', bg: 'bg-frost-50' },
};

export const NotificationItem = ({ item }: NotificationProps) => {
  const { icon, color, bg } = config[item.tipo] ?? {
    icon: 'alert',
    color: '#6b7280',
    bg: 'bg-gray-50',
  };

  return (
    <TouchableOpacity
      className={`mb-3 flex-row rounded-[28px] border border-gray-100 p-4 ${item.leido ? 'bg-white' : bg}`}
      activeOpacity={0.7}>
      <View
        style={{ backgroundColor: `${color}20` }}
        className="h-12 w-12 items-center justify-center rounded-full">
        <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={22} color={color} />
      </View>

      <View className="ml-4 flex-1">
        <View className="flex-row items-start justify-between">
          <Text className={`flex-1 font-bold text-frost-900 ${item.leido ? 'opacity-70' : ''}`}>
            {item.titulo}
          </Text>
          <Text className="ml-2 text-[10px] font-medium text-gray-400">{item.hora}</Text>
        </View>
        <Text
          numberOfLines={2}
          className={`mt-1 text-sm ${item.leido ? 'text-gray-400' : 'text-gray-600'}`}>
          {item.mensaje}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
