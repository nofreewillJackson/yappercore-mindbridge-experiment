import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import Editor from '../components/Editor';

export default function DocumentsScreen() {
  const [editorContent, setEditorContent] = useState('');

  console.log('[DOCUMENTS] Rendering Documents Screen For mobile');
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View
        style={{
          flex: 1,
          padding: 16,
          backgroundColor: colors.light.primary,
        }}
      >
        <Text
          style={{
            color: colors.light.lightSurface,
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

        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between' }}
        ></View>
      </View>
    </SafeAreaView>
  );
}
