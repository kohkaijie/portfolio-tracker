import React from 'react';
import { StyleProp, Text, TouchableOpacity, ViewStyle } from 'react-native';
import type { Variant } from '../../../types';
import { styles } from '../../styles/styles';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary', disabled = false, style }) => {
  const buttonStyle = [
    styles.button,
    variant === 'danger' && styles.buttonDanger,
    variant === 'outline' && styles.buttonOutline,
    disabled && { opacity: 0.5 },
    style,
  ];

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} disabled={disabled}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};
