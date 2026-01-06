import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

export const NotificationsListEmpty = () => (
  <View className="mt-20 flex-1 items-center justify-center">
    <Ionicons name="notifications-off-outline" size={60} color="#cbd5e1" />
    <Text className="mt-4 font-medium text-gray-400">No tienes notificaciones aún</Text>
  </View>
);
