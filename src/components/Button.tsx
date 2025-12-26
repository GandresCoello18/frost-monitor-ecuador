import { Text, TouchableOpacity } from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button = ({ title, onPress, variant = 'primary' }: Props) => {
  const bgStyle = variant === 'primary' ? 'bg-blue-600' : 'bg-gray-200';
  const textStyle = variant === 'primary' ? 'text-white' : 'text-gray-800';

  return (
    <TouchableOpacity onPress={onPress} className={`${bgStyle} rounded-2xl p-4 active:opacity-70`}>
      <Text className={`${textStyle} text-center font-bold`}>{title}</Text>
    </TouchableOpacity>
  );
};
