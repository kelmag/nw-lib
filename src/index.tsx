import '../../global.css';
import { Text, View } from 'react-native';

export function RootComponent() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}
export function multiply(a: number, b: number): number {
  return a * b;
}
