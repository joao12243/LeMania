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
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F97316',
    marginBottom: 12,
  },

  achievement: {
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },

  achievementTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },

  achievementDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },

  infoText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },

  achievementEmoji: {
  fontSize: 32,
  marginRight: 12,
},

achievementContent: {
  flex: 1,
},

achievementStatus: {
  marginTop: 6,
  fontSize: 12,
  fontWeight: 'bold',
  color: '#555',
},

achievementCompleted: {
  borderLeftWidth: 4,
  borderLeftColor: '#4CAF50',
  backgroundColor: '#F0FFF4',
},

progressBox: {
  backgroundColor: '#F5F5F5',
  padding: 12,
  borderRadius: 10,
},

progressText: {
  fontSize: 14,
  marginBottom: 6,
},

});