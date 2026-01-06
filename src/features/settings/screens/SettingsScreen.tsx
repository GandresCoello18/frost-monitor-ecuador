import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { PermissionItem } from '../components/PermissionItem';
import { Permisos } from '@/types';
import { logger } from '@/utils/logger';

export default function SettingsScreen() {
  const [permissions, setPermissions] = useState<Permisos>({
    push: true,
    location: true,
    camera: false,
  });

  const togglePermission = (key: keyof Permisos) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <MainLayout screenName="Configuración">
      <View className="flex-1 bg-white">
        <ScrollView
          className="-mt-4 flex-1 rounded-t-[40px] bg-white"
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 32,
            paddingBottom: 40,
          }}
          showsVerticalScrollIndicator={false}>
          <View className="flex-1 justify-between">
            <View>
              <Text className="mb-4 px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Permisos de la Aplicación
              </Text>

              <PermissionItem
                title="Notificaciones Push"
                description="Recibe alertas sobre heladas y estados de tus cultivos en tiempo real."
                isEnabled={permissions.push}
                onToggle={() => togglePermission('push')}
              />

              <PermissionItem
                title="Ubicación"
                description="Necesario para mostrarte el clima exacto de tus parcelas en el mapa."
                isEnabled={permissions.location}
                onToggle={() => togglePermission('location')}
              />

              <PermissionItem
                title="Cámara y Fotos"
                description="Permite subir fotos de tus cultivos para un mejor seguimiento visual."
                isEnabled={permissions.camera}
                onToggle={() => togglePermission('camera')}
              />
            </View>

            <TouchableOpacity
              className="shadow-frost-200 mt-10 h-16 items-center justify-center rounded-[28px] bg-frost-600 shadow-lg"
              onPress={() => logger.log('Configuración guardada', permissions)}>
              <Text className="text-lg font-bold text-white">Guardar Configuración</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </MainLayout>
  );
}
