import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    
    padding: 16,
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

  subtitle: {
    fontSize: 14,
    color: '#524b3b',
    textAlign: 'center',
    marginBottom: 20,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 12,
  },

  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  optionText: {
    fontSize: 15,
    color: '#524b3b',
    width: 220,
  },

  infoText: {
    fontSize: 14,
    color: '#524b3b',
    lineHeight: 22,
  },
});