import React from 'react';
import { View, Text, TouchableOpacity, } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from '../Styles/AccountToolsStyles';

export default function AccountTools() {
  const navigation = useNavigation();

  const buttons = [
    { title: 'Histórico', subtitle: 'Histórico da criança', screen: 'History' },
    { title: 'Ideias', subtitle: 'Ideias de atividades', screen: 'Ideas' },
    { title: 'Estudo', subtitle: 'Conteúdos sobre pedagogia', screen: 'Study' },
    { title: 'Configurações', subtitle: 'Controle de permissões', screen: 'Settings' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Painel dos Pais</Text>

      {buttons.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate(item.screen)}
        >
          <View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </View>

          {/* Setinha */}
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

