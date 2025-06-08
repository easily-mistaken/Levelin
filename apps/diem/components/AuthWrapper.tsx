import { View, Text } from 'react-native';
import { useIsAuthenticated } from '@/services/auth/query';
import { Stack } from 'expo-router';
import Welcome from '@/app/welcome';

export function AuthWrapper() {
  const { data: isAuthenticated, isLoading, error } = useIsAuthenticated();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error loading authentication status</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Welcome />;
  }

  // User is authenticated, show the main app
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
} 