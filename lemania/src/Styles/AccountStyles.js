import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end', // parte de baixo
    paddingBottom: 100,
    paddingHorizontal: 20,
  },

  background: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#524b3b',
    textAlign: 'center',
  },

  text: {
    color: "#ff3131",
    alignSelf: 'flex-end',
    backgroundColor: '#b4b4b4',
    height: 20,
    paddingHorizontal: 20,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    alignSelf: 'center',
    borderColor: '#524b3b',
  },

  subtitle: {
    fontSize: 15,
    color: '#524b3b',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },

  input: {
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#524b3b',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  primaryButton: {
    alignSelf: 'center',
    width: '70%',
    backgroundColor: '#465b42',
    height: 40,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 1,
  },
  primaryText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  secondaryButton: {
    alignSelf: 'center',
    width: '40%',
    backgroundColor: '#465b42',
    height: 30,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,

  },
  secondaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});