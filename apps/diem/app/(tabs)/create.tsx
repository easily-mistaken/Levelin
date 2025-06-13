import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Button, Input, Card } from '@/components/ui';

export default function CreateScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stake, setStake] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Target</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card variant="outlined" padding="large">
          <Input
            label="TARGET TITLE"
            value={title}
            onChangeText={setTitle}
            placeholder="What do you want to achieve?"
            containerStyle={styles.input}
          />

          <Input
            label="DESCRIPTION"
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your target in detail..."
            multiline
            numberOfLines={4}
            containerStyle={styles.input}
          />

          <Input
            label="STAKE AMOUNT (SOL)"
            value={stake}
            onChangeText={setStake}
            placeholder="0.1"
            keyboardType="numeric"
            containerStyle={styles.input}
          />

          <View style={styles.buttonContainer}>
            <Button
              title="CREATE TARGET"
              onPress={() => {
                // TODO: Implement create target functionality
                console.log('Create target:', { title, description, stake });
              }}
              size="large"
              fullWidth
              disabled={!title.trim() || !description.trim() || !stake.trim()}
            />
          </View>
        </Card>

        {/* Info Card */}
        <Card variant="default" padding="large" style={styles.infoCard}>
          <Text style={styles.infoTitle}>How it works</Text>
          <Text style={styles.infoText}>
            1. Set your target and stake amount{'\n'}
            2. Complete your target within the deadline{'\n'}
            3. Provide proof of completion{'\n'}
            4. Get your stake back + rewards on success
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.secondary,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  input: {
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 8,
  },
  infoCard: {
    marginTop: 24,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 12,
    letterSpacing: 0.25,
  },
  infoText: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
}); 