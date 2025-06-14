import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePrivy } from '@privy-io/expo';
import { Colors } from '@/constants/Colors';
import { Button, Card } from '@/components/ui';

export default function WalletScreen() {
  const { user } = usePrivy();

  // Mock data - replace with real wallet data
  const balance = '1.247';
  const transactions = [
    { id: '1', type: 'stake', amount: '0.1', status: 'pending', title: 'Morning Workout' },
    { id: '2', type: 'reward', amount: '0.15', status: 'completed', title: 'Read 30 pages' },
    { id: '3', type: 'stake', amount: '0.05', status: 'failed', title: 'Wake up at 6 AM' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Wallet Screen</Text>
    </View>
  );
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return Colors.accent.success;
    case 'failed':
      return Colors.accent.error;
    case 'pending':
      return Colors.accent.warning;
    default:
      return Colors.text.muted;
  }
};

const getAmountColor = (type: string, status: string) => {
  if (status === 'failed') return Colors.accent.error;
  return type === 'reward' ? Colors.accent.success : Colors.text.primary;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Colors.text.primary,
    fontSize: 18,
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
  balanceCard: {
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.muted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  balance: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -1,
  },
  balanceUsd: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  actionButton: {
    flex: 1,
  },
  addressCard: {
    marginBottom: 24,
  },
  addressLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.muted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  address: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text.secondary,
    fontFamily: 'monospace',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 16,
    letterSpacing: 0.25,
  },
  transactionCard: {
    marginBottom: 8,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  transactionStatus: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
}); 