import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View, TouchableOpacity, StatusBar, TextInput} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../assets/style/login-reg.styles';

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log('[REGISTER] Rendering Register Screen');

  const handleRegister = () => {
    // Handle login logic here
    console.log('[REGISTER] Name:', name,'Email: ',email, 'Password:', password);
  };  

  return (
    <View style={styles.root}>
          <StatusBar barStyle="light-content" backgroundColor="rgb(36,35,111)" />
          <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
              <Text style={styles.title}>Register</Text>
              <TextInput
                style={styles.input}
                placeholder="Username"
                placeholderTextColor="#aaa"
                autoCapitalize="none"
                keyboardType="default"
                value={name}
                onChangeText={setName}
                autoFocus
              />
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
              <TouchableOpacity
                style={styles.button}
                onPress={handleRegister}
              >
                <Text style={styles.buttonText}>Register</Text>
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', marginTop: 16 }}>
                <Text style={{ color: '#fff' }}> Already have a account </Text>
                <TouchableOpacity onPress={() => router.push('/screens/login')}>
                  <Text style={{ color: '#ffd600', fontWeight: 'bold' }}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>
  );
}