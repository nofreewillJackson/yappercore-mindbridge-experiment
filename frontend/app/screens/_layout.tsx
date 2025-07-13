import React from 'react';
import { Platform } from 'react-native';
import { Slot } from 'expo-router';
import Navibar from '../components/Navibar';

export default function ScreensLayout() {
  // Don't render Navibar on web to avoid conflicts with Expo Router
  if (Platform.OS === 'web') {
    return <Slot />;
  }

  return <Navibar />;
}
