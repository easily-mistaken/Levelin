import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors } from '@/constants/Colors';

interface FeedTabsProps {
  activeTab: 'for-you' | 'following';
  onTabChange: (tab: 'for-you' | 'following') => void;
}

export function FeedTabs({ activeTab, onTabChange }: FeedTabsProps) {

  return (
    <View style={[styles.container]}>
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('for-you')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'for-you' && styles.activeTabText
          ]}>
            For You
          </Text>
          {activeTab === 'for-you' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('following')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'following' && styles.activeTabText
          ]}>
            Following
          </Text>
          {activeTab === 'following' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2A2A2A',
  },
  background: {
    zIndex: 100,
    backgroundColor: Colors.background.primary,
  },
  content: {
    flexDirection: 'row',
    paddingVertical: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    alignItems: 'center',
    color: Colors.text.secondary,
  },
  activeTabText: {
    color: Colors.text.primary,
  },
  activeIndicator: {
    bottom: -12,
    width: 60,
    height: 3,
    backgroundColor: Colors.text.primary,
  },
}); 