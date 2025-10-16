import React, { PropsWithChildren } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { styles } from '../../styles/styles';

type CardProps = PropsWithChildren<{ style?: StyleProp<ViewStyle> }>;

export const Card: React.FC<CardProps> = ({ children, style }) => <View style={[styles.card, style]}>{children}</View>;
