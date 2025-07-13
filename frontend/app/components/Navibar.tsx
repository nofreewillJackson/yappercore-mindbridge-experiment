import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Text, Platform } from 'react-native';

/**
 * Navibar component that renders a bottom tab navigator with four screens:
 * home, documents, settings, and transcription.
 *
 * Each tab displays an icon and a title, with active and inactive tint colors
 * configured via screenOptions.
 *
 * @returns A configured Tabs navigator component.
 */
export default function Navibar() {
  if (Platform.OS !== 'web') {
    console.log('[NAVIBAR] Rendering Navibar for Mobile');
    return (
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.dark.vibrantAccent,
          tabBarInactiveTintColor: colors.dark.primary,
          tabBarStyle: { backgroundColor: colors.dark.background },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Transcribe',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="mic" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="documents"
          options={{
            title: 'Transcripts',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="document-text" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="_notfound"
          options={{
            title: 'N/A',
            tabBarLabel: () => (
              <Text style={{ color: '#991b1b', fontSize: 12 }}>N/A</Text>
            ),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="logo-buffer" size={size} color="#991b1b" />
            ),
          }}
        />
      </Tabs>
    );
  }
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.dark.vibrantAccent,
        tabBarInactiveTintColor: colors.dark.primary,
        tabBarStyle: { backgroundColor: colors.dark.background },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Transcribe',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="mic" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="documents"
        options={{
          title: 'Transcripts',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="_notfound"
        options={{
          title: 'N/A',
          tabBarLabel: () => (
            <Text style={{ color: '#991b1b', fontSize: 12 }}>N/A</Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="logo-buffer" size={size} color="#991b1b" />
          ),
        }}
      />
    </Tabs>
  );
}
