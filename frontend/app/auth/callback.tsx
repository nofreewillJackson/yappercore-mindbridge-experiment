/**
 * Summary — OAuth return screen; waits for AuthProvider to detect session, then routes in.
 *
 * Layer: controller
 * Responsibilities:
 * - Observe { user } and redirect once authenticated.
 *
 * Inputs:
 * - Auth context { user }.
 * Outputs:
 * - Navigation to /(tabs)/home after session exists.
 * Throws:
 * - None.
 * Notes:
 * - This file does not parse tokens. Token handling occurs in useSupabaseOAuthRedirect/AuthProvider.
 */
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/providers/AuthProvider';
import { ActivityIndicator, View } from 'react-native';

const AuthCallback = () => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // The AuthProvider detects the new user from the redirect.
    // Once the user object is available, we can safely redirect.
    if (user) {
      router.replace('/(tabs)/home');
    }
  }, [user, router]);

  // Display a loading spinner while we wait for the redirect.
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
};

export default AuthCallback;
