/**
 * Summary — App shell that mounts global providers and exposes the routing slot.
 *
 * Layer: app
 * Responsibilities:
 * - Install polyfills required by RN/Expo.
 * - Mount CompositionProvider (which mounts AuthProvider) once.
 * - Render <Slot/> so route files control screens.
 *
 * Inputs:
 * - Child routes discovered by expo-router.
 * Outputs:
 * - A single, shared React context tree for the entire app.
 * Throws:
 * - None.
 * Notes:
 * - No feature logic here. If you need state, put it in a provider below.
 */

import 'react-native-url-polyfill/auto'; // keep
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
