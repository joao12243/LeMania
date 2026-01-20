import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  background: {
    flex: 1,
  },

   overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'transparent', // não cobre a imagem
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 32,
    marginTop: 8,
  },

  button: {
    height: 52,
    backgroundColor: '#FB923C',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});