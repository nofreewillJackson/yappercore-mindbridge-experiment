import { Link, Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Text, Platform, View } from 'react-native';

/**
 * Navibar component that renders a bottom tab navigator with four screens:
 * home, documents, settings, and transcription.
 *
 * Each tab displays an icon and a title, with active and inactive tint colors
 * configured via screenOptions.
 *
 * For web: Renders a vertical sidebar navigation on the left
 * For mobile: Renders a horizontal bottom tab bar
 *
 * @returns A configured navigation component.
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
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    );
  }

  // Web platform - Vertical sidebar navigation
  return (
    <View style={{ flexDirection: 'row', flex: 1 }}>
      {/* Vertical Navigation Sidebar */}
      <View
        style={{
          width: '20%',
          backgroundColor: colors.dark.background,
          paddingVertical: 16,
          borderRightWidth: 1,
          borderRightColor: colors.dark.primary + '20',
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}
      >
        {/* App Logo/Title */}
        <View style={{ marginBottom: 32, alignItems: 'center' }}>
          <Text
            style={{
              color: colors.dark.vibrantAccent,
              fontSize: 12,
              fontWeight: 'bold',
              marginTop: 4,
            }}
          >
            NoteNino
          </Text>
        </View>

        {/* Navigation Links */}
        <View style={{ gap: 24 }}>
          <Link
            href="/screens/home"
            style={{
              alignItems: 'center',
              textDecorationLine: 'none',
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Ionicons name="mic" size={24} color={colors.dark.primary} />
            <Text
              style={{
                color: colors.dark.primary,
                marginTop: 4,
                fontSize: 24,
                textAlign: 'center',
              }}
            >
              Transcribe
            </Text>
          </Link>

          <Link
            href="/screens/documents"
            style={{
              alignItems: 'center',
              textDecorationLine: 'none',
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Ionicons
              name="document-text"
              size={24}
              color={colors.dark.primary}
            />
            <Text
              style={{
                color: colors.dark.primary,
                marginTop: 4,
                fontSize: 24,
                textAlign: 'center',
              }}
            >
              Transcripts
            </Text>
          </Link>

          <Link
            href="/screens/settings"
            style={{
              alignItems: 'center',
              textDecorationLine: 'none',
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Ionicons name="settings" size={24} color={colors.dark.primary} />
            <Text
              style={{
                color: colors.dark.primary,
                marginTop: 4,
                fontSize: 24,
                textAlign: 'center',
              }}
            >
              Settings
            </Text>
          </Link>
          <Link
            href="/screens/profile"
            style={{
              alignItems: 'center',
              textDecorationLine: 'none',
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Ionicons name="person" size={24} color={colors.dark.primary} />
            <Text
              style={{
                color: colors.dark.primary,
                marginTop: 4,
                fontSize: 24,
                textAlign: 'center',
              }}
            >
              Profile
            </Text>
          </Link>

          <Link
            href="../login"
            style={{
              alignItems: 'center',
              textDecorationLine: 'none',
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Ionicons name="push" size={24} color={colors.dark.primary} />
            <Text
              style={{
                color: colors.dark.primary,
                marginTop: 4,
                fontSize: 24,
                textAlign: 'center',
              }}
            >
              Log out
            </Text>
          </Link>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={{ flex: 1 }}>
        {/* This is where your screen content will render */}
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { display: 'none' },
          }}
        >
          <Tabs.Screen name="home" />
          <Tabs.Screen name="documents" />
          <Tabs.Screen name="settings" />
          <Tabs.Screen name="profile" />
        </Tabs>
      </View>
    </View>
  );
}
