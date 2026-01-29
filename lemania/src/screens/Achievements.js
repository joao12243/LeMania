import React from 'react';
import { View, Text, ScrollView, ImageBackground } from 'react-native';

import styles from '../Styles/AchievementsStyles';

function AchievementCard({ emoji, title, description, completed }) {
  return (

    <View
      style={[
        styles.achievement,
        completed && styles.achievementCompleted,
      ]}
    >

      <View style={styles.achievementContent}>
        <Text style={styles.achievementTitle}>{title}</Text>
        <Text style={styles.achievementDesc}>{description}</Text>

        <Text style={styles.achievementStatus}>

        </Text>
      </View>
    </View>

  );
}

export default function Achievements() {
  return (

    <ImageBackground
      source={require('../assets/Images/TelaConquista.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={styles.container}>


        {/* JOGOS */}

        <View style={styles.section}>
          <View style={styles.sectionInner}>
            <Text style={styles.sectionTitle}>🎮 Jogos</Text>

            <ScrollView
              style={styles.scrollArea}
              showsVerticalScrollIndicator
              contentContainerStyle={{ paddingBottom: 10 }}
            >

              <AchievementCard

                title="Mestre do Caça-Palavras"
                description="Chegue ao nível 10 no jogo de palavras."
                completed
              />

              <AchievementCard

                title="Explorador de Jogos"
                description="Jogue 3 jogos diferentes."
                completed
              />
            </ScrollView>
          </View>
        </View>


        {/* BRINCADEIRAS */}

        <View style={styles.section}>
          <View style={styles.sectionInner}>
            <Text style={styles.sectionTitle}>🎨 Brincadeiras</Text>

            <ScrollView
              style={styles.scrollArea}
              showsVerticalScrollIndicator
              contentContainerStyle={{ paddingBottom: 10 }}
            >

              <AchievementCard

                title="Criativo em ação"
                description="Participe de 5 atividades criativas."
                completed
              />

              <AchievementCard

                title="Brincando em família"
                description="Faça 3 atividades com a família."
                completed={false}
              />
            </ScrollView>
          </View>
        </View>

      </View>
    </ImageBackground>
  );
}
