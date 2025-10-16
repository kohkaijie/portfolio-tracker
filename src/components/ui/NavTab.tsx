import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/styles';

type NavTabProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
  icon: React.ComponentType<{ size?: number; color?: string }>;
};

export const NavTab: React.FC<NavTabProps> = ({ label, isActive, onPress, icon: Icon }) => (
  <TouchableOpacity style={[styles.navButton, isActive && styles.navButtonActive]} onPress={onPress}>
    <Icon size={20} color={isActive ? '#60a5fa' : '#9ca3af'} />
    <Text style={[styles.navButtonText, isActive && styles.navButtonTextActive]}>{label}</Text>
  </TouchableOpacity>
);
