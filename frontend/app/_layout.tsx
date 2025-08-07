import 'react-native-url-polyfill/auto';       // keep
// Platform-gated native polyfill (optional)
import { Platform } from 'react-native';
if (Platform.OS !== 'web') {
  require('react-native-get-random-values');
}

import { CompositionProvider } from '@/providers/CompositionProvider';
import { Slot } from 'expo-router';

export default function RootLayout() {
  return (
    <CompositionProvider>
      <Slot />
    </CompositionProvider>
  );
}
