import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from "../Styles/GamesStyles";

export default function Games() {
  const navigation = useNavigation();

  // Moedas e Gemas /
  const coins = 120;
  const gems = 8;

  const games = [
    { id: 1, title: 'Caça-Palavras', screen: 'WordSearch', emoji: '🔎' },
    { id: 2, title: 'Quiz', screen: 'Quiz', emoji: '❓' },
    { id: 3, title: 'Memória', screen: 'Memory', emoji: '🧠' },
    { id: 4, title: 'Complete a Frase', screen: 'Complete', emoji: '✏️' },
    { id: 5, title: 'História Interativa', screen: 'InteractiveStory', emoji: '📖' },
    { id: 6, title: 'Desafio de Letras', screen: 'Letters', emoji: '🔤' },
    { id: 7, title: 'Diverção com papelão', screen: 'CardboardFun', emoji: '📦' },
  ];

  return (
    <View style={styles.container}>

      {/* BARRA DE RECOMPENSAS */}
      <View style={styles.wallet}>
        <View style={styles.walletItem}>
          <Text style={styles.walletEmoji}>💰</Text>
          <Text style={styles.walletText}>{coins} moedas</Text>
        </View>

        <View style={styles.walletItem}>
          <Text style={styles.walletEmoji}>💎</Text>
          <Text style={styles.walletText}>{gems} gemas</Text>
        </View>
      </View>

      {/* TÍTULO */}
      <Text style={styles.title}>Escolha um jogo</Text>

      {/* GRID DE JOGOS */}
      <View style={styles.grid}>
        {games.map((game) => (
          <TouchableOpacity
            key={game.id}
            style={styles.card}
            onPress={() => navigation.navigate(game.screen)}
          >
            <Text style={styles.emoji}>{game.emoji}</Text>
            <Text style={styles.cardTitle}>{game.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    
    </View>
  );
}


