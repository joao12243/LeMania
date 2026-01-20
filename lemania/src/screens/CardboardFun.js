import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';

import styles from '../Styles/CardboardFunStyles';

export default function CardboardFun() {

  function openVideo() {
    Linking.openURL('https://www.youtube.com/watch?v=uJ5QoFmxjwg');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>📦 Diversão com Papelão</Text>

      <Text style={styles.description}>
        Sabia que caixas de papelão podem virar brinquedos incríveis?
        Com criatividade, dá para criar castelos, carrinhos, robôs e
        muitas outras brincadeiras divertidas e educativas!
      </Text>

      {/* CARD DO VÍDEO */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎨 Brincando com Papelão</Text>

        <Text style={styles.cardText}>
          Assista ao vídeo e descubra ideias criativas para transformar
          papelão em diversão!
        </Text>

        <TouchableOpacity style={styles.button} onPress={openVideo}>
          <Text style={styles.buttonText}>▶ Assistir ao vídeo</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}
