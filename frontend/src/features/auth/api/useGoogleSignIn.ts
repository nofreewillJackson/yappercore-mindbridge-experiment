/**
 * Summary — Starts Google OAuth via Supabase and AuthSession; defers session finalization.
 *
 * Layer: adapter (outbound)
 * Responsibilities:
 * - Build redirect URI that matches app.json scheme.
 * - Request provider URL from Supabase.
 * - Open the auth session in the system/browser.
 *
 * Inputs:
 * - None (reads scheme via AuthSession; Supabase client is imported).
 * Outputs:
 * - Promise<void> (side-effect starts OAuth flow).
 * Throws:
 * - Re-throws provider/browser errors for the caller to handle.
 * Notes:
 * - Final session establishment is handled by useSupabaseOAuthRedirect/AuthProvider.
 */
import { supabase } from '@/lib/supabase';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

export const useGoogleSignIn = () => {
  const signInWithGoogle = async () => {
    try {
      // 1. Get the redirect URL for your app
      const redirectUri = AuthSession.makeRedirectUri({
        // The scheme needs to match your app's scheme in app.json
        scheme: 'notenino-exp',
        path: 'auth/callback',
      });

      // 2. Get the Supabase OAuth URL
      const { data, error: initError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUri,
        },
      });

      if (initError) {
        throw initError;
      }

      if (data.url) {
        // 3. Open the URL in a web browser
        // The deep link handler (`useSupabaseOAuthRedirect`) will now take over
        // when the user is redirected back into the app.
        const authResponse = await WebBrowser.openAuthSessionAsync(
          data.url,
          redirectUri
        );

        // If the user cancels the flow, the response type might be 'dismiss' or 'cancel'.
        // We don't need to do anything here because the deep link handler wasn't triggered.
        if (authResponse.type !== 'success') {
          console.log('Google Sign-In was cancelled.');
        }
      }
    } catch (error: any) {
      // Re-throw the error so the Login screen can display an alert.
      throw error;
    }
  };

  return signInWithGoogle;
};
