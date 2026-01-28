import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  background: {
    flex: 1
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

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#524b3b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 4,
  },

  cardDescription: {
    fontSize: 15,
    color: '#524b3b',
    width: 240,
  },

  arrow: {
    fontSize: 26,
    color: '#F97316',
    fontWeight: 'bold',
  },

  /* MODAL */

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '85%',
    backgroundColor: '#748a56',
    borderRadius: 16,
    padding: 20,
    borderColor: '#524b3b',
    borderWidth: 1,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },

  modalDescription: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 20,
    lineHeight: 20,
  },

  videoButton: {
    backgroundColor: '#a5d2d3',
    borderRadius: 10,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  videoButtonText: {
    color: '#000000',
    fontWeight: 'bold',
  },

  closeButton: {
    alignItems: 'center',
  },

  closeText: {
    color: '#a5d2d3',
    fontWeight: 'bold',
  },
});