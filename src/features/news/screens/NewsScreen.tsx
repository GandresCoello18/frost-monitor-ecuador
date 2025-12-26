import React from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { NewsCardFeatured, NewsCardList } from '../components/NewsCards';

const NEWS_MOCK = [
  { id: '1', title: 'Heladas en la Sierra Central afectan producción de papa', image: 'https://picsum.photos/400/300', source: 'El Comercio', category: 'Clima', date: 'Hoy', url: 'https://www.elcomercio.com/actualidad/ecuador/altas-temperaturas-provincias-ecuador-viernes-26-de-diciembre/' },
  { id: '2', title: 'Nuevas técnicas de riego para prevenir congelación', image: 'https://picsum.photos/401/300', source: 'INAMHI', category: 'Cultivo', date: 'Ayer', url: 'https://www.primicias.ec/sociedad/clima-frio-temperatura-sierra-pronostico-inamhi-ecuador-110773/' },
];

export default function NewsScreen() {
  return (
    <MainLayout screenName="Noticias Agrícolas">
      <ScrollView 
        className="flex-1 bg-gray-50"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="mt-6">
          <Text className="px-6 text-xl font-black text-frost-900 mb-4">Tendencias</Text>
          <FlatList
            horizontal
            data={NEWS_MOCK}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <NewsCardFeatured item={item} />}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        </View>

        <View className="mt-8 px-6">
          <Text className="text-xl font-black text-frost-900 mb-4">Para ti</Text>
          {NEWS_MOCK.map((item) => (
            <NewsCardList key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </MainLayout>
  );
}