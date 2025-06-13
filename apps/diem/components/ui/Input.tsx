import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Colors } from '@/constants/Colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  hint,
  fullWidth = true,
  containerStyle,
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const getInputContainerStyle = (): ViewStyle => {
    return {
      borderWidth: 1,
      borderColor: error
        ? Colors.accent.error
        : isFocused
        ? Colors.border.focus
        : Colors.border.primary,
      backgroundColor: Colors.background.secondary,
    };
  };

  return (
    <View style={[styles.container, fullWidth && styles.fullWidth, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      {/* Double border effect container */}
      <View style={styles.outerBorder}>
        <View style={[styles.inputContainer, getInputContainerStyle()]}>
          <TextInput
            style={[styles.input, style]}
            placeholderTextColor={Colors.text.muted}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
        </View>
      </View>
      
      {error && <Text style={styles.errorText}>{error}</Text>}
      {hint && !error && <Text style={styles.hintText}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  fullWidth: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  outerBorder: {
    borderWidth: 1,
    borderColor: Colors.border.secondary,
    backgroundColor: Colors.background.primary,
    padding: 2,
  },
  inputContainer: {
    minHeight: 48,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    color: Colors.text.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontWeight: '400',
    letterSpacing: 0.25,
    backgroundColor: 'transparent',
  },
  errorText: {
    fontSize: 12,
    color: Colors.accent.error,
    marginTop: 4,
    fontWeight: '500',
  },
  hintText: {
    fontSize: 12,
    color: Colors.text.muted,
    marginTop: 4,
    fontWeight: '400',
  },
}); 