import React from 'react';
import { Platform } from 'react-native';
import { Slot } from 'expo-router';
import Navibar from '../components/Navibar';

export default function ScreensLayout() {
  if (Platform.OS === 'web') {
    return <Slot />;
  }
  return <Navibar />;
}
