import { View, Text } from 'react-native';
import { useIsAuthenticated } from '@/services/auth/query';
import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';

export function AuthWrapper() {
  const { data: isAuthenticated, isLoading, error } = useIsAuthenticated();
  const router = useRouter();

  console.log('AuthWrapper - isLoading:', isLoading);
  console.log('AuthWrapper - error:', error);
  console.log('AuthWrapper - isAuthenticated:', isAuthenticated);

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated === false) {
        console.log('Navigating to welcome');
        router.replace('/welcome');
      } else if (isAuthenticated === true) {
        console.log('Navigating to tabs');
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, isLoading, router]);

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

  // Always render all possible routes, but control navigation based on auth state
  return (
    <Stack>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
} 