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
