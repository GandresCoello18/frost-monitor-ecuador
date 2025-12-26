import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

export const NewsCardFeatured = ({ item }: { item: any }) => (
  <TouchableOpacity 
    className="w-72 mr-4 bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm"
    onPress={() => WebBrowser.openBrowserAsync(item.url)}
  >
    <Image source={{ uri: item.image }} className="w-full h-40" resizeMode="cover" />
    <View className="p-4">
      <View className="bg-frost-50 self-start px-2 py-1 rounded-md mb-2">
        <Text className="text-frost-600 text-[10px] font-bold uppercase">{item.category}</Text>
      </View>
      <Text numberOfLines={2} className="text-frost-900 font-bold text-base leading-5">
        {item.title}
      </Text>
      <Text className="text-gray-400 text-xs mt-2">{item.source} • {item.date}</Text>
    </View>
  </TouchableOpacity>
);

export const NewsCardList = ({ item }: { item: any }) => (
  <TouchableOpacity 
    className="flex-row bg-white p-3 rounded-[24px] mb-3 border border-gray-100 items-center"
    onPress={() => WebBrowser.openBrowserAsync(item.url)}
  >
    <Image source={{ uri: item.image }} className="w-20 h-20 rounded-2xl" />
    <View className="flex-1 ml-4">
      <Text className="text-gray-400 text-[10px] font-bold uppercase">{item.source}</Text>
      <Text numberOfLines={2} className="text-frost-900 font-semibold text-sm my-1">
        {item.title}
      </Text>
      <Text className="text-gray-400 text-[10px]">{item.date}</Text>
    </View>
  </TouchableOpacity>
);