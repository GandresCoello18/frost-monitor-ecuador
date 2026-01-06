interface EnvConfig {
  googleMapsApiKey: string;
}

const getEnvVar = (key: string, defaultValue = ''): string => {
  return process.env[key] || defaultValue;
};

export const env: EnvConfig = {
  googleMapsApiKey: getEnvVar('EXPO_PUBLIC_GOOGLE_MAPS_API_KEY', ''),
};
