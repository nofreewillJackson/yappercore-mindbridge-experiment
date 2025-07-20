import { Stack } from 'expo-router';
import React from 'react';
import { colors } from '@/constants/colors';
import { Platform } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
/**
 * The `_layout.tsx` file defines the navigation layout and structure for all routes
 * at its directory level and below. In an Expo Router project, it acts like a wrapper
 * that can provide navigators (e.g. Stack, Tabs) and persistent UI (headers, footers, etc).
 *
 * All screens in the same directory as this file will render within the layout defined here.
 * This file is essential to create navigation hierarchies such as stacks or tab groups.
 */

//? when implementing authentication, wrap the entire app in an authentication provider
//? to manage user state and access control across all screens.
//? This allows you to conditionally render screens based on authentication status.
// import { AuthProvider } from "../context/AuthContext"; // Example context provider
// this comment is for @JoshuaEgwa, @A-J21, @AzureVauban, and @EathenW

export default function RootLayout() {
  return (
    <PaperProvider>
      <Stack initialRouteName="index" screenOptions={{ headerShown: false }}>
        {/* public / auth */}
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />

        <Stack.Screen
          name="screens"
          options={
            Platform.OS !== 'web'
              ? {
                  headerShown: true,
                  gestureEnabled: true,
                  statusBarHidden: false,
                  headerBackVisible: false,
                  headerBackTitle: '',
                  headerTitle: '',
                  headerStyle: { backgroundColor: colors.light.primary },
                }
              : {}
          }
        />
      </Stack>
    </PaperProvider>
  );
}
