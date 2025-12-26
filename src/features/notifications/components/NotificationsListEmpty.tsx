import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

export const NotificationsListEmpty = () => (
    <View className="flex-1 items-center justify-center mt-20">
        <Ionicons name="notifications-off-outline" size={60} color="#cbd5e1" />
        <Text className="text-gray-400 mt-4 font-medium">No tienes notificaciones aún</Text>
    </View>
)