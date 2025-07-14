import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/login-reg.styles';
import { colors } from '@/constants/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Handle login logic here
    console.log('[LOGIN] Email:', email, 'Password:', password);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="rgb(36,35,111)" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Login</Text>
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor="#aaa"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoFocus
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', marginTop: 16 }}>
            <Text style={{ color: '#fff' }}> Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text
                style={{ color: colors.light.lightSurface, fontWeight: 'bold' }}
              >
                Register
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}
          >
            <Text style={{ color: 'gray' }}>Don&apos;t want an account? </Text>
            <TouchableOpacity
              onPress={() => router.push('/screens/home')}
              style={{ marginLeft: 4 }}
            >
              <Text
                style={{ color: colors.light.lightSurface, fontWeight: 'bold' }}
              >
                Continue as Guest
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>or login with</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socialButtonRow}>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../assets/images/google.png')}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../assets/images/facebook.png')}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../assets/images/apple.jpg')}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
