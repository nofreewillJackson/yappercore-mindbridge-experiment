import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { Switch, List } from 'react-native-paper';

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
    width: '50%',
    alignSelf: 'center',
  },
  deleteText: {
    color: colors.light.lightSurface,
    textAlign: 'center',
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
 * - Uses useState hooks to manage `isDarkMode`, `expandedId`, and `enableStartLiveTranscription`.
 *
 * @remarks
 * // Right here: handleThemeToggle and handleStartLiveTranscriptionToggle invert their respective boolean states
 * // and log the new value to the console, causing the UI and color scheme to update.
 *
 * @returns A JSX element representing the settings screen.
 */
export default function SettingsScreen() {
  console.log('[SETTINGS] Rendering Settings Screen');

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('regular');
  const [enableStartLiveTranscription, setEnableStartLiveTranscription] = useState(false);

  const handleThemeToggle = () => {
    setIsDarkMode(prev => !prev);
  };
  const handleStartLiveTranscriptionToggle = () => {
    setEnableStartLiveTranscription(prev => !prev);
    console.log(
      '[SETTINGS] Auto-start Live Transcription set to',
      !enableStartLiveTranscription
    );
  };


  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          backgroundColor: isDarkMode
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
            title="Regular Settings"
            id="regular"
            titleStyle={styles.headerText}

            theme={{ colors: { background: isDarkMode ? colors.dark.primary : colors.light.primary } }}
            style={{ backgroundColor: isDarkMode ? colors.dark.primary : colors.light.primary }}

          >
            <View style={styles.row}>
              <Text style={styles.label}>Dark Mode</Text>
              <Switch value={isDarkMode} onValueChange={handleThemeToggle} />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Auto-start Live Transcription</Text>
              <Switch
                value={enableStartLiveTranscription}
                onValueChange={handleStartLiveTranscriptionToggle}
              />
            </View>
          </List.Accordion>

    <List.Accordion
            title="Advanced Settings"
            id="advanced"
            titleStyle={styles.headerText}

            theme={{ colors: { background: isDarkMode ? colors.dark.primary : colors.light.primary } }}
            style={{ backgroundColor: isDarkMode ? colors.dark.primary : colors.light.primary }}
          >
            {/* put your advanced controls here */}
            <View style={styles.row}>
              <Text style={styles.label}>Placeholder</Text>
            </View>
          </List.Accordion>
        </List.AccordionGroup>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => {
            console.log('[SETTINGS] USER WANTS TO DELETE THEIR ACCOUNT');
            console.warn('Delete account functionality not implemented yet');
          }}
        >
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
