/**
 * Summary — Auth screen for email/password and Google OAuth.
 *
 * Layer: controller (view)
 * Responsibilities:
 * - Collect credentials and call useLogin().
 * - Start Google flow via useGoogleSignIn().
 * - Reflect loading/errors in UI.
 *
 * Inputs:
 * - User input events; feature hooks from CompositionProvider.
 * Outputs:
 * - Auth attempts; navigation is performed by AuthProvider on session change.
 * Throws:
 * - None (surface issues via Alert).
 * Notes:
 * - Never store secrets beyond local state; rely on Supabase-hosted auth.
 */
import React, { useState } from 'react';
import { Alert, SafeAreaView, Text, View } from 'react-native';
import { useFeatures } from '@/providers/CompositionProvider';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const LoginScreen = () => {
  const { useLogin, useGoogleSignIn } = useFeatures();
  const login = useLogin();
  const googleSignIn = useGoogleSignIn(); // This now returns a single function

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailLogin = async () => {
    setIsLoading(true);
    const { error } = await login(email, password);
    setIsLoading(false);
    if (error) Alert.alert('Login Failed', error.message);
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await googleSignIn();
      // On success, AuthProvider will handle the redirect automatically.
    } catch (error: any) {
      Alert.alert('Google Sign-In Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        gap: 16,
        backgroundColor: '#111',
      }}
    >
      <Text
        style={{
          color: 'white',
          fontSize: 32,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 24,
        }}
      >
        NoteNino
      </Text>

      <Input
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        editable={!isLoading}
      />
      <Input
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        editable={!isLoading}
      />

      {/* FIX: Pass isLoading state to the Button components */}
      <View style={{ gap: 16, marginTop: 8 }}>
        <Button onPress={handleEmailLogin} isLoading={isLoading}>
          Login with Email
        </Button>
        <Button onPress={handleGoogleLogin} isLoading={isLoading}>
          Continue with Google
        </Button>
      </View>
    </SafeAreaView>
  );
};
