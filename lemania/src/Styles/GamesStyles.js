import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,

    padding: 16,
  },

  background: {
    flex: 1,
  },


  animalCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#899b70',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  animal: {
    fontSize: 38,
  },

  /* BARRA DE MOEDAS */

  wallet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  walletItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  walletEmoji: {
    fontSize: 20,
    marginRight: 6,
  },

  walletText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#524b3b',
  },


  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#524b3b',
    textAlign: 'center',
    marginBottom: 20,
  },


  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    height: 140,
    backgroundColor: '#adbb9a',
    borderRadius: 16,
    marginBottom: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  emoji: {
    fontSize: 40,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#524b3b',
    textAlign: 'center',
  },

  timeLeft: {
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
    color: '#F97316',
  },
});