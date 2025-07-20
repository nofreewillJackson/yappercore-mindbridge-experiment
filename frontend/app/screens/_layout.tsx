import React from 'react';
import Navibar from '../components/Navibar';
import { Provider as PaperProvider } from 'react-native-paper';
export default function ScreensLayout() {
  console.log('[SCREENS_LAYOUT] Rendering Screens Layout');

  return (
    <PaperProvider>
      <Navibar />
    </PaperProvider>
  );
}
