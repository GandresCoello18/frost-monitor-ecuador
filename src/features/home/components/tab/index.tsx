import { View, Text, TouchableOpacity } from 'react-native';

type Props = {
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<'registro' | 'lista' | 'mapa'>>;
};

export const TabsHome = ({ activeTab, setActiveTab }: Props) => {
  return (
    <View className="mb-6 flex-row rounded-2xl bg-gray-200/50 p-1.5">
      <TouchableOpacity
        onPress={() => setActiveTab('lista')}
        className={`flex-1 items-center rounded-xl py-3 ${activeTab === 'lista' ? 'bg-white shadow-sm' : ''}`}>
        <Text className={`font-bold ${activeTab === 'lista' ? 'text-frost-900' : 'text-gray-500'}`}>
          Lista
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setActiveTab('mapa')}
        className={`flex-1 items-center rounded-xl py-3 ${activeTab === 'registro' ? 'bg-white shadow-sm' : ''}`}>
        <Text
          className={`font-bold ${activeTab === 'registro' ? 'text-frost-900' : 'text-gray-500'}`}>
          Registrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setActiveTab('mapa')}
        className={`flex-1 items-center rounded-xl py-3 ${activeTab === 'mapa' ? 'bg-white shadow-sm' : ''}`}>
        <Text className={`font-bold ${activeTab === 'mapa' ? 'text-frost-900' : 'text-gray-500'}`}>
          Mapa
        </Text>
      </TouchableOpacity>
    </View>
  );
};
