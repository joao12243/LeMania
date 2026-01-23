import React from 'react';
import {
  View,
  Text,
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
    <View style={{ flex: 1, backgroundColor: '#f7debfff' }}>
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>Desempenho da Criança 📊</Text>

      {/* TEMPO DE JOGO */}
      <View style={styles.highlightCard}>
        <Text style={styles.highlightTitle}>Tempo de jogo na semana</Text>
        <Text style={styles.timeText}>3h e 40min</Text>
        <Text style={styles.highlightSub}>Tempo equilibrado e saudável 👏</Text>
      </View>

      {/* JOGOS */}
      <Text style={styles.sectionTitle}>Jogos que mais contribuíram 🎮</Text>

      {gamesHistory.map((game) => (
        <View key={game.id} style={styles.gameCard}>
          <Image source={{ uri: game.image }} style={styles.gameImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.gameName}>{game.name}</Text>
            <Text style={styles.gameLevel}>Nível alcançado: {game.level}</Text>

            <View style={styles.levelBarBackground}>
              <View style={[styles.levelBarFill, { width: `${game.level * 15}%` }]} />
            </View>
          </View>
        </View>
      ))}

      {/* APRENDIZADO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Evolução de Aprendizado 📚</Text>

        {renderProgress('Leitura', 75)}
        {renderProgress('Escrita', 60)}
      </View>

    </ScrollView>
    </View>
  );
}

function renderProgress(label, value) {
  return (
    <View style={{ marginTop: 14 }}>
      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>{label}</Text>
        <Text style={styles.progressValue}>{value}%</Text>
      </View>
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${value}%` }]} />
      </View>
    </View>
  );
}
