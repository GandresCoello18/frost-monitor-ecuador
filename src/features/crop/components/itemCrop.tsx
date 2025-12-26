import { View, Text, TouchableOpacity } from 'react-native';
import { Cultivo } from '../../home/screens/HomeScreen';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

const CultivoIcon = ({ tipo }: { tipo: Cultivo['tipo'] }) => {
  const icons = {
    papa: '🥔',
    cebolla: '🧅',
    maiz: '🌽',
    brocoli: '🥦',
  };
  return (
    <View className="h-14 w-14 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50">
      <Text className="text-3xl">{icons[tipo] || '🌱'}</Text>
    </View>
  );
};

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Home', undefined>;
  item: Cultivo;
};

export const ItemListCrop = ({ item, navigation }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className="mb-4 flex-row items-center rounded-3xl border border-gray-100 bg-white p-4 shadow-sm shadow-black/5"
      onPress={() => navigation.navigate('DetailsCrop', { cultivo: item })}>
      <CultivoIcon tipo={item.tipo} />

      <View className="ml-4 flex-1">
        <Text className="text-lg font-bold text-frost-900">{item.nombre}</Text>
        <Text className="text-sm text-gray-400" numberOfLines={1}>
          📍 {item.direccion}
        </Text>
      </View>

      <TouchableOpacity className="h-8 w-8 items-center justify-center rounded-full bg-gray-50">
        <Text className="text-lg text-gray-400">›</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
