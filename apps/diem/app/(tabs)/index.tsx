import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { usePrivy } from '@privy-io/expo';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Button, Card } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';

interface Target {
  id: string;
  title: string;
  description: string;
  stake: string;
  deadline: string;
  status: 'active' | 'completed' | 'failed';
  author: string;
}

export default function HomeScreen() {
  const { user, logout } = usePrivy();

  // Mock data - replace with real data
  const targets: Target[] = [
    {
      id: '1',
      title: 'Wake up at 5 AM every day',
      description: 'Building a morning routine to start my day productively and achieve my goals.',
      stake: '0.1',
      deadline: '7 days left',
      status: 'active',
      author: 'ProductiveGuy',
    },
    {
      id: '2',
      title: 'Read 20 pages daily',
      description: 'Developing a consistent reading habit to expand my knowledge and perspective.',
      stake: '0.05',
      deadline: '12 days left',
      status: 'active',
      author: 'BookLover',
    },
    {
      id: '3',
      title: 'Complete workout routine',
      description: 'Maintaining physical fitness with daily exercise and building strength.',
      stake: '0.2',
      deadline: 'Completed',
      status: 'completed',
      author: 'FitnessFanatic',
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      Alert.alert('Logout Error', 'Failed to logout. Please try again.');
      console.error('Logout error:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return Colors.accent.success;
      case 'failed':
        return Colors.accent.error;
      case 'active':
        return Colors.accent.warning;
      default:
        return Colors.text.muted;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.userName}>Welcome back!</Text>
        </View>
        <TouchableOpacity 
          onPress={() => console.log('Profile')}
          style={styles.profileButton}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.id?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <Card variant="outlined" padding="medium" style={styles.statCard}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Active</Text>
        </Card>
        <Card variant="outlined" padding="medium" style={styles.statCard}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </Card>
        <Card variant="outlined" padding="medium" style={styles.statCard}>
          <Text style={styles.statNumber}>1.2</Text>
          <Text style={styles.statLabel}>SOL Earned</Text>
        </Card>
      </View>

      {/* Feed */}
      <View style={styles.feedHeader}>
        <Text style={styles.feedTitle}>Recent Targets</Text>
                 <TouchableOpacity onPress={() => console.log('Create')}>
           <Ionicons name="add-circle-outline" size={24} color={Colors.text.primary} />
         </TouchableOpacity>
      </View>

      <ScrollView style={styles.feed} showsVerticalScrollIndicator={false}>
        {targets.map((target) => (
          <Card key={target.id} variant="default" padding="large" style={styles.targetCard}>
            {/* Target Header */}
            <View style={styles.targetHeader}>
              <View style={styles.authorInfo}>
                <View style={styles.authorAvatar}>
                  <Text style={styles.authorAvatarText}>
                    {target.author.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.authorName}>{target.author}</Text>
                  <Text style={styles.targetDeadline}>{target.deadline}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(target.status) }]}>
                <Text style={styles.statusText}>{target.status.toUpperCase()}</Text>
              </View>
            </View>

            {/* Target Content */}
            <View style={styles.targetContent}>
              <Text style={styles.targetTitle}>{target.title}</Text>
              <Text style={styles.targetDescription}>{target.description}</Text>
              
              <View style={styles.targetFooter}>
                <View style={styles.stakeInfo}>
                  <Ionicons name="diamond-outline" size={16} color={Colors.accent.warning} />
                  <Text style={styles.stakeText}>{target.stake} SOL at stake</Text>
                </View>
                
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="heart-outline" size={20} color={Colors.text.muted} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="chatbubble-outline" size={20} color={Colors.text.muted} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="share-outline" size={20} color={Colors.text.muted} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Card>
        ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.secondary,
  },
  greeting: {
    fontSize: 14,
    color: Colors.text.muted,
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.5,
  },
  profileButton: {
    padding: 4,
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: Colors.background.tertiary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.text.muted,
    fontWeight: '500',
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  feedTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    letterSpacing: 0.25,
  },
  feed: {
    flex: 1,
    paddingHorizontal: 24,
  },
  targetCard: {
    marginBottom: 16,
  },
  targetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorAvatar: {
    width: 32,
    height: 32,
    backgroundColor: Colors.background.tertiary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  authorAvatarText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  targetDeadline: {
    fontSize: 12,
    color: Colors.text.muted,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.background.primary,
    letterSpacing: 0.5,
  },
  targetContent: {
    gap: 8,
  },
  targetTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    letterSpacing: 0.25,
  },
  targetDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  targetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  stakeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stakeText: {
    fontSize: 12,
    color: Colors.text.muted,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    padding: 4,
  },
});
