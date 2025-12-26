import { View, Text, Image } from 'react-native';

type Props = {
    photo: string;
    username: string;
    joined: string;
}

export const CardUserProfile = ({ photo, username, joined }: Props) => {
    return (
        <View className="mb-6 flex-row items-center rounded-[32px] bg-frost-900 p-6 shadow-xl shadow-frost-900/20">
            <View className="rounded-full bg-white p-1">
                <Image source={{ uri: photo }} className="h-20 w-20 rounded-full" />
            </View>
            <View className="ml-5">
                <Text className="text-2xl font-bold text-white">{username}</Text>
                <Text className="text-frost-200 text-sm text-white">Unido en {joined}</Text>
            </View>
        </View>
    )
}