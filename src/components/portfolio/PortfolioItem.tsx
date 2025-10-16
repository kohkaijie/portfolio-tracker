import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../../styles/styles';

type Props = {
  symbol: string;
  details: string;
  value: number;
  color?: 'green' | 'orange';
};

export const PortfolioItem: React.FC<Props> = ({ symbol, details, value, color = 'green' }) => (
  <View style={styles.portfolioItem}>
    <View style={styles.portfolioItemLeft}>
      <Text style={styles.portfolioItemSymbol}>{symbol}</Text>
      <Text style={styles.portfolioItemDetails}>{details}</Text>
    </View>
    <Text style={[styles.portfolioItemValue, color === 'orange' && { color: '#fb923c' }]}>
      ${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
    </Text>
  </View>
);
