import { MainLayout } from '@/app/layouts/MainLayout';
import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { CropCardMap } from '../components/map/CropCardMap';
import { ContainerMap } from '../components/map';
import { TabsHome } from '../components/tab';
import { RegisterCrop } from '../../crop/components/RegisterCrop';
import { ItemListCrop } from '../../crop/components/ItemCrop';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';
import { Cultivo, NuevoCultivo } from '@/types';
import { CULTIVOS_MOCK } from '@/constants/mocks';
import { logger } from '@/utils/logger';

type Props = NativeStackScreenProps<AuthStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'lista' | 'registro' | 'mapa'>('lista');
  const [selectedCropMap, setSelectedCropMap] = useState<Cultivo | null>(null);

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
      return (
        <RegisterCrop
          onSubmitRegister={(data: NuevoCultivo) => logger.log('Registrar cultivo:', data)}
        />
      );
    }
    return (
      <View className="flex-1 overflow-hidden rounded-[40px] border border-gray-100 bg-gray-100">
        {selectedCropMap ? (
          <CropCardMap
            type={selectedCropMap.tipo}
            name={selectedCropMap.nombre}
            onPress={() => setSelectedCropMap(null)}
          />
        ) : null}
        <ContainerMap onPressMarker={(cultivo) => setSelectedCropMap(cultivo)} />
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
