import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from '../Styles/AccountStyles';

export default function Account() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Área dos Pais</Text>
      <Text style={styles.subtitle}>
        Acompanhe e incentive a leitura do seu filho
      </Text>

      {/* INPUT EMAIL */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* INPUT SENHA */}
      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
      />

      {/* BOTÃO ENTRAR */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('AccountTools')}
      >
        <Text style={styles.primaryText}>Entrar</Text>
      </TouchableOpacity>

      {/* BOTÃO CRIAR CONTA */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('CreateAccount')}
      >
        <Text style={styles.secondaryText}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}


