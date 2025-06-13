import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="email" />
      <Stack.Screen name="name" />
      <Stack.Screen name="username" />
      <Stack.Screen name="profile-image" />
    </Stack>
  );
} 