/**
 * Editor Component
 *
 * This UI component provides a text editing interface specifically designed
 * for modifying transcription files. It supports multiline input, visual
 * feedback for focus states, and customizable height and placeholder text.
 *
 * Props:
 * - value: The current text content of the transcription.
 * - onChange: Callback to handle updates to the text.
 * - height: Optional height of the text input area.
 * - placeholder: Optional placeholder text.
 * - editable: Flag to enable or disable editing.
 */

import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: number;
  placeholder?: string;
  editable?: boolean;
}

const Editor: React.FC<EditorProps> = ({
  value,
  onChange,
  height = 300,
  placeholder = 'Start typing...',
  editable = true,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.editorWrapper}>
      <TextInput
        style={[
          styles.textInput,
          { height },
          isFocused && styles.textInputFocused,
        ]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#999"
        multiline
        textAlignVertical="top"
        editable={editable}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        scrollEnabled
      />
    </View>
  );
};

const styles = StyleSheet.create({
  editorWrapper: {
    width: '100%',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
    fontFamily: 'System',
  },
  textInputFocused: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
});

export default Editor;
