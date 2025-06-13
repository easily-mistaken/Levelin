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
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallet</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <Card variant="outlined" padding="large" style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
          <Text style={styles.balance}>{balance} SOL</Text>
          <Text style={styles.balanceUsd}>≈ $126.35 USD</Text>
          
          <View style={styles.buttonRow}>
            <Button
              title="DEPOSIT"
              variant="secondary"
              size="medium"
              style={styles.actionButton}
              onPress={() => {
                // TODO: Implement deposit functionality
                console.log('Deposit');
              }}
            />
            <Button
              title="WITHDRAW"
              variant="secondary"
              size="medium"
              style={styles.actionButton}
              onPress={() => {
                // TODO: Implement withdraw functionality
                console.log('Withdraw');
              }}
            />
          </View>
        </Card>

        {/* Wallet Address */}
        <Card variant="default" padding="large" style={styles.addressCard}>
          <Text style={styles.addressLabel}>WALLET ADDRESS</Text>
          <Text style={styles.address} numberOfLines={1} ellipsizeMode="middle">
            {user?.id || 'Loading...'}
          </Text>
        </Card>

        {/* Transaction History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          
          {transactions.map((transaction) => (
            <Card key={transaction.id} variant="default" padding="medium" style={styles.transactionCard}>
              <View style={styles.transactionRow}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>{transaction.title}</Text>
                  <Text style={[
                    styles.transactionStatus,
                    { color: getStatusColor(transaction.status) }
                  ]}>
                    {transaction.status.toUpperCase()}
                  </Text>
                </View>
                <View style={styles.transactionAmount}>
                  <Text style={[
                    styles.amount,
                    { color: getAmountColor(transaction.type, transaction.status) }
                  ]}>
                    {transaction.type === 'reward' ? '+' : '-'}{transaction.amount} SOL
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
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