import React, { useContext } from 'react';
import {
  View,
  Text,
  Switch,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { TextInput } from 'react-native';

import styles from '../Styles/SettingsStyles';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

export default function Settings() {
  const {
    allowGames, setAllowGames,
    allowSharpObjects, setAllowSharpObjects,
    ageRestriction,
    dailyLimit, setDailyLimit,
    bedtimeMode, setBedtimeMode,
    voiceEnabled, setVoiceEnabled,
    calmMode, setCalmMode,
    educationalMode, setEducationalMode,
    difficulty, setDifficulty,

    //  CONTROLE DE TEMPO GLOBAL
    timeUsedToday, setTimeUsedToday,
    blockedToday, setBlockedToday,

  } = useContext(ParentalSettingsContext);

  const difficulties = ['Fácil', 'Médio', 'Difícil'];

  return (

    <ImageBackground
      source={require('../assets/Images/TelaPais.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Configurações</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Permissões</Text>

          <View style={styles.option}>
            <Text style={styles.optionText}>Permitir jogos</Text>
            <Switch value={allowGames} onValueChange={setAllowGames} />
          </View>

          <View style={styles.option}>
            <Text style={styles.optionText}>Objetos cortantes</Text>
            <Switch value={allowSharpObjects} onValueChange={setAllowSharpObjects} />
          </View>

          <View style={styles.option}>
            <Text style={styles.optionText}>Modo Educacional</Text>
            <Switch value={educationalMode} onValueChange={setEducationalMode} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tempo de Uso</Text>

          <View style={styles.option}>
            <Text style={styles.optionText}>Limite diário (minutos)</Text>

            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={String(dailyLimit)}
              onChangeText={(text) => {
                const value = parseInt(text) || 0;
                setDailyLimit(value);

                //  AO MUDAR O LIMITE, LIBERA OS JOGOS DE NOVO
                setTimeUsedToday(0);
                setBlockedToday(false);
              }}
              placeholder="Ex: 60"
            />
          </View>

          <View style={styles.option}>
            <Text style={styles.optionText}>Modo Hora de Dormir</Text>
            <Switch value={bedtimeMode} onValueChange={setBedtimeMode} />
          </View>
        </View>

        {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aprendizado</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Leitura em voz alta</Text>
          <Switch value={voiceEnabled} onValueChange={setVoiceEnabled} />
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Modo Calmo</Text>
          <Switch value={calmMode} onValueChange={setCalmMode} />
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Dificuldade</Text>
          <TouchableOpacity
            style={styles.selector}
            onPress={() => {
              const index = difficulties.indexOf(difficulty);
              setDifficulty(difficulties[(index + 1) % difficulties.length]);
            }}
          >
            <Text style={styles.selectorText}>{difficulty}</Text>
          </TouchableOpacity>
        </View>
      </View>
          */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Idade da Criança</Text>
          <View style={styles.ageBox}>
            <Text style={styles.ageValue}>{ageRestriction} anos</Text>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}
