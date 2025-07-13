import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import Editor from '../components/Editor';
import { useState } from 'react';

import { Ionicons } from '@expo/vector-icons';

function TranscribeAudio() {
  //? Placeholder function for audio transcription
  console.log('[HOME] Transcribing audio...');
}

export default function HomeScreen() {
  console.log('[HOME] Rendering Home Screen');
  const [editorContent, setEditorContent] = useState('');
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
        <Text
          style={{
            color: colors.light.lightSurface,
            fontWeight: 'bold',
            marginBottom: 20,
          }}
        >
          HOME.TSX
        </Text>
        {/* Editor Component */}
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
      </View>
    </SafeAreaView>
  );
}
