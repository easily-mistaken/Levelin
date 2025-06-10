import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { usePrivy } from '@privy-io/expo';
import { useLogin } from '@privy-io/expo/ui';

export default function Welcome() {
    const { isReady, user } = usePrivy();
    const { login } = useLogin();
    console.log('isReady', isReady);

    const handleGetStarted = async () => {
        try {
            await login({ 
                loginMethods: ['email', 'sms', 'google', 'apple'] 
            });
            // Navigation will be handled by AuthWrapper based on authentication state
        } catch (error) {
            Alert.alert('Login Error', 'Failed to login. Please try again.');
            console.error('Login error:', error);
        }
    };

    // If user is already authenticated, redirect
    if (isReady && user) {
        router.replace('/(tabs)');
        return null;
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="auto" />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome to Diem</Text>
                    <Text style={styles.subtitle}>
                        Your gateway to seamless digital experiences
                    </Text>
                </View>
                
                <View style={styles.footer}>
                    <TouchableOpacity 
                        style={styles.button} 
                        onPress={handleGetStarted}
                        activeOpacity={0.8}
                        disabled={!isReady}
                    >
                        <Text style={styles.buttonText}>
                            {!isReady ? 'Loading...' : 'Get Started'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    header: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: '#666',
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        paddingBottom: 40,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});