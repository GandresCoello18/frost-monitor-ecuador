import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { Noticia } from '@/types';

export const NewsCardFeatured = ({ item }: { item: Noticia }) => (
  <TouchableOpacity
    className="mr-4 w-72 overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-sm"
    onPress={() => WebBrowser.openBrowserAsync(item.url)}>
    <Image source={{ uri: item.image }} className="h-40 w-full" resizeMode="cover" />
    <View className="p-4">
      <View className="mb-2 self-start rounded-md bg-frost-50 px-2 py-1">
        <Text className="text-[10px] font-bold uppercase text-frost-600">{item.category}</Text>
      </View>
      <Text numberOfLines={2} className="text-base font-bold leading-5 text-frost-900">
        {item.title}
      </Text>
      <Text className="mt-2 text-xs text-gray-400">
        {item.source} • {item.date}
      </Text>
    </View>
  </TouchableOpacity>
);

export const NewsCardList = ({ item }: { item: Noticia }) => (
  <TouchableOpacity
    className="mb-3 flex-row items-center rounded-[24px] border border-gray-100 bg-white p-3"
    onPress={() => WebBrowser.openBrowserAsync(item.url)}>
    <Image source={{ uri: item.image }} className="h-20 w-20 rounded-2xl" />
    <View className="ml-4 flex-1">
      <Text className="text-[10px] font-bold uppercase text-gray-400">{item.source}</Text>
      <Text numberOfLines={2} className="my-1 text-sm font-semibold text-frost-900">
        {item.title}
      </Text>
      <Text className="text-[10px] text-gray-400">{item.date}</Text>
    </View>
  </TouchableOpacity>
);
