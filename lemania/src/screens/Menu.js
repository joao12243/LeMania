import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';

import styles from "../Styles/MenuStyles";

export default function Menu() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [highGraphics, setHighGraphics] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configurações</Text>
      

      {/* BLOCO: ÁUDIO */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Áudio</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Som de efeitos</Text>
          <Switch value={soundEnabled} onValueChange={setSoundEnabled} />
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Música de fundo</Text>
          <Switch value={musicEnabled} onValueChange={setMusicEnabled} />
        </View>
      </View>

      {/* BLOCO: VISUAL */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visual</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Gráficos em alta qualidade</Text>
          <Switch value={highGraphics} onValueChange={setHighGraphics} />
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Modo escuro</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      {/* BLOCO: NOTIFICAÇÕES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notificações</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Receber notificações</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
          />
        </View>
      </View>

      {/* BLOCO: INFORMAÇÕES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre</Text>
        <Text style={styles.infoText}>
          LeComigo v1.0{'\n'}
          Aplicativo para incentivar a leitura infantil.
        </Text>
      </View>
    </ScrollView>
  );
}


