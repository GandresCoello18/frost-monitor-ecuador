import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-8 pt-10">
        <View className="items-center justify-center py-12">
          <View className="h-48 w-48 items-center justify-center rounded-full border-2 border-frost-600/20 bg-frost-50">
            <Text className="text-6xl">❄️</Text>
          </View>
        </View>

        <View className="mt-4">
          <Text className="text-4xl font-bold leading-tight text-frost-900">
            Protege tus cultivos del frío extremo.
          </Text>
          <Text className="mt-4 text-lg leading-6 text-gray-500">
            Alertas en tiempo real y monitoreo de heladas para las zonas altas del Ecuador.
          </Text>
        </View>

        <View className="flex-1" />

        <View className="mb-10 space-y-4">
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            className="rounded-2xl bg-frost-600 p-5 shadow-lg shadow-frost-600/30 active:opacity-90">
            <Text className="text-center text-lg font-bold text-white">Iniciar Sesión</Text>
          </TouchableOpacity>

          <Text className="mt-2 text-center text-xs text-gray-400">
            Al continuar, aceptas nuestros Términos y Condiciones.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
