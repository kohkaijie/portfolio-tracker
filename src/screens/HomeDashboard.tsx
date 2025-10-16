import React from 'react';
import { Text, View } from 'react-native';
import type { Portfolio } from '../../types';
import { PortfolioSection } from '../components/portfolio/PortfolioSection';
import { styles } from '../styles/styles';

type Props = {
  portfolio: Portfolio;
};

export const HomeDashboard: React.FC<Props> = ({ portfolio }) => {
  const totalStocksValue = portfolio.stocks.reduce((sum, stock) => sum + stock.value, 0);
  const totalCryptoValue = portfolio.crypto.reduce((sum, coin) => sum + coin.value, 0);
  const totalPortfolioValue = totalStocksValue + totalCryptoValue;

  return (
    <>
      <Text style={styles.title}>Portfolio</Text>
      <View style={styles.portfolioValue}>
        <Text style={styles.portfolioValueLabel}>Total Value</Text>
        <Text style={styles.portfolioValueAmount}>
          ${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
      </View>
      <PortfolioSection title="Stocks" items={portfolio.stocks} color="green" total={totalStocksValue} />
      <PortfolioSection title="Crypto" items={portfolio.crypto} color="orange" total={totalCryptoValue} />
    </>
  );
};
