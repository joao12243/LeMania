import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from '../Styles/AccountStyles';

export default function Account() {
  const navigation = useNavigation();

  return (

    <ImageBackground
      source={require('../assets/Images/TelaConta.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={styles.container}>
        <Text style={styles.title}></Text>
        <Text style={styles.subtitle}></Text>
        <Text style={styles.text}>Área exclusiva para os pais</Text>

        
        {/* INPUT EMAIL */}
        <TextInput
          style={styles.input}
          placeholder="Digite seu Email"
          placeholderTextColor="#524b3b"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* INPUT SENHA */}
        <TextInput
          style={styles.input}
          placeholder="Digite sua Senha"
          placeholderTextColor="#524b3b"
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
    </ImageBackground>
  );
}


