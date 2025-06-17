import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePrivy } from '@privy-io/expo';
import { Colors } from '@/constants/Colors';
import { Card } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';

export default function WalletScreen() {
  const { user } = usePrivy();
  const balance = '1.247';
  const transactions = [
    { id: '1', type: 'stake', amount: '0.1', status: 'pending', title: 'Morning Workout' },
    { id: '2', type: 'reward', amount: '0.15', status: 'completed', title: 'Read 30 pages' },
    { id: '3', type: 'stake', amount: '0.05', status: 'failed', title: 'Wake up at 6 AM' },
  ];

  return (
    <ScrollView style={styles.container}>
      <SafeAreaView style={styles.content}>
        {/* Balance Card */}
        <Card variant="outlined" style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
          <Text style={styles.balance}>{balance} SOL</Text>
          <Text style={styles.balanceUsd}>≈ $25.47 USD</Text>
          
          <View style={styles.buttonRow}>
            <Pressable style={[styles.actionButton, styles.receiveButton]}>
              <Ionicons name="arrow-down" size={20} color={Colors.text.primary} />
              <Text style={styles.buttonText}>RECEIVE</Text>
            </Pressable>
            
            <Pressable style={[styles.actionButton, styles.sendButton]}>
              <Ionicons name="arrow-up" size={20} color={Colors.text.primary} />
              <Text style={styles.buttonText}>SEND</Text>
            </Pressable>
          </View>
        </Card>

        {/* Transactions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>RECENT ACTIVITY</Text>
          {transactions.map((tx) => (
            <Card 
              key={tx.id} 
              variant="default"
              style={[styles.transactionCard, { borderLeftColor: getStatusColor(tx.status) }]}
            >
              <View style={styles.transactionRow}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>{tx.title}</Text>
                  <Text 
                    style={[
                      styles.transactionStatus,
                      { color: getStatusColor(tx.status) }
                    ]}
                  >
                    {tx.status.toUpperCase()}
                  </Text>
                </View>
                <View style={styles.transactionAmount}>
                  <Text 
                    style={[
                      styles.amount,
                      { color: getAmountColor(tx.type, tx.status) }
                    ]}
                  >
                    {tx.type === 'reward' ? '+' : '-'}{tx.amount} SOL
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </SafeAreaView>
    </ScrollView>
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
  },
  content: {
    padding: 16,
  },
  balanceCard: {
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.muted,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  balance: {
    fontSize: 42,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 4,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    gap: 8,
  },
  receiveButton: {
    backgroundColor: Colors.background.secondary,
  },
  sendButton: {
    backgroundColor: Colors.background.secondary,
  },
  buttonText: {
    color: Colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  transactionCard: {
    marginBottom: 12,
    borderLeftWidth: 4,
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
  },
}); 