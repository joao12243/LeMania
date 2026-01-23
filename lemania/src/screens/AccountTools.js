import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../Styles/AccountToolsStyles';

export default function AccountTools() {
  const navigation = useNavigation();

  const buttons = [
    { title: 'Histórico', subtitle: 'Veja as atividades realizadas', screen: 'History', emoji: '📊' },
    { title: 'Ideias', subtitle: 'Atividades para fazer juntos', screen: 'Ideas', emoji: '💡' },
    { title: 'Conteúdo', subtitle: 'Conteúdos sobre educação infantil', screen: 'Study', emoji: '📚' },
    { title: 'Configurações', subtitle: 'Controle de permissões e segurança', screen: 'Settings', emoji: '⚙️' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#f7debfff' }}>
    <ScrollView
  style={styles.container}
  contentContainerStyle={styles.content}
  showsVerticalScrollIndicator={false}
>

      {/* 🟡 Cabeçalho */}
      <View style={styles.headerBox}>
        <Text style={styles.header}>Painel dos Pais</Text>
        <Text style={styles.headerSub}>Acompanhe o desenvolvimento da criança 💛</Text>
      </View>

      {/* ⏳ Tempo diário */}
      <View style={styles.timeCard}>
        <Text style={styles.sectionTitle}>Tempo de uso hoje</Text>
        <Text style={styles.timeValue}>32 min / 1h permitida</Text>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: '53%' }]} />
        </View>
      </View>

      
      {/* 🏅 Medalhas */}
      <View style={styles.medalCard}>
        <Text style={styles.sectionTitle}>Conquistas Recentes</Text>
        <Text style={styles.medal}>🏅 Leitor iniciante</Text>
        <Text style={styles.medal}>🧩 Explorador de jogos</Text>
        <Text style={styles.medal}>🎨 Criativo do dia</Text>
      </View>

      {/* 🚨 Alerta */}
      <View style={styles.alertCard}>
        <Text style={styles.sectionTitle}>Segurança</Text>
        <Text style={styles.alertText}>Objeto cortante bloqueado automaticamente</Text>
        <Text style={styles.alertSub}>Restrição ativa para idade de 3–8 anos</Text>
      </View>

      {/* 🔧 Ferramentas */}
      {buttons.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate(item.screen)}
        >
          <View style={styles.cardLeft}>
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

    </ScrollView>
    </View>
  );
}
