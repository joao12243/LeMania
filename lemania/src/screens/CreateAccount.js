import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from '../Styles/CreateAccountStyles';

export default function CreateAccount() {
  const navigation = useNavigation();
  return (

    <ImageBackground
                  source={require('../assets/Images/TelaConta.jpg')}
                  style={styles.background}
                  resizeMode="cover"
                >

    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>

      <TextInput style={styles.input} placeholder="Nome do responsável" />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry />

      <TouchableOpacity style={styles.button}
         onPress={() => navigation.navigate('Tabs',{
          screen: "Conta",
         })}>
        <Text style={styles.buttonText}>Criar conta</Text>
      </TouchableOpacity>
    </View>
    </ImageBackground>
  );
}

