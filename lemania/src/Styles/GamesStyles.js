import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7debfff',
    padding: 16,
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
    borderColor: '#FED7AA',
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
    color: '#444',
  },

  
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F97316',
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
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  emoji: {
    fontSize: 40,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#444',
    textAlign: 'center',
  },
});