import React from 'react';
import { Text, View } from 'react-native';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { styles } from '../styles/styles';

type Props = {
  user: { email: string; name: string } | null;
  totalPortfolioValue: number;
};

export const ProfileScreen: React.FC<Props> = ({ user, totalPortfolioValue }) => (
  <>
    <Text style={styles.title}>Profile</Text>
    <Card>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>Account</Text>
      </View>
      <View style={{ gap: 16 }}>
        <View>
          <Text style={styles.cardSubtitle}>Email</Text>
          <Text style={[styles.cardTitle, { marginTop: 4 }]}>{user?.email}</Text>
        </View>
        <View>
          <Text style={styles.cardSubtitle}>Portfolio Value</Text>
          <Text style={[styles.cardTitle, { color: '#4ade80', marginTop: 4 }]}>
            ${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
        <View>
          <Text style={styles.cardSubtitle}>Connected Platforms</Text>
          <View style={{ marginTop: 8, gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={styles.cardSubtitle}>🔗 Moo Moo</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>Not connected</Text></View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={styles.cardSubtitle}>🔗 Coinbase</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>Not connected</Text></View>
            </View>
          </View>
        </View>
        <Button title="Connect Moo Moo" />
        <Button title="Connect Coinbase" />
      </View>
    </Card>
  </>
);
