import { View, Text, TouchableOpacity } from 'react-native';
import { TipoCultivo } from '@/types';

const tipoIconMap: Record<TipoCultivo, string> = {
  papa: '🥔',
  cebolla: '🧅',
  maiz: '🌽',
  brocoli: '🥦',
};

type Props = {
  type: TipoCultivo;
  name: string;
  onPress: () => void;
};

export const CropCardMap = ({ type, name, onPress }: Props) => {
  return (
    <View className="absolute left-4 right-4 top-4 z-50 rounded-3xl border border-gray-100 bg-white p-4 shadow-xl">
      <View className="flex-row items-center">
        <View className="h-12 w-12 items-center justify-center rounded-xl bg-frost-50">
          <Text className="text-2xl">{tipoIconMap[type] || '🌱'}</Text>
        </View>
        <View className="ml-4 flex-1">
          <Text className="text-base font-bold text-frost-900">{name}</Text>
          <Text className="text-xs text-gray-400">Ubicación monitoreada</Text>
        </View>
        <TouchableOpacity onPress={onPress}>
          <Text className="px-2 font-bold text-gray-300">✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
