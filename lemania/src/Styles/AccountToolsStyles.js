import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7debfff',
    padding: 20,
  },

   content: {
    padding: 20,
    paddingBottom: 40, // garante que o último botão fique clicável
  },

  headerBox: {
    marginBottom: 20,
    alignItems: 'center',   //  CENTRALIZADO
  },

  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 6,
  },

  headerSub: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },

  /* ⏳ Tempo */
  timeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    elevation: 3,
  },

  timeValue: {
    fontSize: 14,
    marginBottom: 8,
    color: '#4F46E5',
    fontWeight: 'bold',
  },

  progressBarBg: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
  },

  progressBarFill: {
    height: 10,
    backgroundColor: '#22C55E',
    borderRadius: 20,
  },

    /*  Medalhas */
  medalCard: {
    backgroundColor: '#FFF7ED',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#F97316',
  },

  medal: {
    fontSize: 13,
    marginBottom: 4,
  },

  /* 🚨 Segurança */
  alertCard: {
    backgroundColor: '#FFF7ED',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#F97316',
  },

  alertText: {
    fontSize: 13,
    color: '#C2410C',
    fontWeight: 'bold',
  },

  alertSub: {
    fontSize: 12,
    color: '#7C2D12',
    marginTop: 4,
  },

  /* Cards navegação */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },

  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  cardEmoji: { fontSize: 26 },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#666',
    maxWidth: 220,
  },

  arrow: {
    fontSize: 22,
    color: '#4F46E5',
    fontWeight: 'bold',
  },
});
