import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import styles from "../Styles/IdeasStyles";

export default function Ideas() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ideias de Brincadeiras 💡</Text>

      {/* SOZINHO */}
      <Text style={styles.sectionTitle}>Sozinho</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Leitura divertida</Text>
        <Text style={styles.cardText}>
          Ler em voz alta mudando a voz dos personagens.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Desenhe a história</Text>
        <Text style={styles.cardText}>
          Depois da leitura, desenhar a parte favorita do livro.
        </Text>
      </View>

      {/* COM AMIGOS */}
      <Text style={styles.sectionTitle}>Com amigos</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Teatro da leitura</Text>
        <Text style={styles.cardText}>
          Cada criança interpreta um personagem da história.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quiz divertido</Text>
        <Text style={styles.cardText}>
          Criar perguntas sobre a história lida.
        </Text>
      </View>

      {/* COM FAMÍLIA */}
      <Text style={styles.sectionTitle}>Com família</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Leitura em família</Text>
        <Text style={styles.cardText}>
          Cada membro lê uma parte da história.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Desafio da semana</Text>
        <Text style={styles.cardText}>
          Criar uma meta de leitura semanal para todos.
        </Text>
      </View>
    </ScrollView>
  );
}


  
