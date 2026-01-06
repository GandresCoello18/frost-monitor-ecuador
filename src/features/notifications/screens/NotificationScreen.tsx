import React from 'react';
import { View, FlatList } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { NotificationItem } from '../components/NotificationItem';
import { NotificationsListEmpty } from '../components/NotificationsListEmpty';
import { NOTIFICACIONES_MOCK } from '@/constants/mocks';

export default function NotificationsScreen() {
  return (
    <MainLayout screenName="Notificaciones">
      <View className="flex-1 bg-white">
        <FlatList
          data={NOTIFICACIONES_MOCK}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NotificationItem item={item} />}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 24,
            paddingBottom: 40,
          }}
          ListEmptyComponent={<NotificationsListEmpty />}
        />
      </View>
    </MainLayout>
  );
}
