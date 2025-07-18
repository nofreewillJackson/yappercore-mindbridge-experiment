import { Text, /*TouchableOpacity*/ View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
//? import { router } from 'expo-router';
//? import { Ionicons } from '@expo/vector-icons';
//? tentatively comment out to resolve unused-import lint warnings

export default function SettingsScreen() {
  console.log('[SETTINGS] Rendering Settings Screen');
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.light.primary,
        }}
      >
        <Text style={{ color: colors.light.lightSurface, fontWeight: 'bold' }}>
          SETTINGS.TSX
        </Text>
      </View>
    </SafeAreaView>
  );
}
