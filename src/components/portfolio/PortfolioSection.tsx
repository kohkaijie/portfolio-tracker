import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../../styles/styles';
import { PortfolioItem } from './PortfolioItem';

type Item =
  | { symbol: string; shares: number; currentPrice: number; value: number }
  | { symbol: string; amount: number; currentPrice: number; value: number };

type Props = {
  title: string;
  items: Item[];
  color?: 'green' | 'orange';
  total?: number;
};

export const PortfolioSection: React.FC<Props> = ({ title, items, color = 'green', total = 0 }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>Total: ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
    </View>
    <View style={styles.cardContent}>
      {items.length > 0 ? (
        items.map((item: any) => (
          <PortfolioItem
            key={item.symbol}
            symbol={item.symbol}
            details={
              'shares' in item
                ? `${item.shares} shares @ $${item.currentPrice}`
                : `${item.amount} ${item.symbol} @ $${item.currentPrice.toLocaleString()}`
            }
            value={item.value}
            color={color}
          />
        ))
      ) : (
        <Text style={styles.cardSubtitle}>No {title.toLowerCase()}</Text>
      )}
    </View>
  </View>
);
