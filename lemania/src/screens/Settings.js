import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import styles from '../Styles/SettingsStyles';

export default function Settings() {
  const [allowGames, setAllowGames] = useState(true);
  const [allowSharpObjects, setAllowSharpObjects] = useState(false);
  const [allowOutdoorActivities, setAllowOutdoorActivities] = useState(true);
  const [ageRestriction, setAgeRestriction] = useState(6);

  // Controle por faixa etária
  const [age3to5, setAge3to5] = useState(true);
  const [age6to8, setAge6to8] = useState(true);
  const [age9to11, setAge9to11] = useState(true);
  const [age12to13, setAge12to13] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configurações dos Pais</Text>
      <Text style={styles.subtitle}>
        Controle o que seu filho pode acessar e praticar
      </Text>

      {/* PERMISSÕES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Permissões</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Permitir jogos</Text>
          <Switch value={allowGames} onValueChange={setAllowGames} />
        </View>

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

      {/* RESTRIÇÃO POR IDADE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Restrição por idade</Text>

        <View style={styles.ageBox}>
          <Text style={styles.ageLabel}>Idade mínima permitida:</Text>
          <Text style={styles.ageValue}>{ageRestriction} anos</Text>
        </View>

        <Text style={styles.ageHint}>
          Os jogos e brincadeiras serão filtrados automaticamente de acordo
          com essa idade.
        </Text>
      </View>

      {/* CONTROLE POR FAIXA ETÁRIA */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Controle por idade</Text>

        <View style={styles.option}>
          <Text style={styles.optionText}>Jogos para 3 a 5 anos</Text>
          <TouchableOpacity
            style={[
              styles.ageToggle,
              age3to5 && styles.ageToggleActive,
            ]}
            onPress={() => setAge3to5(!age3to5)}
          >
            <Text style={styles.ageToggleText}>
              {age3to5 ? 'Permitido' : 'Bloqueado'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Jogos para 6 a 8 anos</Text>
          <TouchableOpacity
            style={[
              styles.ageToggle,
              age6to8 && styles.ageToggleActive,
            ]}
            onPress={() => setAge6to8(!age6to8)}
          >
            <Text style={styles.ageToggleText}>
              {age6to8 ? 'Permitido' : 'Bloqueado'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Jogos para 9 a 11 anos</Text>
          <TouchableOpacity
            style={[
              styles.ageToggle,
              age9to11 && styles.ageToggleActive,
            ]}
            onPress={() => setAge9to11(!age9to11)}
          >
            <Text style={styles.ageToggleText}>
              {age9to11 ? 'Permitido' : 'Bloqueado'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.option}>
          <Text style={styles.optionText}>Jogos para 12 a 13 anos</Text>
          <TouchableOpacity
            style={[
              styles.ageToggle,
              age12to13 && styles.ageToggleActive,
            ]}
            onPress={() => setAge12to13(!age12to13)}
          >
            <Text style={styles.ageToggleText}>
              {age12to13 ? 'Permitido' : 'Bloqueado'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SEGURANÇA */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Segurança</Text>

        <Text style={styles.securityText}>
          ✔ Conteúdos perigosos serão ocultados{'\n'}
          ✔ Jogos com risco físico serão bloqueados{'\n'}
          ✔ Brincadeiras serão filtradas por faixa etária
        </Text>
      </View>
    </ScrollView>
  );
}


  
