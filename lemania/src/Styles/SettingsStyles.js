import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7debfff',
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F97316',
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
    color: '#333',
    width: 220,
  },

  ageBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  ageLabel: {
    fontSize: 15,
    color: '#333',
  },

  ageValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F97316',
  },

  ageHint: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },

  securityText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },

  // ESTILOS NOVOS
  ageToggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F97316',
    backgroundColor: '#FFF',
  },

  ageToggleActive: {
    backgroundColor: '#FFE5D0',
  },

  ageToggleText: {
    color: '#F97316',
    fontSize: 13,
    fontWeight: 'bold',
  },
});