import React from 'react';
import { View, StyleSheet, ViewStyle, ViewProps } from 'react-native';
import { Colors } from '@/constants/Colors';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

export function Card({
  children,
  variant = 'default',
  padding = 'medium',
  fullWidth = true,
  style,
  ...props
}: CardProps) {
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {};

    // Padding variants
    switch (padding) {
      case 'none':
        baseStyle.padding = 0;
        break;
      case 'small':
        baseStyle.padding = 12;
        break;
      case 'large':
        baseStyle.padding = 24;
        break;
      default: // medium
        baseStyle.padding = 16;
    }

    // Background variants
    switch (variant) {
      case 'elevated':
        baseStyle.backgroundColor = Colors.background.tertiary;
        break;
      case 'outlined':
        baseStyle.backgroundColor = Colors.background.primary;
        break;
      default: // default
        baseStyle.backgroundColor = Colors.background.secondary;
    }

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    return baseStyle;
  };

  const getOuterBorderStyle = (): ViewStyle => {
    switch (variant) {
      case 'outlined':
        return {
          borderWidth: 1,
          borderColor: Colors.border.primary,
        };
      default:
        return {
          borderWidth: 1,
          borderColor: Colors.border.secondary,
        };
    }
  };

  const getInnerBorderStyle = (): ViewStyle => {
    switch (variant) {
      case 'outlined':
        return {
          borderWidth: 1,
          borderColor: Colors.border.accent,
        };
      default:
        return {
          borderWidth: 1,
          borderColor: Colors.border.primary,
        };
    }
  };

  return (
    <View style={[styles.outerContainer, getOuterBorderStyle(), fullWidth && styles.fullWidth, style]} {...props}>
      <View style={styles.borderPadding}>
        <View style={[styles.innerContainer, getInnerBorderStyle()]}>
          <View style={[styles.content, getCardStyle()]}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: Colors.background.primary,
  },
  fullWidth: {
    width: '100%',
  },
  borderPadding: {
    padding: 2,
  },
  innerContainer: {
    backgroundColor: Colors.background.primary,
  },
  content: {
    // Styles applied through getCardStyle
  },
}); 