import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black">
      <Text className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        Welcome to Expo Router + NativeWind
      </Text>

      <Pressable className="mt-6 px-6 py-3 bg-blue-600 rounded-lg">
        <Text className="text-white text-lg">Get Started</Text>
      </Pressable>
    </View>
  );
}
