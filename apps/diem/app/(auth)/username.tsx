import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView,
  Alert
} from 'react-native';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Button, Input } from '@/components/ui';

export default function UsernameScreen() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const validateUsername = (value: string) => {
    // Remove any error when user types
    setError('');
    
    // Only allow letters, numbers, and underscores
    if (!/^[a-zA-Z0-9_]*$/.test(value)) {
      setError('Only letters, numbers, and underscores are allowed');
      return false;
    }

    // Length between 3 and 15 characters
    if (value.length < 3 || value.length > 15) {
      setError('Username must be between 3 and 15 characters');
      return false;
    }

    return true;
  };

  const handleContinue = async () => {
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    if (!validateUsername(username)) {
      return;
    }

    setIsChecking(true);

    try {
      // TODO: Check if username is available
      // For now, just simulate an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to profile image selection
      router.push('/(auth)/profile-image');
    } catch (error) {
      Alert.alert('Error', 'Failed to check username availability. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.background.primary} />
      
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose Username</Text>
          <Text style={styles.subtitle}>
            Pick a unique username for your profile
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="USERNAME"
            value={username}
            onChangeText={(text) => {
              setUsername(text.toLowerCase());
              validateUsername(text);
            }}
            placeholder="Enter username"
            autoCapitalize="none"
            autoCorrect={false}
            error={error}
          />

          <Button
            title="CONTINUE"
            size="large"
            fullWidth
            onPress={handleContinue}
            loading={isChecking}
            disabled={!username.trim() || !!error || isChecking}
            style={styles.button}
          />
        </View>

        {/* Tips */}
        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>Username Requirements:</Text>
          <Text style={styles.tipText}>• 3-15 characters long</Text>
          <Text style={styles.tipText}>• Letters, numbers, and underscores only</Text>
          <Text style={styles.tipText}>• Cannot be changed later</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
  form: {
    gap: 24,
  },
  button: {
    marginTop: 8,
  },
  tips: {
    marginTop: 40,
    gap: 8,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: Colors.text.muted,
    lineHeight: 20,
  },
}); 