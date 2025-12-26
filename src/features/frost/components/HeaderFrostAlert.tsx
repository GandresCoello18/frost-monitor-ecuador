import { View, Text } from 'react-native';

type Props = {
  countAlert: number;
};

export const HeaderFrostAlert = ({ countAlert }: Props) => {
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <Text className="text-xl font-bold text-frost-900">Alertas de Helada</Text>
      <View className="rounded-full bg-red-100 px-3 py-1">
        <Text className="text-xs font-bold text-red-600">{countAlert} CRÍTICAS</Text>
      </View>
    </View>
  );
};
