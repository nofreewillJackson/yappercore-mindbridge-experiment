import { router } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import Editor from '../components/Editor';

export default function DocumentsScreen() {
  const [editorContent, setEditorContent] = useState('');

  console.log('[DOCUMENTS] Rendering Documents Screen');
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          padding: 16,
          backgroundColor: colors.light.midnightText,
        }}
      >
        <Text
          style={{
            color: colors.light.vibrantAccent,
            fontSize: 24,
            marginBottom: 20,
            textAlign: 'center',
          }}
        >
          Document Editor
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

        {/* Navigation Buttons */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={{
              backgroundColor: colors.light.vibrantAccent,
              padding: 15,
              borderRadius: 8,
              flex: 1,
              marginRight: 10,
              alignItems: 'center',
            }}
            onPress={() => {
              console.log('[DOCUMENTS] Navigating to Transcription Screen');
              router.push('../screens/transcription');
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>TRANSCRIPTION</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: colors.light.vibrantAccent,
              padding: 15,
              borderRadius: 8,
              flex: 1,
              marginLeft: 10,
              alignItems: 'center',
            }}
            onPress={() => {
              console.log('[DOCUMENTS] Navigating to Home Screen');
              router.push('../screens/home');
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>HOME</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
