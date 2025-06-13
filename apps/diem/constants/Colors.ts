/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

/**
 * Futuristic dark theme colors inspired by professional design
 * Features deep blacks, subtle grays, and premium accent colors
 */

export const Colors = {
  // Primary background colors
  background: {
    primary: '#000000',      // Pure black for main backgrounds
    secondary: '#0A0A0A',    // Slightly lighter black for cards
    tertiary: '#111111',     // For elevated surfaces
    overlay: '#000000CC',    // Semi-transparent overlay
  },
  
  // Border colors for the futuristic double border effect
  border: {
    primary: '#333333',      // Main border color
    secondary: '#1A1A1A',    // Inner border for double effect
    accent: '#444444',       // Highlighted borders
    focus: '#666666',        // Focus state borders
  },
  
  // Text colors
  text: {
    primary: '#FFFFFF',      // Primary white text
    secondary: '#CCCCCC',    // Secondary gray text
    muted: '#888888',        // Muted text for descriptions
    disabled: '#555555',     // Disabled text
  },
  
  // Accent colors
  accent: {
    primary: '#FFFFFF',      // White for primary actions
    secondary: '#DDDDDD',    // Light gray for secondary actions
    success: '#00FF88',      // Green for success states
    warning: '#FFAA00',      // Orange for warnings
    error: '#FF4444',        // Red for errors
    info: '#00AAFF',         // Blue for info
  },
  
  // Interactive states
  interactive: {
    default: '#333333',      // Default interactive background
    hover: '#444444',        // Hover state
    pressed: '#222222',      // Pressed state
    disabled: '#1A1A1A',     // Disabled state
  },
  
  // Legacy support for existing components
  light: {
    text: '#FFFFFF',
    background: '#000000',
    tint: '#FFFFFF',
    icon: '#CCCCCC',
    tabIconDefault: '#888888',
    tabIconSelected: '#FFFFFF',
  },
  dark: {
    text: '#FFFFFF',
    background: '#000000',
    tint: '#FFFFFF',
    icon: '#CCCCCC',
    tabIconDefault: '#888888',
    tabIconSelected: '#FFFFFF',
  },
};
