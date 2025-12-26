import React from 'react';
import { View, Text, Switch } from 'react-native';

interface PermissionItemProps {
  title: string;
  description: string;
  isEnabled: boolean;
  onToggle: () => void;
}

export const PermissionItem = ({ title, description, isEnabled, onToggle }: PermissionItemProps) => {
  return (
    <View className="bg-gray-50 p-5 rounded-[28px] border border-gray-100 flex-row items-center justify-between mb-4">
      <View className="flex-1 mr-4">
        <Text className="text-frost-900 font-bold text-lg">{title}</Text>
        <Text className="text-gray-500 text-sm mt-1">{description}</Text>
      </View>
      <Switch
        trackColor={{ false: '#e2e8f0', true: '#0ea5e9' }}
        thumbColor={isEnabled ? '#ffffff' : '#f4f3f4'}
        ios_backgroundColor="#e2e8f0"
        onValueChange={onToggle}
        value={isEnabled}
      />
    </View>
  );
};