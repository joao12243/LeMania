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
  textAlign: 'center',
  marginBottom: 20,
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
},

sectionTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 12,
  color: '#333',
},

option: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 12,
},

optionText: {
  fontSize: 14,
  color: '#333',
},

optionValue: {
  fontWeight: 'bold',
  color: '#F97316',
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
  color: '#555',
},

input: {
  backgroundColor: '#FFF',
  borderWidth: 1,
  borderColor: '#FED7AA',
  borderRadius: 10,
  padding: 8,
  width: 80,
  textAlign: 'center',
  fontWeight: 'bold',
  color: '#F97316',
},

});