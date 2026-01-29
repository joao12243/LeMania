import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, ImageBackground, } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../Styles/AccountToolsStyles';

export default function AccountTools() {
  const navigation = useNavigation();

  const buttons = [
    { title: 'Histórico', subtitle: 'Histórico da criança', screen: 'History', },
    { title: 'Ideias', subtitle: 'Atividades para fazer juntos', screen: 'Ideas', },
    { title: 'Conteúdo', subtitle: 'Conteúdos sobre educação infantil', screen: 'Study', },
    { title: 'Configurações', subtitle: 'Controle de permissões e segurança', screen: 'Settings', },
  ];

  return (

    <ImageBackground
      source={require('../assets/Images/TelaPais.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={{ flex: 1, }}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >

          {/*  Cabeçalho */}
          <View style={styles.headerBox}>
            <Text style={styles.header}>Painel do Responsável</Text>
          </View>

          {/*  Tempo diário */}
          <View style={styles.timeCard}>

            {/*  FAIXA DO TÍTULO */}
            <View style={styles.timeHeader}>
              <Text style={styles.timeHeaderText}>Tempo de uso hoje</Text>
            </View>

            {/*  CONTEÚDO DO CARD */}
            <View style={styles.timeContent}>
              <Text style={styles.timeValue}>32 min / 1h permitida</Text>

              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '53%' }]} />
              </View>
            </View>

          </View>



          {/*  Ferramentas */}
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
    </ImageBackground>
  );
}
