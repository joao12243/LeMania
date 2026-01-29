import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Modal,
  Pressable,
  ImageBackground,
} from 'react-native';

import styles from "../Styles/StudyStyles";

export default function Study() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = [
    {
      id: 1,
      title: 'A importância da leitura na infância',
      description: 'Como a leitura ajuda no desenvolvimento cognitivo.',
      url: 'https://www.youtube.com/watch?v=sSIZ34D9qC8',
    },
    {
      id: 2,
      title: 'Como incentivar seu filho a ler',
      description: 'Dicas práticas para pais no dia a dia.',
      url: 'https://www.youtube.com/watch?v=8EEHYpREF9M',
    },
    {
      id: 3,
      title: 'Aprendizagem através de jogos',
      description: 'A relação entre brincar e aprender.',
      url: 'https://www.youtube.com/shorts/utBy84-McbA',
    },
  ];

  function openModal(video) {
    setSelectedVideo(video);
    setModalVisible(true);
  }

  function openVideo() {
    if (selectedVideo?.url) {
      Linking.openURL(selectedVideo.url);
    }
  }

  return (

    <ImageBackground
      source={require('../assets/Images/TelaPais.jpg')}
      style={styles.background}
      resizeMode="cover"
    >

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Conhecimentos</Text>


        {/* LISTA DE CARDS */}
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.card}
            onPress={() => openModal(video)}
          >
            <View>
              <Text style={styles.cardTitle}>{video.title}</Text>
              <Text style={styles.cardDescription}>{video.description}</Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* MODAL / POP-UP */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackground}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>
                {selectedVideo?.title}
              </Text>

              <Text style={styles.modalDescription}>
                {selectedVideo?.description}
              </Text>

              <TouchableOpacity
                style={styles.videoButton}
                onPress={openVideo}
              >
                <Text style={styles.videoButtonText}>
                  Assistir vídeo ▶
                </Text>
              </TouchableOpacity>

              <Pressable
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeText}>Fechar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </ImageBackground>
  );
}



