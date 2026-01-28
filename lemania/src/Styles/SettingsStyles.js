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

  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
    padding: 15,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderColor: '#524b3b',
    borderWidth: 1,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#524b3b',
  },

  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  optionText: {
    fontSize: 14,
    color: '#524b3b',
  },

  optionValue: {
    fontWeight: 'bold',
    color: '#524b3b',
  },

  selector: {
    backgroundColor: '#E3E8FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  selectorText: {
    fontWeight: 'bold',
  },

  ageBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  ageLabel: {
    fontSize: 14,
  },

  ageValue: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  ageHint: {
    fontSize: 12,
    color: '#666',
  },

  reportCard: {
    backgroundColor: '#F5F7FF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },

  reportTitle: {
    fontWeight: 'bold',
    fontSize: 14,
  },

  reportValue: {
    color: '#524b3b',
  },

  input: {
    backgroundColor: '#a5d2d3',
    borderWidth: 1,
    borderColor: '#524b3b',
    borderRadius: 10,
    padding: 8,
    width: 80,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#524b3b',
  },
});