import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7debfff',
    padding: 16,
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    marginBottom: 16,
  },

  wordsBox: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  word: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },

  wordFound: {
    textDecorationLine: 'line-through',
    color: '#16a34a',
  },

  grid: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  row: {
    flexDirection: 'row',
  },

  cell: {
    width: 60,
    height: 60,
    margin: 4,
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  letter: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F97316',
  },

  resetBtn: {
    marginTop: 20,
    backgroundColor: '#F97316',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
  },

  resetText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  cellFound: {
  backgroundColor: '#FDE68A',
  borderColor: '#F59E0B',
},

letterFound: {
  color: '#92400E',
  fontWeight: 'bold',
},

wordFound: {
  textDecorationLine: 'line-through',
  color: '#22C55E',
},

selectionBox: {
  backgroundColor: '#FFF7ED',
  borderRadius: 12,
  padding: 12,
  marginBottom: 12,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#FED7AA',
},

selectionLabel: {
  fontSize: 13,
  color: '#777',
},

selectionWord: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#F97316',
  marginTop: 4,
},

cellFound: {
  backgroundColor: '#FDE68A',
  borderColor: '#F59E0B',
},

letterFound: {
  color: '#92400E',
  fontWeight: 'bold',
},

wordFound: {
  textDecorationLine: 'line-through',
  color: '#22C55E',
},

});