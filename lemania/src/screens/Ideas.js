import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground
} from 'react-native';

import styles from "../Styles/IdeasStyles";

export default function Ideas() {
  return (

    <ImageBackground
      source={require('../assets/Images/TelaPais.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Ideias</Text>

        {/* SOZINHO */}

        <View style={styles.card}>
          <View style={styles.ideasHeader}>
            <Text style={styles.sectionTitle}>Um Jogador</Text>
          </View>

          <View style={styles.ideasBody}>
            <ScrollView
              style={styles.ideasScroll}
              nestedScrollEnabled={true}   
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <Text style={styles.cardTitle}>Leitura divertida</Text>
              <Text style={styles.cardText}>
                Ler em voz alta mudando a voz dos personagens.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Caça às palavras do dia</Text>
              <Text style={styles.cardText}>
                Escolher 3 palavras novas do livro e tentar usá-las em frases durante o dia.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Leitura cronometrada</Text>
              <Text style={styles.cardText}>
                Ler por 10 minutos sem distrações e depois contar o que entendeu.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Desenhe a história</Text>
              <Text style={styles.cardText}>
                Depois da leitura, desenhar a parte favorita do livro.
              </Text>
            </ScrollView>
          </View>
        </View>


        {/* COM FAMÍLIA */}

        <View style={styles.card}>
          <View style={styles.ideasHeader}>
            <Text style={styles.sectionTitle}>Com a família e amigos</Text>
          </View>



          <View style={styles.ideasBody}>
            <ScrollView
              style={styles.ideasScroll}
              nestedScrollEnabled={true}   
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <Text style={styles.cardTitle}>Leitura em família</Text>
              <Text style={styles.cardText}>
                Cada membro lê uma parte da história.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Mudando o final juntos</Text>
              <Text style={styles.cardText}>
                Cada pessoa inventa uma parte para criar um novo final.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Desafio de personagens</Text>
              <Text style={styles.cardText}>
                Cada pessoa escolhe um personagem e explica por que ele é importante.
              </Text>

              <View style={styles.divider} />

              <Text style={styles.cardTitle}>Desafio da semana</Text>
              <Text style={styles.cardText}>
                Criar uma meta de leitura semanal para todos.
              </Text>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}



