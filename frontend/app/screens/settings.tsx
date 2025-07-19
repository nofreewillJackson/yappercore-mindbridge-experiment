import { colors } from '@/constants/colors';
import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Button,
  List,
  Switch,
  Dialog,
  Portal,
  TextInput,
  HelperText,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { Dropdown } from 'react-native-paper-dropdown';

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

/**
 * SettingsScreen
 *
 * A React Native screen component that renders user-configurable settings.
 *
 * Features:
 * - Dark Mode toggle to switch between light and dark themes.
 * - Auto-start Live Transcription toggle to enable or disable automatic transcription on startup.
 * - Accordion groups for organizing "Regular" and "Advanced" settings sections.
 * - A "Delete Account" button (stubbed with a console warning).
 *
 * Internals:
 * - Uses useState hooks to manage `isDarkMode`, `expandedId`, `enableStartLiveTranscription`, etc.
 *
 * @returns A JSX element representing the settings screen.
 */
export default function SettingsScreen() {
  console.log('[SETTINGS] Rendering Settings Screen');
  const username = 'User'; //? Placeholder for username, replace with actual user data retrieval logic, @EathenW, @JoshuaEgwa, @A-J21

  const [isLightMode, setIsLightMode] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('regular');
  const [enableStartLiveTranscription, setEnableStartLiveTranscription] =
    useState(false);
  const [enableAutoPauseOnSilence, setEnableAutoPauseOnSilence] =
    useState(false);
  const [enableAutomaticSync, setEnableAutomaticSync] = useState(false);
  const [confidenceHighlightThreshold, setConfidenceHighlightThreshold] =
    useState(0.5);

  const [dialogVisible, setDialogVisible] = useState(false);
  const showDialog = () => setDialogVisible(true);
  const hideDialog = () => setDialogVisible(false);

  const [currentUsernameInputText, setCurrentUsernameInputText] =
    React.useState('');

  const [language, setLanguage] = useState('');
  const [secondaryLanguage, setSecondaryLanguage] = useState('');
  const languageList = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    // etc.
  ];
  /**
   * Toggles the application theme between light and dark modes.
   * Updates the `isLightMode` state.
   */
  const handleThemeToggle = () => {
    // `prev => !prev` inverts that value—if it was `true`, it becomes `false`,
    // and vice versa.
    setIsLightMode(prev => !prev);
  };
  /**
   * Toggles the auto-start live transcription feature.
   * Updates the `enableStartLiveTranscription` state and logs the new value.
   */
  const handleStartLiveTranscriptionToggle = () => {
    setEnableStartLiveTranscription(prev => !prev);
    console.log(
      '[SETTINGS] Auto-start Live Transcription set to',
      !enableStartLiveTranscription
    );
  };
  /**
   * Toggles the automatic pause-on-silence behavior for live transcription.
   * Updates the `enableAutoPauseOnSilence` state and logs the new value.
   */
  const handleAutoPauseToggle = () => {
    setEnableAutoPauseOnSilence(prev => !prev);
    console.log(
      '[SETTINGS] Auto-pause on silence set to',
      !enableAutoPauseOnSilence
    );
  };

  /**
   * Toggles automatic document synchronization.
   * Updates the `enableAutomaticSync` state and logs the new value.
   */
  const handleAutomaticSyncToggle = () => {
    setEnableAutomaticSync(prev => !prev);
    console.log('[SETTINGS] Automatic sync set to', !enableAutomaticSync);
  };

  /**
   * Modify the confidence highlight threshold for live transcription.
   * This function updates the threshold value used to highlight words based on their confidence score.
   * Updates the `confidenceHighlightThreshold` state and logs the new value.
   */
  const handleConfidenceHighlightThresholdChange = (value: number) => {
    setConfidenceHighlightThreshold(value);
    console.log(
      '[SETTINGS] Confidence highlight threshold set to',
      value.toString().slice(0, 4)
    );
  };

  /**
   * Handles the selection of a language from the dropdown.
   * Updates the `language` state with the selected language value.
   */
  const handleLanguageSelect = (value?: string) => {
    if (value !== undefined) {
      setLanguage(value);
      console.log('[SETTINGS] Selected language:', value);
    }
  };
  const handleSecondaryLanguageSelect = (value?: string) => {
    if (value !== undefined) {
      setSecondaryLanguage(value);
      console.log('[SETTINGS] Selected language:', value);
    }
  };
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          backgroundColor: isLightMode
            ? colors.dark.primary
            : colors.light.primary,
        }}
      >
        <List.AccordionGroup
          expandedId={expandedId ?? undefined}
          onAccordionPress={id =>
            setExpandedId(prev => {
              const newId = id.toString();
              return prev === newId ? null : newId;
            })
          }
        >
          <List.Accordion
            title="Settings"
            id="regular"
            titleStyle={styles.headerText}
            theme={{
              colors: {
                background: isLightMode
                  ? colors.dark.primary
                  : colors.light.primary,
              },
            }}
            style={{
              backgroundColor: isLightMode
                ? colors.dark.primary
                : colors.light.primary,
            }}
          >
            {/* NORMAL SETTINGS */}
            <View style={styles.row}>
              <Text style={styles.label}>Dark Mode</Text>
              <Switch value={isLightMode} onValueChange={handleThemeToggle} />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Auto-start Live Transcription</Text>
              <Switch
                value={enableStartLiveTranscription}
                onValueChange={handleStartLiveTranscriptionToggle}
              />
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Sync documents automatically</Text>
              <Switch
                value={enableAutomaticSync}
                onValueChange={handleAutomaticSyncToggle}
              />
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>
                Default Primary Transcription Language
              </Text>
              <Dropdown
                label="Transcription Language"
                placeholder="Select Language"
                options={languageList}
                value={language}
                onSelect={handleLanguageSelect}
              />
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>
                Default Secondary Transcription Language
              </Text>
              <Dropdown
                label="Secondary Transcription Language"
                placeholder="Select Language"
                options={languageList}
                value={secondaryLanguage}
                onSelect={handleSecondaryLanguageSelect}
              />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>
                Confidence Highlight Threshold:{' '}
                {confidenceHighlightThreshold.toString().slice(0, 4)}
              </Text>
              <Slider
                value={confidenceHighlightThreshold}
                onValueChange={handleConfidenceHighlightThresholdChange}
                minimumValue={0}
                maximumValue={1}
                step={0.1}
                minimumTrackTintColor={
                  isLightMode
                    ? colors.dark.electricBlue
                    : colors.light.vibrantAccent
                }
                maximumTrackTintColor={
                  isLightMode
                    ? colors.dark.lightSurface
                    : colors.light.lightSurface
                }
                thumbTintColor={
                  isLightMode
                    ? colors.dark.electricBlue
                    : colors.light.vibrantAccent
                }
                style={{ flex: 1, marginLeft: 10, marginRight: 10, height: 40 }}
              />
            </View>
          </List.Accordion>
          <List.Accordion
            title="Advanced Settings"
            id="advanced"
            titleStyle={styles.headerText}
            theme={{
              colors: {
                background: isLightMode
                  ? colors.dark.primary
                  : colors.light.primary,
              },
            }}
            style={{
              backgroundColor: isLightMode
                ? colors.dark.primary
                : colors.light.primary,
            }}
          >
            {/* ADVANCED SETTINGS */}
            <View style={styles.row}>
              <Text style={styles.label}>Pause Transcription on Silence</Text>
              <Switch
                value={enableAutoPauseOnSilence}
                onValueChange={handleAutoPauseToggle}
              />
            </View>
          </List.Accordion>
        </List.AccordionGroup>
        <Portal>
          <Dialog
            visible={dialogVisible}
            onDismiss={hideDialog}
            style={{
              backgroundColor: isLightMode
                ? colors.dark.primary
                : colors.light.primary,
            }}
          >
            <Dialog.Title
              style={[styles.headerText, { color: colors.dark.error }]}
            >
              Confirm Deletion
            </Dialog.Title>
            <Dialog.Content
              style={{
                paddingBottom: 20,
                backgroundColor: isLightMode
                  ? colors.dark.primary
                  : colors.light.primary,
              }}
            >
              <Text
                style={[
                  styles.bodyText,
                  { color: colors.dark.error, marginBottom: 16 },
                ]}
              >
                Are you sure you want to delete your account? This action cannot
                be undone.
              </Text>
              <TextInput
                label="Type your username to confirm"
                value={currentUsernameInputText}
                onChangeText={text => setCurrentUsernameInputText(text)}
              />
              <HelperText
                type={currentUsernameInputText === username ? 'info' : 'error'}
                style={{
                  color:
                    currentUsernameInputText === username ? 'green' : 'red',
                }}
              >
                {currentUsernameInputText === username
                  ? 'User matches input'
                  : 'Input does not match username'}
              </HelperText>
            </Dialog.Content>
            <Dialog.Actions>
              <Button
                style={{
                  backgroundColor: isLightMode ? '#18181b' : '#27272a',
                  width: '50%',
                }}
                onPress={hideDialog}
              >
                <Text
                  style={[styles.bodyText, { color: colors.dark.lightSurface }]}
                >
                  Cancel
                </Text>
              </Button>
              <Button
                disabled={currentUsernameInputText !== username}
                style={{
                  backgroundColor:
                    currentUsernameInputText !== username
                      ? '#777' // grayed out when disabled
                      : isLightMode
                        ? '#18181b'
                        : '#27272a',
                  width: '50%',
                  opacity: currentUsernameInputText !== username ? 0.5 : 1,
                }}
                onPress={() => {
                  hideDialog();
                  console.warn(
                    'Delete account functionality not implemented yet'
                  );
                  // TODO: Call delete account logic here (@EathenW, @JoshuaEgwa)
                }}
              >
                <Text style={[styles.bodyText, { color: colors.dark.error }]}>
                  Delete
                </Text>
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
        <TouchableOpacity style={styles.deleteButton} onPress={showDialog}>
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
