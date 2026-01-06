import React from 'react';
import { View, Text, Switch } from 'react-native';

interface PermissionItemProps {
  title: string;
  description: string;
  isEnabled: boolean;
  onToggle: () => void;
}

export const PermissionItem = ({
  title,
  description,
  isEnabled,
  onToggle,
}: PermissionItemProps) => {
  return (
    <View className="mb-4 flex-row items-center justify-between rounded-[28px] border border-gray-100 bg-gray-50 p-5">
      <View className="mr-4 flex-1">
        <Text className="text-lg font-bold text-frost-900">{title}</Text>
        <Text className="mt-1 text-sm text-gray-500">{description}</Text>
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
