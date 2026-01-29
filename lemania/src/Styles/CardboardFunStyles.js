import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#465b42',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a5d2d3',
    textAlign: 'center',
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#524b3b',
    alignItems: 'center',
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 10,
  },

  cardText: {
    fontSize: 14,
    color: '#524b3b',
    textAlign: 'center',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#465b42',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 14,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
