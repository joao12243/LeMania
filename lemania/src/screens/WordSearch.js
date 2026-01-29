import React, { useState, useRef, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import styles from '../Styles/WordSearchStyles';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

/* Banco de palavras */
const WORD_BANK = [
  'CASA', 'BOLA', 'LIVRO', 'ESCOLA', 'AMIGO', 'SOL', 'LUA', 'FLOR',
  'GATO', 'SAPO', 'PEIXE', 'MAR', 'ARVORE', 'CARRO', 'TREM'
];

/* Palavras do dia */
function getWordsOfTheDay(allWords, amount = 3) {
  const today = new Date().toDateString();
  let seed = 0;
  for (let i = 0; i < today.length; i++) {
    seed += today.charCodeAt(i);
  }
  const shuffled = [...allWords].sort(
    (a, b) => (seed + a.length) % 10 - (seed + b.length) % 10
  );
  return shuffled.slice(0, amount);
}
const WORDS = getWordsOfTheDay(WORD_BANK, 3);

/* GRID */
function createEmptyGrid(size) {
  return Array(size).fill(null).map(() => Array(size).fill(''));
}

function generateGrid(words, size = 6) {
  const grid = createEmptyGrid(size);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  words.forEach((word) => {
    let placed = false;
    while (!placed) {
      const direction = Math.random() > 0.5 ? 'H' : 'V';
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);

      if (direction === 'H') {
        if (col + word.length > size) continue;
        let ok = true;
        for (let i = 0; i < word.length; i++) {
          if (grid[row][col + i] !== '') ok = false;
        }
        if (ok) {
          for (let i = 0; i < word.length; i++) {
            grid[row][col + i] = word[i];
          }
          placed = true;
        }
      } else {
        if (row + word.length > size) continue;
        let ok = true;
        for (let i = 0; i < word.length; i++) {
          if (grid[row + i][col] !== '') ok = false;
        }
        if (ok) {
          for (let i = 0; i < word.length; i++) {
            grid[row + i][col] = word[i];
          }
          placed = true;
        }
      }
    }
  });

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }
  return grid;
}
const GRID = generateGrid(WORDS, 6);

export default function WordSearch() {
  const {
    remainingSeconds,
    setTimerRunning,
    blockedToday
  } = useContext(ParentalSettingsContext);

  const [selectedLetters, setSelectedLetters] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [highlightedCells, setHighlightedCells] = useState([]);
  const [gameLocked, setGameLocked] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  /* Inicia cronômetro global */
  useEffect(() => {
    if (!blockedToday) {
      setTimerRunning(true);
    }
  }, []);

  /* Bloqueio definitivo */
  useEffect(() => {
    if (blockedToday) {
      setGameLocked(true);
      Alert.alert('Tempo esgotado ⏰', 'O tempo diário terminou!');
    }
  }, [blockedToday]);

  function playAnimation() {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.2, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  }

  function handleSelect(letter, row, col) {
    if (gameLocked) return;

    const newSelection = [...selectedLetters, { letter, row, col }];
    setSelectedLetters(newSelection);

    const wordFormed = newSelection.map((l) => l.letter).join('');

    if (WORDS.includes(wordFormed) && !foundWords.includes(wordFormed)) {
      setFoundWords([...foundWords, wordFormed]);
      const cells = newSelection.map((l) => `${l.row}-${l.col}`);
      setHighlightedCells([...highlightedCells, ...cells]);
      setSelectedLetters([]);
      playAnimation();
      Alert.alert('Parabéns 🎉', `Você encontrou: ${wordFormed}`);
    }
  }

  function resetSelection() {
    setSelectedLetters([]);
  }

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.title, { transform: [{ scale: scaleAnim }] }]}>
        Caça-Palavras
      </Animated.Text>

      <Text style={styles.timer}>
        Tempo: {minutes}:{seconds.toString().padStart(2, '0')}
      </Text>

      <View style={styles.selectionBox}>
        <Text style={styles.selectionLabel}>Você está formando:</Text>
        <Text style={styles.selectionWord}>
          {selectedLetters.length > 0 ? selectedLetters.map(l => l.letter).join('') : '—'}
        </Text>
      </View>

      <View style={styles.wordsBox}>
        {WORDS.map((word) => (
          <Text key={word} style={[styles.word, foundWords.includes(word) && styles.wordFound]}>
            {word}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {GRID.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((letter, colIndex) => {
              const key = `${rowIndex}-${colIndex}`;
              const isHighlighted = highlightedCells.includes(key);
              return (
                <TouchableOpacity
                  key={key}
                  style={[styles.cell, isHighlighted && styles.cellFound]}
                  onPress={() => handleSelect(letter, rowIndex, colIndex)}
                  disabled={gameLocked}
                >
                  <Text style={[styles.letter, isHighlighted && styles.letterFound]}>
                    {letter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={resetSelection}>
        <Text style={styles.resetText}>Limpar seleção</Text>
      </TouchableOpacity>
    </View>
  );
}
