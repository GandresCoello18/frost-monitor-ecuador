import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Cultivo } from '@/features/home/screens/HomeScreen';

type Props = {
  crop: Cultivo;
};

export const CardCrop = ({ crop }: Props) => {
  return (
    <View className="mb-6 items-center rounded-[40px] border border-gray-100 bg-white p-6 shadow-sm">
      <View className="mb-4 rounded-full bg-frost-50 p-6">
        <Text className="text-6xl">{crop.icon || '🌱'}</Text>
      </View>
      <Text className="text-3xl font-bold text-frost-900">{crop.nombre}</Text>
      <Text className="text-lg uppercase tracking-widest text-gray-500">{crop.tipo}</Text>

      <View className="mt-4 flex-row rounded-2xl bg-gray-50 px-4 py-2">
        <Ionicons name="location-outline" size={18} color="#6b7280" />
        <Text className="ml-2 text-gray-500">
          Lat: {crop?.lat?.toFixed(4) || 0} / Lng: {crop?.lng?.toFixed(4) || 0}
        </Text>
      </View>
    </View>
  );
};
