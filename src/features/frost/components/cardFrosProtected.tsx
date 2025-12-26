import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const CardFrosProtected = () => {
  return (
    <View className="shadow-frost-300 rounded-[32px] bg-frost-600 p-6 shadow-lg">
      <View className="mb-4 flex-row items-center">
        <View className="rounded-xl bg-white/20 p-2">
          <Ionicons name="shield-checkmark" size={24} color="white" />
        </View>
        <Text className="ml-3 text-lg font-bold text-white">Plan de Protección</Text>
      </View>

      <View className="space-y-3">
        <Text className="leading-6 text-white/90">
          • Activar riego por aspersión a las 02:00 AM para crear capa protectora.
        </Text>
        <Text className="leading-6 text-white/90">
          • Cubrir brotes jóvenes con mantas térmicas o paja seca.
        </Text>
        <Text className="leading-6 text-white/90">
          • Evitar fertilización nitrogenada durante las próximas 48 horas.
        </Text>
      </View>

      {/*<TouchableOpacity className="bg-white mt-6 py-4 rounded-2xl items-center">
                <Text className="text-frost-600 font-bold">Marcar como Realizado</Text>
            </TouchableOpacity>*/}
    </View>
  );
};
