import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MainLayout } from '@/app/layouts/MainLayout';
import { PermissionItem } from '../components/PermissionItem';

export default function SettingsScreen() {
  const [permissions, setPermissions] = useState({
    push: true,
    location: true,
    camera: false,
  });

  const togglePermission = (key: keyof typeof permissions) => {
    setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <MainLayout screenName="Configuración">
      <View className="flex-1 bg-white">
        <ScrollView 
          className="-mt-4 flex-1 rounded-t-[40px] bg-white"
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 justify-between">
            <View>
              <Text className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-4 px-2">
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
              className="bg-frost-600 h-16 rounded-[28px] items-center justify-center shadow-lg shadow-frost-200 mt-10"
              onPress={() => console.log("Configuración guardada", permissions)}
            >
              <Text className="text-white font-bold text-lg">Guardar Configuración</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </MainLayout>
  );
}