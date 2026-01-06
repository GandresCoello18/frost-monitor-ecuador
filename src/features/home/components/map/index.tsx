import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { View, Text } from 'react-native';
import { Cultivo } from '@/types';
import { CULTIVOS_MAPA } from '@/constants/mocks';

type Props = {
  onPressMarker: (cultivo: Cultivo) => void;
};

export const ContainerMap = ({ onPressMarker }: Props) => {
  return (
    <MapView
      provider={PROVIDER_DEFAULT}
      className="h-full w-full"
      initialRegion={{
        latitude: -0.22985,
        longitude: -78.52495,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }}>
      {CULTIVOS_MAPA.map((cultivo) => (
        <Marker
          key={cultivo.id}
          coordinate={{
            latitude: cultivo.lat ?? -0.22985,
            longitude: cultivo.lng ?? -78.52495,
          }}
          onPress={() => onPressMarker(cultivo)}>
          <View className="rounded-full border-2 border-white bg-frost-600 p-2 shadow-md">
            <Text className="text-xs text-white">📍</Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
};
