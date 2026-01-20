import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../Styles/InteractiveStoryStyles';

export default function InteractiveStory() {

  const [scene, setScene] = useState('start');

  function goTo(nextScene) {
    setScene(nextScene);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>A Aventura do Livro Mágico</Text>

      {/* ================= INÍCIO ================= */}
      {scene === 'start' && (
        <>
          <Text style={styles.text}>
            Em uma tarde chuvosa, você encontra um livro antigo coberto de símbolos
            brilhantes. Ao tocá-lo, o mundo ao seu redor desaparece. 
          </Text>

          <Text style={styles.text}>
            Você surge em um reino mágico. À frente existe uma floresta viva,
            uma vila iluminada e o livro pulsando em suas mãos.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('forest')}>
            <Text style={styles.choiceText}> Entrar na floresta</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('village')}>
            <Text style={styles.choiceText}> Caminhar até a vila</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('book')}>
            <Text style={styles.choiceText}> Ouvir o livro mágico</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= LIVRO ================= */}
      {scene === 'book' && (
        <>
          <Text style={styles.text}>
            O livro fala com você. Ele diz que apenas escolhas verdadeiras
            revelam o destino correto.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('forest')}>
            <Text style={styles.choiceText}> Seguir para a floresta</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('village')}>
            <Text style={styles.choiceText}> Ir para a vila</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= FLORESTA ================= */}
      {scene === 'forest' && (
        <>
          <Text style={styles.text}>
            A floresta é misteriosa. Você vê um dragão ferido, um caminho escuro
            e um lago cristalino.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('dragon_help')}>
            <Text style={styles.choiceText}> Ajudar o dragão</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('dark_path')}>
            <Text style={styles.choiceText}> Seguir o caminho escuro</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('lake')}>
            <Text style={styles.choiceText}> Ir ao lago mágico</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= DRAGÃO ================= */}
      {scene === 'dragon_help' && (
        <>
          <Text style={styles.text}>
            Você cuida do dragão. Ele revela ser um guardião antigo do livro.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('dragon_end')}>
            <Text style={styles.choiceText}> Aceitar seu destino</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= CAMINHO ESCURO ================= */}
      {scene === 'dark_path' && (
        <>
          <Text style={styles.text}>
            Uma sombra oferece poder em troca de sua essência.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('shadow_end')}>
            <Text style={styles.choiceText}> Aceitar o acordo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('lost_end')}>
            <Text style={styles.choiceText}> Fugir com medo</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= LAGO ================= */}
      {scene === 'lake' && (
        <>
          <Text style={styles.text}>
            O lago reflete sua alma. Um desejo pode ser feito.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('wisdom_end')}>
            <Text style={styles.choiceText}> Pedir sabedoria</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('power_end')}>
            <Text style={styles.choiceText}> Pedir poder</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= VILA ================= */}
      {scene === 'village' && (
        <>
          <Text style={styles.text}>
            A vila é movimentada. Um sábio, uma biblioteca e uma taverna chamam você.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('wizard')}>
            <Text style={styles.choiceText}> Conversar com o sábio</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('library')}>
            <Text style={styles.choiceText}> Entrar na biblioteca</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('tavern')}>
            <Text style={styles.choiceText}> Ir à taverna</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= BIBLIOTECA ================= */}
      {scene === 'library' && (
        <>
          <Text style={styles.text}>
            Nos livros antigos você aprende segredos esquecidos do mundo.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('knowledge_end')}>
            <Text style={styles.choiceText}> Usar o conhecimento</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= TAVERNA ================= */}
      {scene === 'tavern' && (
        <>
          <Text style={styles.text}>
            Na taverna você ouve histórias perigosas e faz escolhas ruins.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('chaos_end')}>
            <Text style={styles.choiceText}> Se envolver em confusão</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= SÁBIO ================= */}
      {scene === 'wizard' && (
        <>
          <Text style={styles.text}>
            O sábio reconhece o livro e sela seu destino.
          </Text>

          <TouchableOpacity style={styles.choiceButton} onPress={() => goTo('balance_end')}>
            <Text style={styles.choiceText}> Aceitar o equilíbrio</Text>
          </TouchableOpacity>
        </>
      )}

      {/* ================= FINAIS ================= */}
      {scene === 'dragon_end' && (
        <>
          <Text style={styles.endTitle}> Final Heroico</Text>
          <Text style={styles.text}>
            Você se torna o novo guardião do reino mágico.
          </Text>
        </>
      )}

      {scene === 'wisdom_end' && (
        <>
          <Text style={styles.endTitle}> Final Sábio</Text>
          <Text style={styles.text}>
            Você retorna para casa com sabedoria eterna.
          </Text>
        </>
      )}

      {scene === 'power_end' && (
        <>
          <Text style={styles.endTitle}> Final Ambicioso</Text>
          <Text style={styles.text}>
            O poder vem, mas muda quem você é.
          </Text>
        </>
      )}

      {scene === 'shadow_end' && (
        <>
          <Text style={styles.endTitle}> Final Sombrio</Text>
          <Text style={styles.text}>
            O mundo se curva, mas sua alma se perde.
          </Text>
        </>
      )}

      {scene === 'lost_end' && (
        <>
          <Text style={styles.endTitle}> Final Perdido</Text>
          <Text style={styles.text}>
            O medo te impede de voltar para casa.
          </Text>
        </>
      )}

      {scene === 'knowledge_end' && (
        <>
          <Text style={styles.endTitle}> Final do Conhecimento</Text>
          <Text style={styles.text}>
            O saber muda seu futuro para sempre.
          </Text>
        </>
      )}

      {scene === 'chaos_end' && (
        <>
          <Text style={styles.endTitle}> Final Caótico</Text>
          <Text style={styles.text}>
            Suas escolhas levam ao caos e arrependimento.
          </Text>
        </>
      )}

      {scene === 'balance_end' && (
        <>
          <Text style={styles.endTitle}> Final do Equilíbrio</Text>
          <Text style={styles.text}>
            Você mantém a harmonia entre mundos.
          </Text>
        </>
      )}

    </ScrollView>
  );
}
