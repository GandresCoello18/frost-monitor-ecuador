import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  title: string;
  time: string;
  temp: string;
};

export const CardFrosAlert = ({ title, time, temp }: Props) => {
  return (
    <View className="mb-3 flex-row rounded-3xl border border-l-4 border-gray-100 border-l-red-500 bg-white p-4 shadow-sm">
      <View className="flex-1">
        <Text className="font-bold text-gray-800">{title}</Text>
        <Text className="text-sm text-gray-500">
          {time} ({temp})
        </Text>
      </View>
      <Ionicons name="accessibility" className="warning text-red-500" size={24} color="#ef4444" />
    </View>
  );
};
