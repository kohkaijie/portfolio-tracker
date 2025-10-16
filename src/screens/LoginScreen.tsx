import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { styles } from '../styles/styles';

type Props = {
  email: string;
  password: string;
  setEmail: (s: string) => void;
  setPassword: (s: string) => void;
  onLogin: () => void;
};

export const LoginScreen: React.FC<Props> = ({ email, password, setEmail, setPassword, onLogin }) => (
  <View style={styles.centerContent}>
    <Card style={{ width: '100%' }}>
      <View style={styles.cardHeader}>
        <Text style={[styles.cardTitle, { fontSize: 24 }]}>Login</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#6b7280"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#6b7280"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Sign In" onPress={onLogin} />
      <Text style={[styles.cardSubtitle, { textAlign: 'center', marginTop: 12 }]}>Demo: Any email/password</Text>
    </Card>
  </View>
);
