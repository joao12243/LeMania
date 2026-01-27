import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  background: {
    flex: 1,
  },

  container: {
  flex: 1,
  justifyContent: 'center',   // 🔥 CENTRALIZA VERTICAL
  alignItems: 'center',       // 🔥 CENTRALIZA HORIZONTAL
},

  overlay: {
    flex: 1,
    padding: 24,
  },

  /* CAIXA PRINCIPAL */
  section: {
   
  width: '80%',
  height: 220,

  marginVertical: 8,   // espaço entre elas

  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  borderWidth: 3,
  borderColor: '#899b70',
  overflow: 'hidden',

  },

  /* ÁREA INTERNA QUE SEGURA TÍTULO + SCROLL */
  sectionInner: {
    flex: 1,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 8,
  },

  /* 🔥 ÁREA QUE VAI ROLAR */
  scrollArea: {
    flex: 1,                   // ocupa o resto da section
  },

  achievement: {
    backgroundColor: '#6e706c65',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  achievementContent: {
    flex: 1,
    flexWrap: 'wrap',          // 🔥 texto quebra linha corretamente
  },

  achievementTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#524b3b',
  },

  achievementDesc: {
    fontSize: 12,
    color: '#524b3b',
    marginTop: 2,
  },

  achievementStatus: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555',
  },

  achievementCompleted: {
    backgroundColor: '#899b70',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  progressBox: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 10,
  },

  progressText: {
    fontSize: 12,
    marginBottom: 6,
  },
});
