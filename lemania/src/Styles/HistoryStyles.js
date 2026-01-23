import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 16,
    
    paddingBottom: 40,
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
    marginTop: 10,
  },

  /* CARD DE DESTAQUE */
  highlightCard: {
    backgroundColor: '#F97316',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },

  highlightTitle: {
    color: '#fff',
    fontSize: 16,
  },

  highlightSub: {
    color: '#fff',
    marginTop: 4,
    fontSize: 13,
  },

  timeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 6,
  },

  /* JOGOS */
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  gameImage: {
    width: 56,
    height: 56,
    marginRight: 14,
  },

  gameName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },

  gameLevel: {
    fontSize: 13,
    color: '#777',
    marginBottom: 6,
  },

  levelBarBackground: {
    height: 6,
    backgroundColor: '#FFE7D1',
    borderRadius: 10,
  },

  levelBarFill: {
    height: 6,
    backgroundColor: '#F97316',
    borderRadius: 10,
  },

  /* APRENDIZADO */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  progressLabel: {
    fontSize: 15,
    color: '#444',
  },

  progressValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F97316',
  },

  progressBarBackground: {
    height: 8,
    backgroundColor: '#FFE7D1',
    borderRadius: 10,
    marginTop: 4,
  },

  progressBarFill: {
    height: 8,
    backgroundColor: '#F97316',
    borderRadius: 10,
  },
});
