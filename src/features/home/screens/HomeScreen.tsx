import { MainLayout } from '@/app/layouts/MainLayout';
import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { CropCardMap } from '../components/map/CropCardMap';
import { ContainerMap } from '../components/map';
import { TabsHome } from '../components/tab';
import { RegisterCrop } from '../../crop/components/registerCrop';
import { ItemListCrop } from '../../crop/components/itemCrop';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

export interface Cultivo {
  id: string;
  nombre: string;
  direccion: string;
  tipo: 'papa' | 'cebolla' | 'maiz' | 'brocoli';
  icon?: string;
  lat?: number;
  lng?: number;
}

const CULTIVOS_MOCK: Cultivo[] = [
  {
    id: '1',
    nombre: 'Lote Norte - Papas',
    direccion: 'Páramo de Papallacta, sector 4',
    tipo: 'papa',
  },
  {
    id: '2',
    nombre: 'Huerto Familiar',
    direccion: 'Cerca de la Iglesia Central, Machachi',
    tipo: 'cebolla',
  },
  { id: '3', nombre: 'Finca El Rocío', direccion: 'Vía a Guaranda, Km 12', tipo: 'papa' },
  { id: '4', nombre: 'Sector Bajo - Maíz', direccion: 'Valle de los Chillos', tipo: 'maiz' },
];

type Props = NativeStackScreenProps<AuthStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'lista' | 'registro' | 'mapa'>('lista');
  const [selectedCropMap, setSelectedCropMap] = useState<any>(null);

  const renderContent = () => {
    if (activeTab === 'lista') {
      return (
        <FlatList
          data={CULTIVOS_MOCK}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ItemListCrop item={item} navigation={navigation} />}
          showsVerticalScrollIndicator={false}
        />
      );
    } else if (activeTab === 'registro') {
      return <RegisterCrop onSubmitRegister={() => console.log('dasd')} />;
    }
    return (
      <View className="flex-1 overflow-hidden rounded-[40px] border border-gray-100 bg-gray-100">
        {selectedCropMap ? (
          <CropCardMap type="Tipo 1" name="Nombre soy" onPress={() => console.log('simon')} />
        ) : null}
        <ContainerMap onPressMarker={() => console.log('sii')} />
      </View>
    );
  };

  return (
    <MainLayout screenName="Mis Cultivos">
      <View className="flex-1 px-6 pt-4">
        <TabsHome activeTab={activeTab} setActiveTab={setActiveTab} />
        <View className="flex-1">{renderContent()}</View>
      </View>
    </MainLayout>
  );
}
