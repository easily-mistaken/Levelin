import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function ScreensLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="post/[id]" />
      <Stack.Screen name="chat" />
      <Stack.Screen name="settings" />
    </Stack>
  );
} 