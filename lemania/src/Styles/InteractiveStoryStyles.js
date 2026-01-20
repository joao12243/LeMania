import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F7DEBF',
    justifyContent: 'center',
  },

  /* 🔹 TÍTULO PRINCIPAL */
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 20,
  },

  /* 🔹 TEXTO DA HISTÓRIA */
  text: {
    fontSize: 18,
    lineHeight: 26,
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },

  /* 🔹 TEXTO DE FINAL */
  endTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#16A34A',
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
    backgroundColor: '#FB923C',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginVertical: 8,
    elevation: 2,
  },

  choiceText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
