import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { Switch } from 'react-native-paper';
//? import { router } from 'expo-router';
//? import { Ionicons } from '@expo/vector-icons';
//? tentatively comment out to resolve unused-import lint warnings

export default function SettingsScreen() {
  console.log('[SETTINGS] Rendering Settings Screen');
  
  const handleThemeToggle = () => {
    setIsDarkMode(prev => !prev);
    // optionally persist preference or update a global theme context here
  };

  const [isDarkMode, setIsDarkMode] = useState(false); // theme state, if !isDarkMode, use light theme

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: isDarkMode ? colors.dark.primary : colors.light.primary,
          // add line above to set background color based on dark mode, ask @A-J21 to see if
          // we should make this behavior consistent across all screens
        }}
      >
        <Text style={{ color: colors.light.lightSurface, fontWeight: 'bold' }}>
          SETTINGS.TSX
        </Text>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}
        >
          <Text style={{ color: colors.light.lightSurface, marginRight: 10 }}>
            Dark Mode
          </Text>
          <Switch
            value={isDarkMode}
            onValueChange={handleThemeToggle}
          />
        </View>
         <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.error,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
          onPress={() => {
            console.log('[SETTINGS] USER WANTS TO DELETE THEIR ACCOUNT');
            //router.push('/login');
            console.warn('Delete account functionality not implemented yet');
          }}
        >
          
          <Text>Delete Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
