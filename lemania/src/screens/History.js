import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ImageBackground,
} from 'react-native';

import styles from '../Styles/HistoryStyles';

export default function History() {

  return (

    <ImageBackground
      source={require('../assets/Images/TelaPais.jpg')} //  caminho da imagem
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Histórico</Text>

        {/* JOGOS */}

        <View style={styles.gameCard}>

          {/*  TÍTULO COM FUNDO COLORIDO */}
          <View style={styles.gameHeader}>
            <Text style={styles.gameTitle}>Jogos Jogados</Text>
          </View>

          {/*  CONTEÚDO COM SCROLL */}
          <View style={styles.gameBody}>
            <ScrollView
              style={styles.gameScroll}
              nestedScrollEnabled={true}   
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <Text style={styles.gameTitleSub}>Caça palavras</Text>
              <Text style={styles.gameText}>
                Nível alcançado: 5 {'\n'}
                Horas jogadas: 13h
              </Text>

              <Text style={styles.gameTitleSub}>Memória</Text>
              <Text style={styles.gameText}>
                Nível alcançado: 3 {'\n'}
                Horas jogadas: 7h
              </Text>

              <Text style={styles.gameTitleSub}>História interativa</Text>
              <Text style={styles.gameText}>
                Nível alcançado: 3 {'\n'}
                Horas jogadas: 7h
              </Text>
            </ScrollView>
          </View>
        </View>

        {/* TEMPO DE JOGO */}
        <View style={styles.highlightCard}>

          {/*  CABEÇALHO */}
          <View style={styles.gameHeader}>
            <Text style={styles.highlightTitle}>Tempo de jogo na semana</Text>
          </View>

          {/* CONTEÚDO */}
          <Text style={styles.timeText}>3h e 40min</Text>

        </View>


        {/* APRENDIZADO */}
        <View style={styles.card}>

          {/* CABEÇALHO */}
          <View style={styles.gameHeader}>
            <Text style={styles.sectionTitle}>Evolução de Aprendizado </Text>
          </View>

          {/* CONTEÚDO */}
          {renderProgress('Leitura', 75)}
          {renderProgress('Escrita', 60)}
          {renderProgress('Arte', 65)}

        </View>
      </ScrollView>
    </ImageBackground>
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
