import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
        justifyContent: 'center',
    padding: 24,
  },

  background: {
    flex: 1,
  },

  title: {
    width: '90%',
    height: 40,
    alignSelf: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(70, 91, 66, 0.85)',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  input: {
    height: 52,
    textColor: '#524b3b',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#524b3b',
  },
  button: {
    height: 52,
    backgroundColor: '#465b42',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});