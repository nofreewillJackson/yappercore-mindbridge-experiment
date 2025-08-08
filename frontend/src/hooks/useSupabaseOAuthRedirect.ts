/**
 * Summary — Listens for OAuth deep links and sets Supabase session on native.
 *
 * Layer: adapter (inbound)
 * Responsibilities:
 * - Subscribe to Linking 'url'.
 * - Parse #access_token/refresh_token and call supabase.auth.setSession (native only).
 *
 * Inputs:
 * - Deep-link URL: notenino-exp://auth/callback#access_token=...&refresh_token=...
 * Outputs:
 * - A valid Supabase session on the device (when tokens are present).
 * Throws:
 * - None (logs parsing or setSession failures).
 * Notes:
 * - On web, Supabase auto-detects the URL; do nothing there.
 */
import { useEffect } from 'react';
import * as Linking from 'expo-linking';
import { supabase } from '@/lib/supabase';
import { Platform } from 'react-native';

export const useSupabaseOAuthRedirect = () => {
  useEffect(() => {
    const handleDeepLink = (url: string) => {
      // On native platforms, we need to manually handle the session
      // because there's no browser URL for the client to detect.
      if (Platform.OS !== 'web') {
        const params = new URL(url).hash.substring(1).split('&');
        const accessToken = params
          .find(p => p.startsWith('access_token='))
          ?.split('=')[1];
        const refreshToken = params
          .find(p => p.startsWith('refresh_token='))
          ?.split('=')[1];

        if (accessToken && refreshToken) {
          supabase.auth
            .setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            })
            .catch(err =>
              console.error('Failed to set session from deep link:', err)
            );
        }
      }
    };

    // Listen for incoming deep links while the app is running
    const sub = Linking.addEventListener('url', ({ url }) =>
      handleDeepLink(url)
    );

    // Handle the initial URL that the app was opened with
    Linking.getInitialURL().then(url => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => sub.remove();
  }, []);
};

/* import { useEffect } from 'react';
import * as Linking from 'expo-linking';

// No longer need to import supabase here

export const useSupabaseOAuthRedirect = () => {
  useEffect(() => {
    const handleDeepLink = (url: string) => {
      // THE FIX: We only check if it's an auth URL.
      // We no longer call any Supabase functions here.
      // The AuthProvider's onAuthStateChange listener will handle the new session.
      if (!url.includes('#access_token=')) {
        return;
      }
      console.log('Auth callback detected. AuthProvider will handle the session.');
    };

    const sub = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));

    Linking.getInitialURL().then(url => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => sub.remove();
  }, []);
}; */
