import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MainLayout } from '@/app/layouts/MainLayout';
import { CardCrop } from '../components/cardCrop';
import { HeaderFrostAlert } from '@/features/frost/components/HeaderFrostAlert';
import { CardFrosAlert } from '@/features/frost/components/CardFrosAlert';
import { CardFrosProtected } from '@/features/frost/components/cardFrosProtected';

const ALERTS_FROS = [
  {
    title: 'Riesgo de Helada Negra',
    time: 'Hoy • 03:00 AM',
    temp: '-2°C',
  },
  {
    title: 'Riesgo de Helada Leve',
    time: 'Hoy • 02:00 AM',
    temp: '3°C',
  },
];

export default function DetailsCropScreen({ route, navigation }: any) {
  const { cultivo } = route.params;
  console.log('cultivo ', cultivo);

  return (
    <MainLayout screenName="Detalle del Cultivo">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 14, paddingBottom: 50 }}>
        <View className="flex-row items-center py-1">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="flex-row items-center justify-center rounded-full border border-gray-100 bg-gray-50"
            activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={24} color="#0ea5e9" />
            <Text className="ml-4 text-lg font-bold text-frost-900">Volver a mis cultivos</Text>
          </TouchableOpacity>
        </View>

        <CardCrop crop={cultivo} />

        <View className="mb-8">
          <HeaderFrostAlert countAlert={ALERTS_FROS.length} />
          {ALERTS_FROS.map((alert) => (
            <CardFrosAlert {...alert} key={alert.time} />
          ))}
        </View>

        <View>
          <Text className="mb-4 text-xl font-bold text-frost-900">Acciones Recomendadas</Text>
          <CardFrosProtected />
        </View>
      </ScrollView>
    </MainLayout>
  );
}
