import React from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { NewsCardFeatured, NewsCardList } from '../components/NewsCards';
import { NEWS_MOCK } from '@/constants/mocks';

export default function NewsScreen() {
  return (
    <MainLayout screenName="Noticias Agrícolas">
      <ScrollView
        className="flex-1 bg-gray-50"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="mt-6">
          <Text className="mb-4 px-6 text-xl font-black text-frost-900">Tendencias</Text>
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
          <Text className="mb-4 text-xl font-black text-frost-900">Para ti</Text>
          {NEWS_MOCK.map((item) => (
            <NewsCardList key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </MainLayout>
  );
}
