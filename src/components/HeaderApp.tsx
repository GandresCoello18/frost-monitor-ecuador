import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = {
  screenName: string;
};

export const HeaderApp = ({ screenName }: Props) => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  return (
    <View className="h-16 flex-row items-center justify-between border-b border-gray-100 bg-white px-6">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-frost-600">
        <Text className="font-bold text-white">F</Text>
      </View>

      <Text className="text-lg font-bold uppercase tracking-tight text-frost-900">
        {screenName}
      </Text>

      <TouchableOpacity
        className="h-10 w-10 items-center justify-center rounded-full bg-gray-50"
        onPress={() => navigation.navigate('NotificationList')}>
        <Text className="text-xl">🔔</Text>
        <View className="absolute right-2 top-2 h-3 w-3 rounded-full border-2 border-white bg-red-500" />
      </TouchableOpacity>
    </View>
  );
};
