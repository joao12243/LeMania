import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#465b42',
    justifyContent: 'center',
  },

  /* TÍTULO PRINCIPAL */
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },

  /* 🔹 TEXTO DA HISTÓRIA */
  text: {
    fontSize: 18,
    lineHeight: 26,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },

  /* 🔹 TEXTO DE FINAL */
  endTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a5d2d3',
    textAlign: 'center',
    marginBottom: 12,
  },

  /* 🔹 TEXTO DE RECOMPENSA */
  reward: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F766E',
    textAlign: 'center',
    marginVertical: 12,
  },

  /* 🔹 BOTÕES DE ESCOLHA */
  choiceButton: {
    backgroundColor: '#a5d2d3',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginVertical: 8,
    elevation: 2,
  },

  choiceText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
