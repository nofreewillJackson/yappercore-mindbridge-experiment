import { Text, View, TouchableOpacity, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import Editor from '../components/Editor';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

/**
 * Initiates the audio transcription process.
 *
 * Currently acts as a placeholder:
 * - Logs an informational message to the console.
 * - Warns that transcription logic is not yet implemented.
 *
 * @remarks
 * Replace this stub with actual audio capture and transcription logic.
 *
 * @returns void
 */
function TranscribeAudio() {
  //? Placeholder function for audio transcription
  console.log('[HOME] Transcribing audio...');
  console.warn(
    '[HOME] TranscribeAudio function is a placeholder. Implement audio transcription logic here.'
  );
}
/**
 * Uploads audio files for transcription.
 *
 * Currently acts as a placeholder:
 * - Logs an informational message to the console.
 * - Warns that uploading logic is not yet implemented.
 *
 * @remarks
 * Replace this stub with actual file picker and upload logic.
 *
 * @returns void
 */
function UploadAudio() {
  //? Placeholder function for audio uploading
  console.log('[HOME] Uploading audio...');
  console.warn(
    '[HOME] UploadAudio function is a placeholder. Implement audio uploading logic here.'
  );
}

/*
  DefaultScreenView component that displays the main content of the HomeScreen, this is for the default state.
  The default state is for live transcription and document editing.
*/
function DefaultScreenView({
  editorContent,
  setEditorContent,
  setScreenState,
}: {
  editorContent: string;
  setEditorContent: (val: string) => void;
  setScreenState: (state: 'default' | 'upload') => void;
}) {
  return (
    <>
      <Text
        style={{
          color: colors.light.lightSurface,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        HOME.TSX
      </Text>

      <View style={{ flex: 1, marginBottom: 20 }}>
        <Editor
          value={editorContent}
          onChange={setEditorContent}
          height={200}
          placeholder="Start writing your document..."
        />
      </View>

      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: colors.light.vibrantAccent,
          padding: 10,
          borderRadius: 5,
          width: '90%',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          marginBottom: '5%',
        }}
        onPress={() => setScreenState('upload')}
      >
        <Ionicons
          name="mic"
          size={20}
          color={colors.light.primary}
          style={{ marginRight: 8 }}
        />
        <Text>Press to Upload Audio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: colors.light.lightSurface,
          padding: 10,
          borderRadius: 5,
          width: '90%',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          marginBottom: '5%',
        }}
        onPress={() => {
          console.log('[HOME] Recording transcription');
          TranscribeAudio();
        }}
      >
        <Ionicons
          name="mic"
          size={20}
          color={colors.light.primary}
          style={{ marginRight: 8 }}
        />
        <Text>Press to Record</Text>
      </TouchableOpacity>
    </>
  );
}

/*
  UploadScreenView component that displays the main content of the HomeScreen, this is for the upload state.
  The upload state is for uploading audio files for transcription. This is for feature parity with yapper-gorns.
*/
function UploadScreenView({
  setScreenState,
}: {
  setScreenState: (state: 'default') => void;
}) {
  return (
    <>
      <Text
        style={{
          color: colors.light.lightSurface,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        Upload Audio
      </Text>

      {/* TODO Insert your file picker modal for web / upload UI here */}
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: colors.light.vibrantAccent,
          padding: 10,
          borderRadius: 5,
          width: '90%',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          marginBottom: '5%',
        }}
        onPress={() => {
          console.log('[HOME] Uploading audio');
          UploadAudio();
        }}
      >
        <Ionicons
          name="mic"
          size={20}
          color={colors.light.primary}
          style={{ marginRight: 8 }}
        />
        <Text>Press to Upload Audio</Text>
      </TouchableOpacity>
      <Button title="← Back" onPress={() => setScreenState('default')} />
    </>
  );
}

export default function HomeScreen() {
  const [editorContent, setEditorContent] = useState('');
  const [screenState, setScreenState] = useState<'default' | 'upload'>(
    'default'
  );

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
        {screenState === 'default' ? (
          <DefaultScreenView
            editorContent={editorContent}
            setEditorContent={setEditorContent}
            setScreenState={setScreenState}
          />
        ) : (
          <UploadScreenView setScreenState={setScreenState} />
        )}
      </View>
    </SafeAreaView>
  );
}
