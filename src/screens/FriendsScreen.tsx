import React from 'react';
import { Text, TextInput, View } from 'react-native';
import type { Friend, Portfolio } from '../../types';
import { PortfolioSection } from '../components/portfolio/PortfolioSection';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { styles } from '../styles/styles';

type Props = {
  friends: Friend[];
  friendEmail: string;
  setFriendEmail: (s: string) => void;
  onAddFriend: () => void;
  onRemoveFriend: (id: number) => void;
  selectedFriend: Friend | null;
  setSelectedFriend: (f: Friend | null) => void;
  getFriendPortfolio: (id: number) => Portfolio;
};

export const FriendsScreen: React.FC<Props> = ({
  friends, friendEmail, setFriendEmail, onAddFriend, onRemoveFriend,
  selectedFriend, setSelectedFriend, getFriendPortfolio,
}) => {
  if (!selectedFriend) {
    return (
      <>
        <Text style={styles.title}>Friends</Text>
        <Card>
          <Text style={styles.cardTitle}>Add Friend</Text>
          <TextInput
            style={[styles.input, { marginTop: 12 }]}
            placeholder="friend@example.com"
            placeholderTextColor="#6b7280"
            value={friendEmail}
            onChangeText={setFriendEmail}
            keyboardType="email-address"
          />
          <Button title="Add Friend" onPress={onAddFriend} />
        </Card>
        {friends.map((friend) => (
          <Card key={friend.id}>
            <Text style={styles.cardTitle}>{friend.name}</Text>
            <Text style={[styles.cardSubtitle, { marginTop: 4 }]}>{friend.email}</Text>
            <Text style={[styles.cardTitle, { color: '#4ade80', marginTop: 8 }]}>
              ${friend.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
            <View style={[styles.buttonRow, { marginTop: 12 }]}>
              <Button title="View" onPress={() => setSelectedFriend(friend)} style={{ flex: 1 }} />
              <Button title="Remove" variant="danger" onPress={() => onRemoveFriend(friend.id)} style={{ flex: 1 }} />
            </View>
          </Card>
        ))}
      </>
    );
  }

  const friendPortfolio = getFriendPortfolio(selectedFriend.id);
  const stocksTotal = friendPortfolio.stocks.reduce((s, x) => s + x.value, 0);
  const cryptoTotal = friendPortfolio.crypto.reduce((s, x) => s + x.value, 0);

  return (
    <>
      <Button title="← Back" variant="outline" onPress={() => setSelectedFriend(null)} />
      <Text style={styles.title}>{selectedFriend.name}'s Portfolio</Text>
      <View style={styles.portfolioValue}>
        <Text style={styles.portfolioValueLabel}>Total Value</Text>
        <Text style={styles.portfolioValueAmount}>
          ${selectedFriend.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
      </View>
      <PortfolioSection title="Stocks" items={friendPortfolio.stocks} total={stocksTotal} />
      <PortfolioSection title="Crypto" items={friendPortfolio.crypto} color="orange" total={cryptoTotal} />
    </>
  );
};
