import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ToastProvider, useToast } from 'react-native-toast-notifications';
import React from 'react';
import { colors } from '@/constants/colors';

/*
So this use the toast component from react-native-toast-notifications, create a
function for the rendering of the welcome screen, and then use the toast hook
inside that function to show a toast message when the button is pressed. The
button also navigates to the login screen using the router from expo-router.

WelcomeScreen (Main Export)
└── ToastProvider
    └── WelcomeContent (Uses useToast hook)
        └── SafeAreaView
            └── View with UI
*/

// Inner component that uses the toast hook
function WelcomeContent() {
  const toast = useToast();

  const handlePress = async () => {
    console.log('[WELCOME] Showing Toast Message');
    toast.show('Hello World');
    await new Promise(resolve => setTimeout(resolve, 1000));
    //! FORCED DELAY TO SEE IF TOAST WOULD SHOW PROPERLY,
    //! WILL NEED TO BE REMOVED ON FIRST FRONTEND-UI/UX PULL REQUEST
    console.log('[WELCOME] Navigating to Login Screen');
    router.push('/screens/login');
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgb(36,35,111)',
        }}
      >
        <Text style={{ color: colors.light.text }}>WELCOME.TSX</Text>
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.vibrantAccent,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={handlePress}
        >
          <Text>GO TO LOGIN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Main component that provides the toast context
export default function WelcomeScreen() {
  console.log('[WELCOME] Rendering Welcome Screen');
  return (
    <ToastProvider>
      <WelcomeContent />
    </ToastProvider>
  );
}
