import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';

const TIPOS_CULTIVO = [
  { id: 'papa', label: 'Papa', icon: '🥔' },
  { id: 'cebolla', label: 'Cebolla', icon: '🧅' },
  { id: 'maiz', label: 'Maíz', icon: '🌽' },
  { id: 'brocoli', label: 'Brócoli', icon: '🥦' },
];

type Props = {
  onSubmitRegister: (data: any) => void;
};

export const RegisterCrop = ({ onSubmitRegister }: Props) => {
  const [nuevoCultivo, setNuevoCultivo] = useState({
    nombre: '',
    tipo: '',
    lat: -0.22985,
    lng: -78.52495,
  });

  const onRegionChangeComplete = (region: any) => {
    setNuevoCultivo({
      ...nuevoCultivo,
      lat: region.latitude,
      lng: region.longitude,
    });
  };

  return (
    <View className="flex-1">
      <Text className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
        Detalles del cultivo
      </Text>

      <View className="mb-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
        <Text className="mb-2 font-bold text-frost-900">Nombre del Cultivo</Text>
        <TextInput
          placeholder="Ej: Lote San Juan"
          className="rounded-xl border border-gray-100 bg-gray-50 p-3"
          value={nuevoCultivo.nombre}
          onChangeText={(txt) => setNuevoCultivo({ ...nuevoCultivo, nombre: txt })}
        />
      </View>

      <View className="mb-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
        <Text className="mb-2 font-bold text-frost-900">
          Coodenadas (Si no lo sabes, usa el mapa de abajo)
        </Text>
        <TextInput
          placeholder="Ej: -19.1000, 250.00"
          className="rounded-xl border border-gray-100 bg-gray-50 p-3"
          value={nuevoCultivo.nombre}
          onChangeText={(txt) => setNuevoCultivo({ ...nuevoCultivo, nombre: txt })}
        />
      </View>

      <Text className="mb-3 font-bold text-frost-900">Tipo de Cultivo</Text>
      <View className="mb-4 flex-row flex-wrap gap-2">
        {TIPOS_CULTIVO.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => setNuevoCultivo({ ...nuevoCultivo, tipo: item.id })}
            className={`flex-row items-center rounded-full border px-4 py-2.5 ${
              nuevoCultivo.tipo === item.id
                ? 'border-frost-600 bg-frost-600'
                : 'border-gray-200 bg-white'
            }`}>
            <Text className="mr-2 text-base">{item.icon}</Text>
            <Text
              className={`font-semibold ${
                nuevoCultivo.tipo === item.id ? 'text-white' : 'text-gray-500'
              }`}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
        Ubica el punto exacto en el mapa
      </Text>

      <View className="relative flex-1 overflow-hidden rounded-[40px] border border-gray-100 bg-gray-100">
        <MapView
          provider={PROVIDER_GOOGLE}
          className="h-full w-full"
          initialRegion={{
            latitude: nuevoCultivo.lat,
            longitude: nuevoCultivo.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onRegionChangeComplete={onRegionChangeComplete}
        />

        <View className="pointer-events-none absolute left-1/2 top-1/2 -ml-4 -mt-8">
          <Text className="text-4xl">📍</Text>
        </View>

        <TouchableOpacity
          className="absolute bottom-6 left-6 right-6 items-center rounded-2xl bg-frost-600 p-4 shadow-lg"
          onPress={() => onSubmitRegister(nuevoCultivo)}>
          <Text className="font-bold text-white">Registrar Ubicación</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
