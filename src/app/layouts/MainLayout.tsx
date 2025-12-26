import { HeaderApp } from '@/components/HeaderApp';
import { NavigationBottom } from '@/components/NavigationBottom';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MainLayoutProps {
  children: React.ReactNode;
  screenName: string;
}

export const MainLayout = ({ children, screenName }: MainLayoutProps) => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <HeaderApp screenName={screenName} />

      <View className="flex-1">{children}</View>

      <NavigationBottom />
    </SafeAreaView>
  );
};
