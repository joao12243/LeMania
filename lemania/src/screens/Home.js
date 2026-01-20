import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from "../Styles/HomeStyles";

export default function Home() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../assets/Images/home-bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>LêMania</Text>

        <Text style={styles.subtitle}></Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Tabs')}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}


  
