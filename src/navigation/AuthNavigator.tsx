import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '@/features/auth/screens/LoginScreen';
import WelcomeScreen from '@/features/auth/screens/WelcomeScreen';
import OnboardingScreen from '@/features/onboarding/screens/OnboardingScreen';
import HomeScreen from '@/features/home/screens/HomeScreen';
import DetailsCropScreen from '@/features/crop/screens/DetailsCropScreen';
import ProfileScreen from '@/features/profile/screens/ProfileScreen';
import NotificationListScreen from '@/features/notifications/screens/NotificationScreen';
import SettingsScreen from '@/features/settings/screens/SettingsScreen';
import NewsScreen from '@/features/news/screens/NewsScreen';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Onboarding: undefined;
  Home: undefined;
  DetailsCrop: { cultivo: import('@/types').Cultivo };
  Profile: undefined;
  NotificationList: undefined;
  Settings: undefined;
  News: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="DetailsCrop" component={DetailsCropScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="NotificationList" component={NotificationListScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="News" component={NewsScreen} />
    </Stack.Navigator>
  );
}
