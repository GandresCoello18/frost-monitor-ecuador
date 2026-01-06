import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = {
  icon: string;
  label: string;
  onPressTab: () => void;
  active?: boolean;
};

const TabItemNavigationBottom = ({ icon, label, active = false, onPressTab }: Props) => (
  <TouchableOpacity className="flex-1 items-center justify-center" onPress={onPressTab}>
    <Text className={`text-2xl ${active ? 'opacity-100' : 'opacity-40'}`}>{icon}</Text>
    <Text
      className={`mt-1 text-[10px] font-semibold ${active ? 'text-frost-600' : 'text-gray-400'}`}>
      {label}
    </Text>
  </TouchableOpacity>
);

export const NavigationBottom = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  return (
    <View className="h-20 flex-row items-center justify-around border-t border-gray-100 bg-white pb-4">
      <TabItemNavigationBottom
        icon="🏠"
        label="Inicio"
        active
        onPressTab={() => navigation.navigate('Home')}
      />
      <TabItemNavigationBottom
        icon="🗺️"
        label="Noticias"
        onPressTab={() => navigation.navigate('News')}
      />
      <TabItemNavigationBottom
        icon="📊"
        label="Ajustes"
        onPressTab={() => navigation.navigate('Settings')}
      />
      <TabItemNavigationBottom
        icon="👤"
        label="Perfil"
        onPressTab={() => navigation.navigate('Profile')}
      />
    </View>
  );
};
