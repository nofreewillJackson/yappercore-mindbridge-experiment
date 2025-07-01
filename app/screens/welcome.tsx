import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ToastProvider /*, useToast*/ } from 'react-native-toast-notifications';
import React from 'react';
import { colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';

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
  //? const toast = useToast();

  const handlePress = async () => {
    //? COMMENTED OUT TOAST FOR NOW, TOAST WILL BE REINTRODUCED LATER
    //? console.log('[WELCOME] Showing Toast Message');
    //? toast.show('Hello World');
    //? await new Promise(resolve => setTimeout(resolve, 1000));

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
          backgroundColor: colors.light.skyBlue,
        }}
      >
        <Ionicons
          name="mic-sharp"
          size={150}
          color={colors.light.midnightText}
          style={{ marginRight: 8 }}
        />
        <Text style={{ color: colors.light.text, fontSize: 32 }}>
          Welcome to NoteNino
        </Text>
        <Text
          style={{
            color: colors.light.text,
            fontSize: 24,
            textAlign: 'center',
          }}
        >
          Take Voice-Notes with ease!
        </Text>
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{ color: colors.light.text, fontSize: 16, marginRight: 8 }}
            >
              Proceed to Login
            </Text>
            <AntDesign name="caretright" size={20} color="black" />
          </View>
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
