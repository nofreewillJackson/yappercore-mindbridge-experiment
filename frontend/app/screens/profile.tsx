import { Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  console.log('[PROFILE] Rendering Profile Screen');

  // Replace these with real user data / context (@EathenW @JoshuaEgwa @AzureVauban)
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://via.placeholder.com/100',
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          backgroundColor: colors.light.primary,
          paddingTop: 40,
        }}
      >
        {/* Avatar */}
        <Image
          source={{ uri: user.avatarUrl }}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            marginBottom: 20,
          }}
        />

        {/* Name */}
        <Text
          style={{
            fontSize: 22,
            fontWeight: '600',
            color: colors.light.lightSurface,
            marginBottom: 8,
          }}
        >
          {user.name}
        </Text>

        {/* Email */}
        <Text style={{ fontSize: 16, color: colors.light.lightSurface }}>
          {user.email}
        </Text>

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
            console.log('[HOME] Navigating to LOGIN Screen');
            router.push('/login');
          }}
        >
          <Ionicons
            name="log-in"
            size={20}
            color={colors.light.primary}
            style={{ marginRight: 8 }}
          />
          <Text>Log out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
