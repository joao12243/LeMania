import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,

  },

  background: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 40, // garante que o último botão fique clicável
  },

  headerBox: {
    marginBottom: 40,
    alignItems: 'center',   //  CENTRALIZADO
    width: "100%",
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },


  sectionTitle: {
    backgroundColor: '#a5d2d3',
    textAlign: "center",
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#524b3b',
  },

  /* Tempo */
  timeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 35,
    overflow: 'hidden',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  timeHeader: {
    backgroundColor: '#a5d2d3', // cor da parte de cima
    paddingVertical: 12,
    alignItems: 'center',
  },

  timeHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#524b3b',
  },

  timeContent: {
    padding: 16,
  },

  timeValue: {
    fontSize: 14,
    marginBottom: 8,
    color: '#4e7875',
    fontWeight: 'bold',
  },

  progressBarBg: {
    height: 10,
    backgroundColor: '#a5d2d3',
    borderRadius: 20,
  },

  progressBarFill: {
    height: 10,
    backgroundColor: '#4e7875',
    borderRadius: 20,
  },


  /* Cards navegação */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#524b3b',
  },

  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },



  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#524b3b',
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#524b3b',
    maxWidth: 220,
  },

  arrow: {
    fontSize: 30,
    color: '#395845',
    fontWeight: 'bold',
  },
});
