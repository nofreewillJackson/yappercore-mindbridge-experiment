import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DocumentsScreen() {
  console.log('[DOCUMENTS] Rendering Documents Screen');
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
        <Text style={{ color: 'rgb(206,229,230)' }}>DOCUMENTS.TSX</Text>
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: 'rgb(238,239,91)',
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {
            console.log('[DOCUMENTS] Navigating to Transcription Screen');
            router.push('/screens/transcription');
          }}
        >
          <Text>GO TO TRANSCRIPTION</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: 'rgb(238,239,91)',
            padding: 10,
            borderRadius: 5,
            width: '50%',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {
            console.log('[DOCUMENTS] Navigating to Home Screen');
            router.push('/screens/home');
          }}
        >
          <Text>GO TO HOME</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
