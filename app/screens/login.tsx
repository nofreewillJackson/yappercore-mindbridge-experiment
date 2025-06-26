import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';

export default function LoginScreen() {
  console.log('[LOGIN] Rendering Login Screen');
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgb(36,35,111)',
      }}
    >
      <Text style={{ color: 'rgb(206,229,230)' }}>LOGIN.TSX</Text>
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
          console.log('[LOGIN] Navigating to Register Screen');
          router.push('/screens/register');
        }}
      >
        <Text>GO TO REGISTER</Text>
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
          console.log('[LOGIN] Navigating to Welcome Screen');
          router.push('/screens/welcome');
        }}
      >
        <Text>GO TO WELCOME</Text>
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
          console.log('[LOGIN] Navigating to Home Screen');
          router.push('/screens/home');
        }}
      >
        <Text>GO TO HOME</Text>
      </TouchableOpacity>
    </View>
  );
}
