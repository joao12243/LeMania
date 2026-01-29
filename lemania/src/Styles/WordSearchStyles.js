import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#465b42',
    padding: 16,
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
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
    color: '#ffffff',
  },

  wordFound: {
    textDecorationLine: 'line-through',
    color: '#a5d2d3',
  },

  grid: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#524b3b',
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
    color: '#524b3b',
  },

  resetBtn: {
    marginTop: 20,
    backgroundColor: '#a5d2d3',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
  },

  resetText: {
    color: '#524b3b',
    fontWeight: 'bold',
  },

  cellFound: {
    backgroundColor: '#a5d2d3',
    borderColor: '#a5d2d3',
  },

  letterFound: {
    color: '#a5d2d3',
    fontWeight: 'bold',
  },

  wordFound: {
    textDecorationLine: 'line-through',
    color: '#a5d2d3',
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
    color: '#524b3b',
  },

  selectionWord: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#524b3b',
    marginTop: 4,
  },

  cellFound: {
    backgroundColor: '#465b42',
    borderColor: '#F59E0B',
  },

  letterFound: {
    color: '#a5d2d3',
    fontWeight: 'bold',
  },

  wordFound: {
    textDecorationLine: 'line-through',
    color: '#a5d2d3',
  },

  timer: {
    fontSize: 18,
    marginBottom: 10,
    color: '#a5d2d3',
    fontWeight: 'bold',
  },

});