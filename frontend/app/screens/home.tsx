import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';

export default function HomeScreen() {
  console.log('[HOME] Rendering Home Screen');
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
        <Text style={{ color: colors.light.lightSurface }}>HOME.TSX</Text>

        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.lightSurface,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
          onPress={() => {
            console.log('[HOME] Navigating to Transcription Screen');
            router.push('/screens/transcription');
          }}
        >
          <Ionicons
            name="mic-sharp"
            size={20}
            color="rgb(36,35,111)"
            style={{ marginRight: 8 }}
          />
          <Text>GO TO TRANSCRIPTION</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.lightSurface,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
          onPress={() => {
            console.log('[HOME] Navigating to Documents Screen');
            router.push('/screens/documents');
          }}
        >
          <Ionicons
            name="folder"
            size={20}
            color="rgb(36,35,111)"
            style={{ marginRight: 8 }}
          />
          <Text>GO TO DOCUMENTS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.lightSurface,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
          onPress={() => {
            console.log('[HOME] Navigating to LOGIN Screen');
            router.push('/login');
          }}
        >
          <Ionicons
            name="log-in"
            size={20}
            color="rgb(36,35,111)"
            style={{ marginRight: 8 }}
          />
          <Text>GO TO LOGIN</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.lightSurface,
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
          onPress={() => {
            console.log('[HOME] Navigating to Settings Screen');
            router.push('/screens/settings');
          }}
        >
          <Ionicons
            name="settings"
            size={20}
            color="rgb(36,35,111)"
            style={{ marginRight: 8 }}
          />
          <Text>GO TO SETTINGS</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
