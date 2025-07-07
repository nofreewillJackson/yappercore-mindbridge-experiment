import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ToastProvider /*, useToast*/ } from 'react-native-toast-notifications';
import React from 'react';
import { colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { styles } from '../../assets/style/welcome.styles';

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

  const handlePressLogin = async () => {
    //? COMMENTED OUT TOAST FOR NOW, TOAST WILL BE REINTRODUCED LATER
    //? console.log('[WELCOME] Showing Toast Message');
    //? toast.show('Hello World');
    //? await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('[WELCOME] Navigating to Login Screen');
    router.push('/screens/login');
  };

  const handlePressRegister = async () => {
    //? COMMENTED OUT TOAST FOR NOW, TOAST WILL BE REINTRODUCED LATER
    //? console.log('[WELCOME] Showing Toast Message');
    //? toast.show('Hello World');
    //? await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('[WELCOME] Navigating to Register Screen');
    router.push('/screens/register');
  };
  const handlePressHome = async () => {
    //? COMMENTED OUT TOAST FOR NOW, TOAST WILL BE REINTRODUCED LATER
    //? console.log('[WELCOME] Showing Toast Message');
    //? toast.show('Hello World');
    //? await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('[WELCOME] Navigating to Register Screen');
    router.push('/screens/home');
  };

  return (
     <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View style={styles.container}>
        <Ionicons
          name="mic-sharp"
          size={150}
          color={colors.light.midnightText}
          style={styles.icon}
        />
        
        <Text style={styles.title}>
          Welcome to NoteNino
        </Text>
        <Text style={styles.subtitle}>
          Take Voice-Notes with ease!
        </Text>


        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.button}
            onPress={handlePressLogin}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>
                 Login
              </Text>
              <AntDesign name="caretright" size={20} color="black" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={handlePressRegister}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>
                Sign Up
              </Text>
              <AntDesign name="caretright" size={20} color="black" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={handlePressHome}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>
                Home
              </Text>
            </View>
          </TouchableOpacity>
        </View>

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
