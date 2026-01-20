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
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },

  /* JOGOS */
  gameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  gameImage: {
    width: 48,
    height: 48,
    marginRight: 12,
  },

  gameName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },

  gameLevel: {
    fontSize: 14,
    color: '#777',
  },

  /* CARDS */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  timeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginTop: 8,
  },

  /* APRENDIZADO */
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  progressLabel: {
    fontSize: 16,
    color: '#444',
  },

  progressValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F97316',
  },
});