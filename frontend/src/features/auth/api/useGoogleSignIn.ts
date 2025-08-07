// /home/temp/dev/repos/NoteNino/frontend/src/features/auth/api/useGoogleSignIn.ts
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
