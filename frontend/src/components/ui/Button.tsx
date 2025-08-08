/**
 * Summary — Themed button with built-in loading and disabled states.
 *
 * Layer: app (UI)
 * Responsibilities:
 * - Render pressable content; block presses when loading/disabled.
 *
 * Inputs:
 * - onPress: () => void, children: ReactNode, disabled?: boolean, isLoading?: boolean.
 * Outputs:
 * - onPress callback when active.
 * Throws:
 * - None.
 * Notes:
 * - Pure presentational; no navigation or data fetching.
 */
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

type ButtonProps = {
  onPress: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  isLoading?: boolean;
};

export const Button = ({
  onPress,
  children,
  disabled,
  isLoading,
}: ButtonProps) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled || isLoading}
    style={[styles.button, (disabled || isLoading) && styles.disabled]}
  >
    {isLoading ? (
      <ActivityIndicator color="#fff" />
    ) : (
      <Text style={styles.text}>{children}</Text>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { backgroundColor: '#9ca3af' },
  text: { color: '#fff', fontWeight: 'bold' },
});
