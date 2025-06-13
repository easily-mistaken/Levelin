import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Input, Card } from '@/components/ui';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
      </View>

      <View style={styles.content}>
        <Input
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search for people, targets, or challenges"
          containerStyle={styles.searchInput}
        />

        <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
          {/* Placeholder for search results */}
          <Card variant="outlined" padding="large" style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Search functionality coming soon...
            </Text>
          </Card>
        </ScrollView>
      </View>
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
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  searchInput: {
    marginBottom: 24,
  },
  results: {
    flex: 1,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  placeholderText: {
    fontSize: 16,
    color: Colors.text.muted,
    textAlign: 'center',
  },
}); 