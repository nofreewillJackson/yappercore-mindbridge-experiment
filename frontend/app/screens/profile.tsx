import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerText: {
    color: colors.light.lightSurface,
    fontSize: 18,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
  },
  label: {
    color: colors.light.lightSurface,
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    marginTop: 20,
    backgroundColor: colors.light.error,
    padding: 10,
    borderRadius: 5,
    width: Platform.OS === 'web' ? '100%' : '90%',
    alignSelf: 'center',
  },
  deleteText: {
    color: colors.light.lightSurface,
    textAlign: 'center',
  },
  bodyText: {
    color: colors.light.lightSurface,
    fontSize: 16,
  },
});

export default function ProfileScreen() {
  console.log('[PROFILE] Rendering Profile Screen');

  // Replace these with real user data / context (@EathenW @JoshuaEgwa @AzureVauban)
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://placehold.co/100x100',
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
          source={{ uri: 'https://placehold.co/150x150' }}
          style={{ width: 150, height: 150, backgroundColor: 'gray' }}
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

        <Text
          style={[
            styles.headerText,
            {
              textAlign: 'left',
              alignSelf: 'stretch',
              marginLeft: 20,
              marginTop: 20,
            },
          ]}
        >
          Account
        </Text>
        <Text
          style={[
            styles.headerText,
            {
              textAlign: 'left',
              alignSelf: 'stretch',
              marginLeft: 20,
              marginTop: 20,
            },
          ]}
        >
          Preferences
        </Text>
        <Text
          style={[
            styles.headerText,
            {
              textAlign: 'left',
              alignSelf: 'stretch',
              marginLeft: 20,
              marginTop: 20,
            },
          ]}
        >
          Support
        </Text>
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: colors.light.error,
            padding: 10,
            borderRadius: 5,
            width: '90%',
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
