import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />

      <View className="flex-1 justify-center px-8">
        <View className="rounded-[40px] border border-gray-100 bg-white p-10 shadow-xl shadow-black/5">
          <View className="mb-10 items-center">
            <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl bg-frost-50">
              <Text className="text-4xl">❄️</Text>
            </View>
            <Text className="text-center text-3xl font-bold text-frost-900">Bienvenido</Text>
            <Text className="mt-3 text-center text-base leading-6 text-gray-500">
              Identifícate para acceder al monitoreo de heladas en tu zona.
            </Text>
          </View>

          <View className="gap-y-4">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Onboarding')}
              className="h-16 flex-row items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 shadow-sm active:bg-gray-50">
              <View className="mr-3 rounded-full border border-gray-100 bg-white p-1">
                <Text className="text-lg font-bold text-blue-500">G</Text>
              </View>
              <Text className="text-lg font-bold text-gray-700">Continuar con Google</Text>
            </TouchableOpacity>

            <Text className="mt-2 px-4 text-center text-xs text-gray-400">
              Al iniciar sesión, Frost Ecuador verificará tu cuenta de Google para personalizar tus
              alertas.
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()} className="mt-8 self-center p-2">
          <Text className="font-semibold text-frost-600">Volver atrás</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
