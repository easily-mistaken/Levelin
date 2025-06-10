import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import {PrivyElements} from '@privy-io/expo/ui';

import { Providers } from '@/providers';
import { AuthWrapper } from '@/components/AuthWrapper';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  console.log('RootLayout');

  return (
    <Providers>
      <AuthWrapper />
      <StatusBar style="auto" />
      <PrivyElements />
    </Providers>
  );
}
