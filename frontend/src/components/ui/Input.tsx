import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

export const Input = (props: TextInputProps) => (
  <TextInput
    {...props}
    placeholderTextColor="#9ca3af"
    style={[styles.input, props.style]}
  />
);

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#3f3f46',
    color: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#52525b',
  },
});
