import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { View, Text } from 'react-native';

const CULTIVOS_MAPA = [
  { id: '1', nombre: 'Lote Norte - Papas', tipo: 'papa', lat: -0.22985, lng: -78.52495 },
  { id: '2', nombre: 'Huerto Familiar', tipo: 'cebolla', lat: -0.50985, lng: -78.58495 },
];

type Props = {
  onPressMarker: () => void;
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
          coordinate={{ latitude: cultivo.lat, longitude: cultivo.lng }}
          onPress={onPressMarker}>
          <View className="rounded-full border-2 border-white bg-frost-600 p-2 shadow-md">
            <Text className="text-xs text-white">📍</Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
};
