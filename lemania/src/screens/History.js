import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

import styles from '../Styles/HistoryStyles';

export default function History() {
  const gamesHistory = [
    {
      id: 1,
      name: 'Caça-Palavras',
      level: 5,
      image: 'https://cdn-icons-png.flaticon.com/512/2910/2910791.png',
    },
    {
      id: 2,
      name: 'Memória',
      level: 3,
      image: 'https://cdn-icons-png.flaticon.com/512/2910/2910768.png',
    },
    {
      id: 3,
      name: 'Quiz',
      level: 4,
      image: 'https://cdn-icons-png.flaticon.com/512/2910/2910783.png',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Histórico da Criança</Text>

      {/* JOGOS */}
      <Text style={styles.sectionTitle}>Jogos jogados</Text>

      {gamesHistory.map((game) => (
        <View key={game.id} style={styles.gameRow}>
          <Image source={{ uri: game.image }} style={styles.gameImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.gameName}>{game.name}</Text>
            <Text style={styles.gameLevel}>Nível alcançado: {game.level}</Text>
          </View>
        </View>
      ))}

      {/* TEMPO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tempo de jogo na semana</Text>
        <Text style={styles.timeText}>3h e 40min</Text>
      </View>

      {/* APRENDIZADO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Aprendizado</Text>

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Leitura</Text>
          <Text style={styles.progressValue}>75%</Text>
        </View>

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Escrita</Text>
          <Text style={styles.progressValue}>60%</Text>
        </View>
      </View>
    </ScrollView>
  );
}


