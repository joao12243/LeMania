import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
        padding: 16,
  },

  background: {
    flex: 1,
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
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  borderWidth: 1,
  overflow: 'hidden', //  importante pro topo colorido encaixar
  marginBottom: 18,
  elevation: 3,
  borderColor: '#524b3b',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#524b3b',
    marginBottom: 4,
  },

  cardText: {
    fontSize: 14,
    color: '#524b3b',
    lineHeight: 20,
  },

  ideasHeader: {
  backgroundColor: '#a5d2d3',
  paddingVertical: 1,
  alignItems: 'center',
  borderTopLeftRadius: 18,
  borderTopRightRadius: 18,
  },

  ideasBody: {
  maxHeight: 200,
  paddingHorizontal: 14,
  paddingTop: 20,
  },

  divider: {
  height: 2,
  backgroundColor: '#a5d2d3', // cor suave
  marginVertical: 15,
  marginHorizontal: -14,
},

ideasScroll: {
  maxHeight: 200
},

});