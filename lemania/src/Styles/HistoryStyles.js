import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 16,

    paddingBottom: 40,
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

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 12,
    marginTop: 10,
  },

  /* CARD DE DESTAQUE */
  highlightCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden', 
    marginBottom: 18,
    paddingBottom: 14,
    elevation: 3,
    borderColor: '#524b3b',
  },


  highlightTitle: {
    color: '#524b3b',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },


  timeText: {
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#465b42',
    marginTop: 6,
  },

  /* JOGOS */

  gameCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden', 
    marginBottom: 18,
    elevation: 3,
    borderColor: '#524b3b',
  },

  gameBody: {
    maxHeight: 180,   // define a área do scroll
    paddingHorizontal: 14,
    paddingTop: 10,
  },

  gameScroll: {
    flexGrow: 0,
  },

  /*  CABEÇALHO COLORIDO IGUAL AO TIME CARD */
  gameHeader: {
    backgroundColor: '#a5d2d3',
    paddingVertical: 10,
    alignItems: 'center',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  gameTitle: {
    marginBottom: 10.5,
    color: '#524b3b',
    fontSize: 25,
    fontWeight: 'bold',
  },

  /*  ÁREA QUE ROLA */


  gameTitleSub: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#524b3b',
    marginTop: 8,
  },

  gameText: {
    fontSize: 14,
    color: '#524b3b',
    marginBottom: 6,
  },

  /* APRENDIZADO */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',   //  faz a faixa de cima respeitar a borda arredondada
    marginBottom: 28,
    paddingBottom: 16,
    elevation: 3,
    borderColor: '#524b3b',
  },


  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  progressLabel: {
    fontSize: 16,
    color: '#524b3b',
  },

  progressValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ff751f',
  },

  progressBarBackground: {
    height: 8,
    backgroundColor: '#a5d2d3',
    borderRadius: 10,
    marginTop: 4,
  },

  progressBarFill: {
    height: 8,
    backgroundColor: '#4e7875',
    borderRadius: 10,
  },
});
