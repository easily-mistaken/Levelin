import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Button } from '@/components/ui';

export default function ProfileImageScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const handleContinue = async () => {
    if (!image) {
      Alert.alert('Error', 'Please select a profile image');
      return;
    }

    setIsUploading(true);

    try {
      // TODO: Upload image to storage
      // For now, just simulate an API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to main app
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.background.primary} />
      
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile Picture</Text>
          <Text style={styles.subtitle}>
            Add a profile picture to personalize your account
          </Text>
        </View>

        {/* Image Picker */}
        <View style={styles.imageContainer}>
          <TouchableOpacity 
            style={styles.imagePicker}
            onPress={pickImage}
            activeOpacity={0.8}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.selectedImage} />
            ) : (
              <>
                <View style={styles.iconContainer}>
                  <Ionicons name="camera-outline" size={32} color={Colors.text.primary} />
                </View>
                <Text style={styles.imagePickerText}>Tap to select image</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="CONTINUE"
            size="large"
            fullWidth
            onPress={handleContinue}
            loading={isUploading}
            disabled={!image || isUploading}
            style={styles.continueButton}
          />

          <Button
            title="SKIP FOR NOW"
            variant="secondary"
            size="large"
            fullWidth
            onPress={handleSkip}
            disabled={isUploading}
          />
        </View>

        {/* Tips */}
        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>Image Requirements:</Text>
          <Text style={styles.tipText}>• Square image recommended</Text>
          <Text style={styles.tipText}>• Maximum size: 5MB</Text>
          <Text style={styles.tipText}>• Formats: JPG, PNG</Text>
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
  imageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  imagePicker: {
    width: 200,
    height: 200,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  iconContainer: {
    marginBottom: 12,
  },
  imagePickerText: {
    fontSize: 14,
    color: Colors.text.muted,
  },
  actions: {
    gap: 16,
  },
  continueButton: {
    marginBottom: 8,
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