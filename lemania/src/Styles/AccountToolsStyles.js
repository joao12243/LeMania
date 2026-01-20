import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7debfff',
    padding: 16,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 24,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    height: 100, // botão grande
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },

  arrow: {
    fontSize: 28,
    color: '#F97316',
    fontWeight: 'bold',
  },
});