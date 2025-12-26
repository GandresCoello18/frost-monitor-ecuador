import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const PaginationDots = ({ currentStep }: { currentStep: number }) => (
  <View className="mb-8 flex-row justify-center gap-x-2">
    {[0, 1, 2].map((dot) => (
      <View
        key={dot}
        className={`h-2 rounded-full ${currentStep === dot ? 'w-8 bg-frost-600' : 'w-2 bg-gray-200'}`}
      />
    ))}
  </View>
);

export default function OnboardingScreen({ navigation }: Props) {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      // Al finalizar, vamos a la pantalla principal (Home)
      console.log('Finalizar Onboarding');
      navigation.navigate('Home');
    }
  };

  const steps = [
    {
      title: 'Activa tu ubicación',
      description:
        'Necesitamos acceso a tu GPS para mostrarte las condiciones climáticas exactas en tu posición actual.',
      buttonText: 'Otorgar Permisos',
      icon: '📍',
      color: 'bg-blue-50',
    },
    {
      title: 'Registra tus cultivos',
      description:
        'Ubica tus parcelas en el mapa y dales un nombre. Así recibirás alertas personalizadas para cada zona.',
      buttonText: 'Entendido',
      icon: '🚜',
      color: 'bg-green-50',
    },
    {
      title: 'Alertas Tempranas',
      description:
        'Te avisaremos de forma automática con notificaciones push cuando se detecte riesgo de helada.',
      buttonText: '¡Empezar ahora!',
      icon: '🔔',
      color: 'bg-red-50',
    },
  ];

  const currentData = steps[step];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      <View className="items-end px-6">
        <TouchableOpacity onPress={() => console.log('Saltar')}>
          <Text className="font-medium text-gray-400">Saltar</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 justify-center px-8">
        <View
          className={`aspect-square w-full ${currentData.color} mb-12 items-center justify-center rounded-[40px]`}>
          <Text className="text-9xl">{currentData.icon}</Text>
        </View>

        <View className="mb-10">
          <Text className="text-3xl font-extrabold leading-tight text-frost-900">
            {currentData.title}
          </Text>
          <Text className="mt-4 text-lg leading-7 text-gray-500">{currentData.description}</Text>
        </View>
      </View>

      <View className="px-8 pb-10">
        <PaginationDots currentStep={step} />

        <TouchableOpacity
          onPress={nextStep}
          activeOpacity={0.8}
          className="h-20 items-center justify-center rounded-2xl bg-frost-600 shadow-lg">
          <Text className="text-lg font-bold text-white">{currentData.buttonText}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
