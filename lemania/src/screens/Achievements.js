import React from 'react';
import { View, Text, ScrollView } from 'react-native';

import styles from '../Styles/AchievementsStyles';

function AchievementCard({ emoji, title, description, completed }) {
  return (
    <View
      style={[
        styles.achievement,
        completed && styles.achievementCompleted,
      ]}
    >
      <Text style={styles.achievementEmoji}>{emoji}</Text>

      <View style={styles.achievementContent}>
        <Text style={styles.achievementTitle}>{title}</Text>
        <Text style={styles.achievementDesc}>{description}</Text>

        <Text style={styles.achievementStatus}>
          {completed ? '✅ Conquistado' : '⏳ Em progresso'}
        </Text>
      </View>
    </View>
  );
}

export default function Achievements() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🏆 Conquistas</Text>
      <Text style={styles.subtitle}>
        Veja tudo que a criança já conquistou até agora
      </Text>

      

      {/* JOGOS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎮 Jogos</Text>

        <AchievementCard
          emoji="🧩"
          title="Mestre do Caça-Palavras"
          description="Chegue ao nível 10 no jogo de palavras."
          completed
        />

        <AchievementCard
          emoji="🌍"
          title="Explorador de Jogos"
          description="Jogue 3 jogos diferentes."
          completed
        />
      </View>

      {/* BRINCADEIRAS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎨 Brincadeiras</Text>

        <AchievementCard
          emoji="✨"
          title="Criativo em ação"
          description="Participe de 5 atividades criativas."
          completed
        />

        <AchievementCard
          emoji="👨‍👩‍👧"
          title="Brincando em família"
          description="Faça 3 atividades com a família."
          completed={false}
        />
      </View>

      {/* PROGRESSO */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Progresso geral</Text>

        <View style={styles.progressBox}>
          <Text style={styles.progressText}>⏱ 12 horas no app</Text>
          <Text style={styles.progressText}>🎮 8 jogos completados</Text>
          <Text style={styles.progressText}></Text>
        </View>
      </View>
    </ScrollView>
  );
}
