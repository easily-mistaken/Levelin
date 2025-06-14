import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Button } from '@/components/ui';
import { OtpInput } from 'react-native-otp-entry';
import { useState } from 'react';

export default function OTPScreen() {
  const [code, setCode] = useState('');

  const handleVerify = () => {
    if (code.length === 6) {
      console.log('OTP:', code);
      // Navigate to username selection
      router.push('/(auth)/username');
    }
  };

  const handleResend = () => {
    // TODO: Implement resend OTP logic
    console.log('Resend OTP');
    Alert.alert('Code Sent', 'A new verification code has been sent to your email.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.background.primary} />
      
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Verify Your Email</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit code to your email address
          </Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <OtpInput
            numberOfDigits={6}
            onTextChange={setCode}
            theme={{
              containerStyle: styles.otpInputContainer,
              inputsContainerStyle: styles.otpInputsContainer,
              pinCodeContainerStyle: styles.otpDigitContainer,
              pinCodeTextStyle: styles.otpDigitText,
              focusStickStyle: styles.otpFocusStick,
            }}
          />
        </View>

        {/* Verify Button */}
        <Button
          title="VERIFY CODE"
          size="large"
          fullWidth
          onPress={handleVerify}
          disabled={code.length !== 6}
          style={styles.verifyButton}
        />

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Didn't receive the code?</Text>
          <TouchableOpacity onPress={handleResend} style={styles.resendButton}>
            <Text style={styles.resendText}>Resend Code</Text>
          </TouchableOpacity>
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
  otpContainer: {
    marginVertical: 40,
  },
  otpInputContainer: {
    height: 60,
  },
  otpInputsContainer: {
    gap: 12,
  },
  otpDigitContainer: {
    width: 45,
    height: 55,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: 0,
  },
  otpDigitText: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  otpFocusStick: {
    height: 2,
    backgroundColor: Colors.border.primary,
  },
  verifyButton: {
    marginBottom: 32,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    gap: 12,
  },
  footerText: {
    fontSize: 14,
    color: Colors.text.muted,
  },
  resendButton: {
    paddingVertical: 8,
  },
  resendText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    letterSpacing: 0.5,
  },
}); 