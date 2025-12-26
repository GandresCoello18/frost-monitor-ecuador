import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MainLayout } from '@/app/layouts/MainLayout';
import { CardUserProfile } from '../components/CardProfile';

export default function ProfileScreen() {

  const user = {
    username: 'Geol Eclaire',
    email: 'geol.e@gmail.com',
    joined: 'Mayo 2023',
    photo: 'https://i.pravatar.cc/150?u=geol',
  };

  return (
    <MainLayout screenName="Mi Perfil">
      <View className="flex-1 bg-white">
        <ScrollView
          className="-mt-4 flex-1 rounded-t-[40px] bg-white px-6 pt-8"
          showsVerticalScrollIndicator={false}>
          <CardUserProfile {...user} />

          <View className="space-y-4">
            <View className="rounded-[28px] border border-gray-100 bg-gray-50 p-5 mb-3">
              <Text className="mb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Correo Electrónico
              </Text>
              <Text className="text-lg font-semibold text-frost-900">{user.email}</Text>
            </View>

            <View className="rounded-[28px] border border-gray-100 bg-gray-50 p-5">
              <Text className="mb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Teléfono
              </Text>
              <Text className="text-lg font-semibold text-frost-900">+593 99 888 7777</Text>
            </View>
          </View>

            <View className="mt-10">
                <TouchableOpacity
                    className="mt-8 items-center rounded-[28px] border border-gray-100 bg-gray-50 py-5"
                    onPress={() => console.log('Cerrar sesion')}>
                    <View className="flex-row items-center">
                    <Ionicons name="log-out-outline" size={20} color="#cdcdcd" className="mr-2" />
                    <Text className="ml-2 text-lg font-bold text-gray-500">Cerrar Sesión</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    className="mb-10 mt-5 items-center rounded-[28px] border border-red-100 bg-red-50 py-5"
                    onPress={() => console.log('Confirmar eliminación')}>
                    <View className="flex-row items-center">
                    <Ionicons name="trash-outline" size={20} color="#ef4444" className="mr-2" />
                    <Text className="ml-2 text-lg font-bold text-red-500">Eliminar Cuenta</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </ScrollView>
      </View>
    </MainLayout>
  );
}
