import { colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Button,
  Dialog,
  Divider,
  HelperText,
  Menu,
  Portal,
  TextInput,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerText: {
    color: colors.light.lightSurface,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'left',
    alignSelf: 'stretch',
    marginLeft: 20,
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: 'transparent',
    width: '90%',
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
  divider: {
    backgroundColor: colors.light.secondary,
    marginVertical: 10,
    height: 1,
    width: Platform.OS === 'web' ? '100%' : '90%',
    alignSelf: 'center',
  },
  menuButton: {
    borderColor: colors.light.vibrantAccent,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: 'transparent',
    width: '100%',
    alignSelf: 'center',
  },

  menuButtonContent: {
    justifyContent: 'space-between',
    height: 45,
  },

  menuButtonLabel: {
    color: colors.light.lightSurface,
    fontSize: 16,
    textAlign: 'left',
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
  const [appLanguage, setAppLanguage] = useState('English');
  const [visible, setVisible] = useState(false);
  const languageList = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    // etc.
  ];
  const selectedLanguage = languageList.find(
    lang => lang.value === appLanguage
  );

  const displayLanguageLabel = selectedLanguage
    ? selectedLanguage.label
    : appLanguage;
  const handleLanguageSelect = (value?: string) => {
    if (value !== undefined) {
      setAppLanguage(value);
      console.log('[SETTINGS] Selected language:', value);
    }
  };

  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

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
        {/* Avatar ICON */}
        <Image
          source={{ uri: user.avatarUrl }}
          style={{ width: 150, height: 150, backgroundColor: 'gray' }}
        />
        <Divider style={styles.divider} />
        <Text style={styles.headerText}>Profile Information</Text>
        <View style={styles.row}>
          {/* Name */}
          <Text style={styles.label}>Name</Text>
          <Text style={styles.bodyText}>{user.name}</Text>
        </View>
        <View style={styles.row}>
          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <Text style={styles.bodyText}>{user.email}</Text>
        </View>
        <Divider style={styles.divider} />
        <Text style={styles.headerText}>Preferences</Text>
        <View style={styles.row}>
          {/* Language */}
          <Text style={styles.label}>Language</Text>
          <Text style={styles.bodyText}>
            {/* MAKE SURE TO EDIT THIS LATER, ADD A DROPDOWN SELCTION MENU user.language*/}
            <Menu
              visible={visible}
              onDismiss={() => setVisible(false)}
              anchor={
                <Button
                  mode="outlined"
                  onPress={() => setVisible(true)}
                  style={styles.menuButton}
                  contentStyle={styles.menuButtonContent}
                  labelStyle={styles.menuButtonLabel}
                >
                  {displayLanguageLabel}
                </Button>
              }
            >
              {languageList.map(lang => (
                <Menu.Item
                  key={lang.value}
                  onPress={() => {
                    handleLanguageSelect(lang.value);
                    setVisible(false);
                  }}
                  title={lang.label}
                />
              ))}
            </Menu>
          </Text>
        </View>
        <Divider style={styles.divider} />
        <Text style={styles.headerText}>Support</Text>
        <View style={styles.row}>
          {/* FEEDBACK*/}
          <Text style={styles.label}>Feedback</Text>
          <TouchableOpacity onPress={() => setFeedbackVisible(true)}>
            <Text
              style={[
                styles.bodyText,
                { textDecorationLine: 'underline', fontWeight: 'bold' },
              ]}
            >
              Feedback
            </Text>
          </TouchableOpacity>
          <Portal>
            <Dialog
              style={{ backgroundColor: colors.light.primary }}
              visible={feedbackVisible}
              onDismiss={() => setFeedbackVisible(false)}
            >
              <Dialog.Title
                style={{ fontWeight: 'bold', color: colors.light.lightSurface }}
              >
                Send Feedback
              </Dialog.Title>
              <Dialog.Content>
                <TextInput
                  multiline
                  numberOfLines={4}
                  placeholder="Write your feedback here..."
                  placeholderTextColor={colors.light.secondary}
                  value={feedbackText}
                  textColor={colors.light.secondary}
                  onChangeText={setFeedbackText}
                  style={{ backgroundColor: 'transparent' }}
                />
                <HelperText
                  type={feedbackText.trim().length === 0 ? 'error' : 'info'}
                  visible={feedbackText.trim().length === 0}
                >
                  {feedbackText.trim().length === 0 && 'Feedback is required'}
                </HelperText>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setFeedbackVisible(false)}>
                  Cancel
                </Button>
                <Button
                  onPress={() => {
                    // Handle feedback submission logic here, e.g, send to NoteNino work email address
                    // ? @JoshuaEgwa is this possible to do? if so code will be added later for it
                    console.log('[PROFILE] Feedback Submitted:', feedbackText);
                    setFeedbackVisible(false);
                  }}
                >
                  Submit
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
        </View>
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
