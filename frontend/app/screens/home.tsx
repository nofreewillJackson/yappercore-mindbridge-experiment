import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
        <Text style={{ color: colors.light.lightSurface, fontWeight: 'bold' }}>
          HOME.TSX
        </Text>
      </View>
    </SafeAreaView>
  );
}
