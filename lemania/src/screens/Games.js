import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../Styles/GamesStyles';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

export default function Games() {
  const navigation = useNavigation();

  const {
    allowSharpObjects,
    ageRestriction,
    allowGames,
    educationalMode,
    dailyLimit,
    timeUsedToday,
    remainingSeconds,
    setRemainingSeconds,
    setTimerRunning,
  } = useContext(ParentalSettingsContext);

  const games = [
    { id: 1, title: 'Caça-Palavras', screen: 'WordSearch', animal: '🦉', educational: true },
    { id: 2, title: 'Quiz', screen: 'Quiz', animal: '🐵', educational: true },
    { id: 3, title: 'Memória', screen: 'Memory', animal: '🐘', educational: true },
    { id: 4, title: 'Complete a Frase', screen: 'Complete', animal: '🦜', educational: true },
    { id: 5, title: 'História Interativa', screen: 'InteractiveStory', animal: '🦄', educational: true },
    { id: 6, title: 'Diversão com Papelão', screen: 'CardboardFun', animal: '🦫', requiresSharpObject: true, educational: false },
  ];

  const visibleGames = educationalMode ? games.filter(g => g.educational) : games;

  function handleGamePress(game) {
    if (!allowGames) {
      Alert.alert('Bloqueado 🚫', 'Os jogos foram desativados pelos pais.');
      return;
    }

    //  se não tiver cronômetro rodando, inicia
    if (remainingSeconds <= 0) {
      setRemainingSeconds(dailyLimit * 0);
    }

    setTimerRunning(true);

    if (game.requiresSharpObject && ageRestriction <= 8 && !allowSharpObjects) {
      Alert.alert('Acesso bloqueado 🚫', 'Este jogo não é permitido para essa idade.');
      return;
    }

    navigation.navigate(game.screen);
  }

  return (
    <ImageBackground
              source={require('../assets/Images/TelaJogos.jpg')}
              style={styles.background}
              resizeMode="cover"
            >

    <View style={styles.container}>
      <Text style={styles.title}></Text>
      
      
      <View style={styles.grid}>
        {visibleGames.map((game) => (
          <TouchableOpacity key={game.id} style={styles.card} onPress={() => handleGamePress(game)}>
            <View style={styles.animalCircle}>
              <Text style={styles.animal}>{game.animal}</Text>
            </View>
            <Text style={styles.cardTitle}>{game.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
    </ImageBackground>
  );
}
