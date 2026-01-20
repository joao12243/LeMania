import React from 'react';
import { View, Text, ScrollView } from 'react-native';

import styles from '../Styles/AchievementsStyles';

export default function Achievements() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Conquistas </Text>
      <Text style={styles.subtitle}>
        Veja tudo que a criança já conquistou
      </Text>

      {/* BLOCO: LEITURA */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Leitura</Text>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Primeiro livro lido</Text>
          <Text style={styles.achievementDesc}>
            Conquistado ao finalizar a primeira leitura completa.
          </Text>
        </View>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Leitor frequente</Text>
          <Text style={styles.achievementDesc}>
            Leu por 5 dias seguidos.
          </Text>
        </View>
      </View>

      {/* JOGOS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Jogos</Text>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Mestre do Caça-Palavras</Text>
          <Text style={styles.achievementDesc}>
            Chegou ao nível 10 no jogo de palavras.
          </Text>
        </View>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Explorador de Jogos</Text>
          <Text style={styles.achievementDesc}>
            Jogou 3 jogos diferentes.
          </Text>
        </View>
      </View>

      {/* BRINCADEIRAS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Brincadeiras</Text>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Criativo em ação</Text>
          <Text style={styles.achievementDesc}>
            Participou de 5 atividades criativas.
          </Text>
        </View>

        <View style={styles.achievement}>
          <Text style={styles.achievementTitle}>Brincando em família</Text>
          <Text style={styles.achievementDesc}>
            Fez 3 atividades com a família.
          </Text>
        </View>
      </View>

      {/* TEMPO DE USO */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progresso geral</Text>

        <Text style={styles.infoText}>
          ✔ 12 horas de atividades no app{'\n'}
          ✔ 8 jogos completados{'\n'}
          ✔ 6 leituras finalizadas
        </Text>
      </View>
    </ScrollView>
  );
}


