import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  Switch,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import styles from '../Styles/SettingsStyles';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

export default function Settings() {
  const {
    allowSharpObjects,
    setAllowSharpObjects,
    ageRestriction,
    setAgeRestriction,
  } = useContext(ParentalSettingsContext);

  // 👇 VISUAIS (não funcionais por enquanto)
  const [allowGames, setAllowGames] = useState(true);
  const [allowOutdoorActivities, setAllowOutdoorActivities] = useState(true);
  const [age3to5, setAge3to5] = useState(true);
  const [age6to8, setAge6to8] = useState(true);
  const [age9to11, setAge9to11] = useState(true);
  const [age12to13, setAge12to13] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configurações dos Pais</Text>

      {/* PERMISSÕES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Permissões</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Permitir jogos</Text>
          <Switch value={allowGames} onValueChange={setAllowGames} />
        </View>

        {/* 🔥 ÚNICA OPÇÃO FUNCIONAL */}
        <View style={styles.option}>
          <Text style={styles.optionText}>
            Permitir brincadeiras com objetos cortantes
          </Text>
          <Switch
            value={allowSharpObjects}
            onValueChange={setAllowSharpObjects}
          />
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>
            Permitir brincadeiras ao ar livre
          </Text>
          <Switch
            value={allowOutdoorActivities}
            onValueChange={setAllowOutdoorActivities}
          />
        </View>
      </View>

      {/* IDADE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Idade da criança</Text>

        <View style={styles.ageBox}>
          <Text style={styles.ageLabel}>Idade atual:</Text>
          <Text style={styles.ageValue}>{ageRestriction} anos</Text>
        </View>

        <Text style={styles.ageHint}>
          Crianças de 3 a 8 anos não podem acessar jogos com objetos cortantes.
        </Text>
      </View>

      {/* CONTROLE VISUAL */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Controle por idade</Text>

        {[ 
          ['Jogos para 3 a 5 anos', age3to5, setAge3to5],
          ['Jogos para 6 a 8 anos', age6to8, setAge6to8],
          ['Jogos para 9 a 11 anos', age9to11, setAge9to11],
          ['Jogos para 12 a 13 anos', age12to13, setAge12to13],
        ].map(([label, value, setValue]) => (
          <View key={label} style={styles.option}>
            <Text style={styles.optionText}>{label}</Text>
            <TouchableOpacity
              style={[styles.ageToggle, value && styles.ageToggleActive]}
              onPress={() => setValue(!value)}
            >
              <Text style={styles.ageToggleText}>
                {value ? 'Permitido' : 'Bloqueado'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
