import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from '../Styles/GamesStyles';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

export default function Games() {
  const navigation = useNavigation();
  const { allowSharpObjects, ageRestriction } = useContext(ParentalSettingsContext);

  const coins = 120;
  const gems = 8;

  const games = [
    { id: 1, title: 'Caça-Palavras', screen: 'WordSearch', emoji: '🔎' },
    { id: 2, title: 'Quiz', screen: 'Quiz', emoji: '❓' },
    { id: 3, title: 'Memória', screen: 'Memory', emoji: '🧠' },
    { id: 4, title: 'Complete a Frase', screen: 'Complete', emoji: '✏️' },
    { id: 5, title: 'História Interativa', screen: 'InteractiveStory', emoji: '📖' },
    {
      id: 6,
      title: 'Diversão com Papelão',
      screen: 'CardboardFun',
      emoji: '📦',
      requiresSharpObject: true,
    },
  ];

  function handleGamePress(game) {
    if (
      game.requiresSharpObject &&
      ageRestriction <= 8 &&
      !allowSharpObjects
    ) {
      Alert.alert(
        'Acesso bloqueado 🚫',
        'Este jogo envolve objetos cortantes e não é permitido para crianças de 3 a 8 anos.'
      );
      return;
    }

    navigation.navigate(game.screen);
  }

  return (
    <View style={styles.container}>
      <View style={styles.wallet}>
        <Text>💰 {coins} moedas</Text>
        <Text>💎 {gems} gemas</Text>
      </View>

      <Text style={styles.title}>Escolha um jogo</Text>

      <View style={styles.grid}>
        {games.map((game) => (
          <TouchableOpacity
            key={game.id}
            style={styles.card}
            onPress={() => handleGamePress(game)}
          >
            <Text style={styles.emoji}>{game.emoji}</Text>
            <Text style={styles.cardTitle}>{game.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
