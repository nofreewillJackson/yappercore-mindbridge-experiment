import React, { useState } from 'react';
import { Text, TouchableOpacity, View ,StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { Switch } from 'react-native-paper';
//? import { router } from 'expo-router';
//? import { Ionicons } from '@expo/vector-icons';
//? tentatively comment out to resolve unused-import lint warnings
const styles = StyleSheet.create({
  // Define any styles you need here
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: colors.light.lightSurface,
    fontSize: 18,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  label: {
    color: colors.light.lightSurface,
    fontSize: 16,
    marginRight: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: colors.light.error,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '50%',
  },
  buttonText: {
    color: colors.light.lightSurface,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default function SettingsScreen() {
  console.log('[SETTINGS] Rendering Settings Screen');
  
  const handleThemeToggle = () => {
    setIsDarkMode(prev => !prev);
    //? optionally persist preference or update a global theme context here, PLACEHOLDER CODE!!
    //! will be modified once a theme has been fully determined and designed 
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
        
        <View style={{ width: '80%' }}>
          <Text style={styles.headerText}>Regular Settings</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Dark Mode</Text>
            <Switch
              value={isDarkMode}
              onValueChange={handleThemeToggle}
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Automatically start on live transcription</Text>
            <Switch
              value={true} // Placeholder, replace with actual state
              onValueChange={() => console.log('[SETTINGS] Automatically start the appilication on live transcription toggled')}
            />
          </View>
        </View>

        <View style={{ width: '80%', marginTop: 40 }}>
          <Text style={styles.headerText}>Advanced Settings</Text>
          {/* Add your advanced settings components here */}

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
